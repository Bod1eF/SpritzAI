import { GoogleGenAI } from '@google/genai';
import { ProductDetails, DupeAnalysis, TargetAnalysis } from '../types/index.ts';
import { buildDupePrompt, buildFragrancePrompt } from '../utils/prompts.ts';
import dotenv from 'dotenv';

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  throw new Error('GEMINI_API_KEY is not set in the environment');
}

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const MODEL = process.env.GEMINI_MODEL ?? 'gemini-3.5-flash-lite';

export async function analyzeDupePage(scrapedPage: ProductDetails): Promise<DupeAnalysis> {
  const prompt = buildDupePrompt(scrapedPage.text, scrapedPage.image);
  const response = await ai.models.generateContent({
    model: MODEL,
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: 'object',
        properties: {
          copy: {type: 'string'},
          price: {type: ['string', 'number', 'null']},
          image: {type: ['string', 'null']},
        },
        required: ['copy', 'price', 'image'],
      },
    },
  });
  try {
    const parsed = JSON.parse(response.text ?? '{}');
    console.log("Dupe Analysis: ", parsed);
    if (!parsed.copy) {
      throw new Error('Missing expected keys in Gemini response');
    }
    return parsed;
  } catch (err) {
    console.error("Dupe Page analysis failed: ", scrapedPage, err instanceof Error ? err.message : err);
    throw new Error('Failed to Analyze Dupe Page', { cause: err });
  }
}

export async function analyzeFragranceWithGemini(scrapedData: ProductDetails): Promise<TargetAnalysis> {
  const prompt = buildFragrancePrompt(scrapedData.name, scrapedData.text, scrapedData.image, scrapedData.price);
  const response = await ai.models.generateContent({
    model: MODEL,
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          category: { type: 'string' },
          copy: { type: 'string' },
          price: { type: ['string', 'number', 'null'] },
          image: { type: ['string', 'null'] },
        },
        required: ['name', 'category', 'copy', 'price', 'image'],
      },
    },
  });
  try {
    const parsed = JSON.parse(response.text ?? '{}');
    console.log("Fragrance Analysis: ", parsed);
    if (!parsed.name || !parsed.category || !parsed.copy) {
      throw new Error('Missing expected keys in Gemini response');
    }
    return parsed;
  } catch (err) {
    console.error("Fragrance analysis failed: ", scrapedData, err instanceof Error ? err.message : err);
    throw new Error('Failed to Analyze Fragrance', { cause: err });
  }
}
