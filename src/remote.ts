export type RemoteDir = "forward" | "back" | "left" | "right";

export interface RemoteMove {
  rotation: number;
  velocity: number;
}

export const REMOTE_MOVES: Record<RemoteDir, (fast: boolean) => RemoteMove> = {
  forward: (fast) => ({ rotation: 0, velocity: fast ? 300 : 150 }),
  back: (fast) => ({ rotation: 0, velocity: fast ? -200 : -100 }),
  left: (fast) => ({ rotation: fast ? 90 : 45, velocity: 0 }),
  right: (fast) => ({ rotation: fast ? -90 : -45, velocity: 0 }),
};

interface QueuedMove {
  move: RemoteMove;
  generation: number;
}

/**
 * Serialises remote-control commands so a slow service call can never overlap a
 * later command. At most one move is queued, and a stop always supersedes it.
 */
export class RemoteController {
  private timer?: ReturnType<typeof setTimeout>;
  private generation = 0;
  private active = false;
  private inFlight = false;
  private queued?: QueuedMove;

  constructor(
    private readonly send: (move: RemoteMove) => Promise<unknown>,
    private readonly intervalMs = 400,
    private readonly onError: (error: unknown) => void = () => undefined,
  ) {}

  start(moveFactory: () => RemoteMove) {
    this.stop(false);
    const generation = ++this.generation;
    this.active = true;

    const tick = () => {
      if (!this.active || generation !== this.generation) return;
      this.dispatch(moveFactory(), generation);
      this.timer = setTimeout(tick, this.intervalMs);
    };

    tick();
  }

  stop(sendStop: boolean) {
    const wasActive = this.active;
    const generation = ++this.generation;
    this.active = false;
    if (this.timer !== undefined) {
      clearTimeout(this.timer);
      this.timer = undefined;
    }
    this.queued = undefined;

    if (sendStop && wasActive) this.dispatch({ rotation: 0, velocity: 0 }, generation);
  }

  private dispatch(move: RemoteMove, generation: number) {
    if (this.inFlight) {
      this.queued = { move, generation };
      return;
    }

    this.inFlight = true;
    void this.send(move)
      .catch((error) => {
        if (generation === this.generation) this.onError(error);
      })
      .finally(() => {
        this.inFlight = false;
        const queued = this.queued;
        this.queued = undefined;
        if (queued && queued.generation === this.generation) this.dispatch(queued.move, queued.generation);
      });
  }
}
