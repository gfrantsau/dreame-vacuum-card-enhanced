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

function defaultStorage(): StorageLike | undefined {
  return (globalThis as typeof globalThis & { localStorage?: StorageLike }).localStorage;
}

export class HistoryMapCache {
  private readonly cache = new Map<string, HistoryMapCacheEntry>();

  constructor(private readonly persistentStorage = defaultStorage()) {
    this.load();
  }

  get(key: string, now = Date.now()): HistoryMapCacheStatus | undefined {
    const entry = this.cache.get(key);
    if (!entry) return undefined;

    const ttl = entry.status === "valid" ? VALID_TTL_MS : INVALID_TTL_MS;
    if (now - entry.checkedAt >= ttl) {
      this.cache.delete(key);
      this.persist();
      return undefined;
    }

    return entry.status;
  }

  set(key: string, status: HistoryMapCacheStatus, now = Date.now()): void {
    this.cache.set(key, { status, checkedAt: now });

    if (this.cache.size > MAX_ENTRIES) {
      const oldest = [...this.cache.entries()]
        .sort(([, a], [, b]) => a.checkedAt - b.checkedAt)[0]?.[0];
      if (oldest) this.cache.delete(oldest);
    }

    this.persist();
  }

  private load() {
    try {
      const raw = this.persistentStorage?.getItem(STORAGE_KEY);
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
          this.cache.set(key, value as HistoryMapCacheEntry);
        }
      }
    } catch {
      this.persistentStorage?.removeItem(STORAGE_KEY);
    }
  }

  private persist() {
    try {
      const entries = [...this.cache.entries()]
        .sort(([, a], [, b]) => b.checkedAt - a.checkedAt)
        .slice(0, MAX_ENTRIES);
      this.persistentStorage?.setItem(STORAGE_KEY, JSON.stringify(Object.fromEntries(entries)));
    } catch {
      // localStorage may be unavailable, full, or disabled; memory caching still works.
    }
  }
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
