export interface HistoryMapKey {
  key: string;
  token?: string;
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
