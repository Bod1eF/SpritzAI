import type { FindDupesResponse } from '../types';

export async function fetchDupe(url: string): Promise<FindDupesResponse> {
  const response = await fetch('/api/v1/dupe/search', {
    method: 'POST',
    body: JSON.stringify({ url }),
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) throw new Error('API call failed');
  return response.json();
}
