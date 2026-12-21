export interface HistoryMapKey {
  key: string;
  token?: string;
}

export type HistoryMapCacheStatus = "valid" | "invalid";

export interface HistoryMapCacheEntry {
  status: HistoryMapCacheStatus;
  checkedAt: number;
}

interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

const STORAGE_KEY = "dreame-card:history-map-cache:v1";
const VALID_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const INVALID_TTL_MS = 24 * 60 * 60 * 1000;
const MAX_ENTRIES = 500;

let loaded = false;
const cache = new Map<string, HistoryMapCacheEntry>();

function storage(): StorageLike | undefined {
  return (globalThis as typeof globalThis & { localStorage?: StorageLike }).localStorage;
}

function loadPersistentCache() {
  if (loaded) return;
  loaded = true;

  try {
    const raw = storage()?.getItem(STORAGE_KEY);
    if (!raw) return;

    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return;

    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (
        value &&
        typeof value === "object" &&
        ((value as HistoryMapCacheEntry).status === "valid" || (value as HistoryMapCacheEntry).status === "invalid") &&
        Number.isFinite((value as HistoryMapCacheEntry).checkedAt)
      ) {
        cache.set(key, value as HistoryMapCacheEntry);
      }
    }
  } catch {
    storage()?.removeItem(STORAGE_KEY);
  }
}

function persistCache() {
  try {
    const entries = [...cache.entries()]
      .sort(([, a], [, b]) => b.checkedAt - a.checkedAt)
      .slice(0, MAX_ENTRIES);
    storage()?.setItem(STORAGE_KEY, JSON.stringify(Object.fromEntries(entries)));
  } catch {
    // localStorage may be unavailable, full, or disabled; memory caching still works.
  }
}

export function getHistoryMapCache(key: string, now = Date.now()): HistoryMapCacheStatus | undefined {
  loadPersistentCache();
  const entry = cache.get(key);
  if (!entry) return undefined;

  const ttl = entry.status === "valid" ? VALID_TTL_MS : INVALID_TTL_MS;
  if (now - entry.checkedAt >= ttl) {
    cache.delete(key);
    persistCache();
    return undefined;
  }

  return entry.status;
}

export function setHistoryMapCache(key: string, status: HistoryMapCacheStatus, now = Date.now()): void {
  loadPersistentCache();
  cache.set(key, { status, checkedAt: now });

  if (cache.size > MAX_ENTRIES) {
    const oldest = [...cache.entries()].sort(([, a], [, b]) => a.checkedAt - b.checkedAt)[0]?.[0];
    if (oldest) cache.delete(oldest);
  }

  persistCache();
}

export function historyMapKey(url: string): HistoryMapKey {
  try {
    const parsed = new URL(url, typeof window === "undefined" ? "http://ha.local" : window.location.origin);
    const token = parsed.searchParams.get("token") ?? undefined;
    parsed.searchParams.delete("token");
    return { key: parsed.toString(), token };
  } catch {
    return { key: url };
  }
}
