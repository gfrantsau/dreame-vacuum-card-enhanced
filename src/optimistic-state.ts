// Shared transient state for controls that update optimistically.
//
// The card receives Home Assistant state asynchronously. This store keeps UI
// values responsive while a service call is in flight and debounces number
// controls so repeated taps produce a single service call.

export interface OptimisticStateOptions {
  pendingMs?: number;
  debounceMs?: number;
}

type PendingValue = {
  value: string;
  until: number;
};

type DraftValue = {
  value: number;
  timer: ReturnType<typeof setTimeout>;
};

export class OptimisticState {
  private readonly pending = new Map<string, PendingValue>();
  private readonly drafts = new Map<string, DraftValue>();
  private expiryTimer?: ReturnType<typeof setTimeout>;
  private readonly pendingMs: number;
  private readonly debounceMs: number;

  constructor(
    private readonly readState: (entityId: string) => string | undefined,
    private readonly onChange: () => void,
    options: OptimisticStateOptions = {},
  ) {
    this.pendingMs = options.pendingMs ?? 5000;
    this.debounceMs = options.debounceMs ?? 700;
  }

  get(entityId: string, fallback?: string): string | undefined {
    const draft = this.drafts.get(entityId);
    if (draft) return String(draft.value);

    const pending = this.pending.get(entityId);
    if (pending && pending.until > Date.now()) return pending.value;

    return fallback;
  }

  set(entityId: string, value: string) {
    this.pending.set(entityId, { value, until: Date.now() + this.pendingMs });
    this.scheduleExpiry();
    this.onChange();
  }

  debounce(entityId: string, value: number, commit: () => void) {
    const previous = this.drafts.get(entityId);
    if (previous) clearTimeout(previous.timer);

    const timer = setTimeout(() => {
      this.drafts.delete(entityId);
      commit();
    }, this.debounceMs);

    this.drafts.set(entityId, { value, timer });
    this.onChange();
  }

  settle(now = Date.now()) {
    let changed = false;
    for (const [entityId, pending] of this.pending) {
      if (pending.until <= now || this.readState(entityId) === pending.value) {
        this.pending.delete(entityId);
        changed = true;
      }
    }
    this.scheduleExpiry();
    return changed;
  }

  clear() {
    this.clearDrafts();
    this.pending.clear();
    this.clearExpiryTimer();
  }

  dispose() {
    this.clear();
  }

  private clearDrafts() {
    for (const draft of this.drafts.values()) clearTimeout(draft.timer);
    this.drafts.clear();
  }

  private clearExpiryTimer() {
    if (this.expiryTimer !== undefined) clearTimeout(this.expiryTimer);
    this.expiryTimer = undefined;
  }

  private scheduleExpiry() {
    this.clearExpiryTimer();
    if (!this.pending.size) return;

    const next = Math.min(...[...this.pending.values()].map(({ until }) => until));
    this.expiryTimer = setTimeout(() => {
      this.expiryTimer = undefined;
      if (this.settle()) this.onChange();
      this.scheduleExpiry();
    }, Math.max(0, next - Date.now() + 1));
  }
}
