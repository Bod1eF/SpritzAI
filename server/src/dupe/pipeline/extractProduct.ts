import { JsonLdNode, PageSnapshot, ProductDetails } from '../types/index.ts';

const MIN_PARAGRAPH_LENGTH = 80;
const MAX_TEXT_LENGTH = 1500;
const MIN_USABLE_TEXT_LENGTH = 200;
const PRICE_PATTERN = /(?:R\$|[$£€]|USD|GBP|EUR|AUD)\s?\d{1,4}(?:[.,]\d{3})*(?:[.,]\d{2})?/;

export function extractProductDetails(snapshot: PageSnapshot): ProductDetails {
  const productNodes = findProductNodes(snapshot.jsonLdBlocks);
  const product = pickMainProduct(productNodes, snapshot);
  const text = extractText(product, snapshot);

  // No structured data and almost no text usually means a consent/challenge wall or empty shell
  if (productNodes.length === 0 && text.length < MIN_USABLE_TEXT_LENGTH) {
    throw new Error('Page had no usable content (blocked, empty, or still loading)');
  }

  return {
    name: product.name || snapshot.heading || getMeta(snapshot, 'og:title') || snapshot.title,
    image: extractImage(product, snapshot),
    text,
    price: extractPrice(product, snapshot),
  };
}

function findProductNodes(jsonLdBlocks: string[]): JsonLdNode[] {
  return jsonLdBlocks.flatMap(parseJsonLd).filter((node) =>
    toArray<string>(node['@type']).some((type) => type === 'Product' || type === 'ProductGroup')
  );
}

function parseJsonLd(block: string): JsonLdNode[] {
  try {
    return flattenNodes(JSON.parse(block));
  } catch {
    return []; // shops do ship malformed JSON-LD; the other sources still apply
  }
}

function flattenNodes(value: unknown): JsonLdNode[] {
  if (Array.isArray(value)) return value.flatMap(flattenNodes);
  if (!value || typeof value !== 'object') return [];
  const node = value as JsonLdNode;
  return [node, ...flattenNodes(node['@graph'])];
}

// Pages often list related products too, so pick the one that best matches the page title
function pickMainProduct(productNodes: JsonLdNode[], snapshot: PageSnapshot): JsonLdNode {
  const titleWords = toWords(getMeta(snapshot, 'og:title') || snapshot.heading || snapshot.title);

  const scoreMatch = (node: JsonLdNode): number => {
    const nameWords = toWords(String(node.name ?? ''));
    const sharedWords = [...nameWords].filter((word) => titleWords.has(word));
    const titleOverlap = nameWords.size ? sharedWords.length / nameWords.size : 0;
    const offerBonus = node.offers || node.hasVariant ? 0.5 : 0;
    return titleOverlap + offerBonus;
  };

  return [...productNodes].sort((a, b) => scoreMatch(b) - scoreMatch(a))[0] ?? {};
}

function extractImage(product: JsonLdNode, snapshot: PageSnapshot): string {
  const imageUrl =
    getNodeImage(product) ||
    getMeta(snapshot, 'og:image') ||
    getNodeImage(getFirstVariant(product)) ||
    snapshot.productImageUrl;
  return imageUrl && URL.canParse(imageUrl, snapshot.url) ? new URL(imageUrl, snapshot.url).href : '';
}

// Schema.org allows an image to be a URL, an object with a url, or an array of either
function getNodeImage(node?: JsonLdNode): string | undefined {
  const image = toArray<string | { url?: string }>(node?.image)[0];
  return typeof image === 'string' ? image : image?.url;
}

function extractText(product: JsonLdNode, snapshot: PageSnapshot): string {
  const summary = String(
    product.description || getMeta(snapshot, 'og:description') || getMeta(snapshot, 'description')
  )
    .replace(/<[^>]+>/g, ' ') // some shops put raw HTML in JSON-LD descriptions
    .replace(/\s+/g, ' ')
    .trim();
  const longParagraphs = snapshot.paragraphs.filter((text) => text.length > MIN_PARAGRAPH_LENGTH);
  const uniqueSections = new Set([summary, ...longParagraphs].filter(Boolean));
  return [...uniqueSections].join('\n\n').slice(0, MAX_TEXT_LENGTH);
}

// Lowest-confidence field; the LLM sees `text` too
function extractPrice(product: JsonLdNode, snapshot: PageSnapshot): string {
  const offer = toArray<JsonLdNode>(product.offers)[0] ?? toArray<JsonLdNode>(getFirstVariant(product)?.offers)[0];
  const amount =
    offer?.price ??
    offer?.lowPrice ??
    offer?.priceSpecification?.price ??
    toArray<JsonLdNode>(offer?.offers)[0]?.price ?? // nested in an AggregateOffer
    (getMeta(snapshot, 'product:price:amount') || getMeta(snapshot, 'og:price:amount'));

  if (!amount) {
    const priceMatch = snapshot.priceElementText.match(PRICE_PATTERN) ?? snapshot.mainText.match(PRICE_PATTERN);
    return priceMatch?.[0] ?? '';
  }

  const currency =
    offer?.priceCurrency ||
    getMeta(snapshot, 'product:price:currency') ||
    getMeta(snapshot, 'og:price:currency');
  return currency ? `${currency} ${amount}` : `${amount}`;
}

// A ProductGroup may keep its image and offers on its variants
function getFirstVariant(product: JsonLdNode): JsonLdNode | undefined {
  return toArray<JsonLdNode>(product.hasVariant)[0];
}

function getMeta(snapshot: PageSnapshot, key: string): string {
  return snapshot.metaTags.find((tag) => tag.property === key || tag.name === key)?.content ?? '';
}

function toWords(text: string): Set<string> {
  return new Set(text.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((word) => word.length > 2));
}

function toArray<T>(value: T | T[] | null | undefined): T[] {
  if (value == null) return [];
  return Array.isArray(value) ? value : [value];
}
