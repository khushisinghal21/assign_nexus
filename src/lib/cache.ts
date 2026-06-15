import type { AnalysisResult } from "./types";

interface CacheEntry {
  data: AnalysisResult;
  expiresAt: number;
}

const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes
const cache = new Map<string, CacheEntry>();
const inFlight = new Map<string, Promise<AnalysisResult>>();

function buildCacheKey(input: Record<string, string | undefined>): string {
  return JSON.stringify({
    description: input.description?.toLowerCase().trim(),
    websiteUrl: input.websiteUrl?.toLowerCase().trim(),
    companyName: input.companyName?.toLowerCase().trim(),
    concept: input.concept?.toLowerCase().trim(),
  });
}

export function getCachedAnalysis(
  input: Record<string, string | undefined>
): AnalysisResult | null {
  const key = buildCacheKey(input);
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    cache.delete(key);
    return null;
  }
  return entry.data;
}

export function setCachedAnalysis(
  input: Record<string, string | undefined>,
  data: AnalysisResult
): void {
  const key = buildCacheKey(input);
  cache.set(key, { data, expiresAt: Date.now() + CACHE_TTL_MS });
}

export function getInFlight(
  input: Record<string, string | undefined>
): Promise<AnalysisResult> | null {
  const key = buildCacheKey(input);
  return inFlight.get(key) ?? null;
}

export function setInFlight(
  input: Record<string, string | undefined>,
  promise: Promise<AnalysisResult>
): void {
  const key = buildCacheKey(input);
  inFlight.set(key, promise);
  promise.finally(() => inFlight.delete(key));
}

export function getAnalysisById(id: string): AnalysisResult | null {
  for (const entry of cache.values()) {
    if (entry.data.id === id) return entry.data;
  }
  return null;
}

export function storeAnalysisById(data: AnalysisResult): void {
  cache.set(`id:${data.id}`, {
    data,
    expiresAt: Date.now() + CACHE_TTL_MS,
  });
}
