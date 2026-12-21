import { css, html, LitElement, nothing, type PropertyValues } from "lit";
import {
  SHEETS,
  cleaningSheet,
  historySheet,
  maintenanceSheet,
  remoteSheet,
  roomsSheet,
  settingsSheet,
  stationSheet,
  type SheetHost,
  type SheetName,
} from "./sheets";
import type { StringKey } from "./localize";
import type { ScrollSnapshot } from "./sheets";
import { cardStyles, menuStyles } from "./styles";

export const SHEET_DIALOG_TYPE = "dreame-card-dialog";

export interface DreameCardDialogParams {
  host: SheetHost;
  name: SheetName;
  scrollSnapshot?: ScrollSnapshot;
}

export class DreameCardDialog extends LitElement {
  static styles = [cardStyles, menuStyles, css`
    .dialog-tabs {
      position: sticky;
      top: 0;
      z-index: 1;
      display: flex;
      flex: none;
      gap: var(--ha-space-1, 4px);
      padding: var(--ha-space-1, 4px) var(--ha-space-4, 16px) var(--ha-space-3, 12px);
      overflow-x: auto;
      scrollbar-width: none;
      border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      background: Canvas;
      touch-action: pan-x;
    }

    .dialog-tabs::-webkit-scrollbar {
      display: none;
    }

    .dialog-tabs .chip {
      flex: none;
    }

    .dialog-content {
      padding: 0 var(--ha-space-6, 24px) var(--ha-space-6, 24px);
    }
  `];

  private _params?: DreameCardDialogParams;

  public get params(): DreameCardDialogParams | undefined {
    return this._params;
  }

  public set params(value: DreameCardDialogParams | undefined) {
    const old = this._params;
    this._params = value;
    this.requestUpdate("params", old);
  }

  public dialogNext = true as const;

  private _registeredHost?: SheetHost;
  private _closePromise?: Promise<boolean>;
  private _closeResolve?: (value: boolean) => void;
  private _closedFired = false;
  private _touchY?: number;
  private _swipeStartAtTop = false;

  protected updated(changedProperties: PropertyValues<this>) {
    super.updated(changedProperties);
    if (!changedProperties.has("params")) return;

    const nextHost = this.params?.host;
    if (this._registeredHost && this._registeredHost !== nextHost) {
      this._registeredHost.unregisterSheetDialog(this);
    }

    this._registeredHost = nextHost;
    this._registeredHost?.registerSheetDialog(this);

    const snapshot = this.params?.scrollSnapshot;
    if (snapshot && nextHost) {
      requestAnimationFrame(() => nextHost.restoreSheetScroll(snapshot));
      requestAnimationFrame(() =>
        requestAnimationFrame(() => nextHost.restoreSheetScroll(snapshot))
      );
    }
  }

  disconnectedCallback() {
    if (this._registeredHost) {
      this._registeredHost.unregisterSheetDialog(this);
      this._registeredHost = undefined;
    }

    if (!this._closedFired) {
      this._closedFired = true;
      this._closeResolve?.(true);
      this._closePromise = undefined;
      this._closeResolve = undefined;
      this.dispatchEvent(
        new CustomEvent("dialog-closed", {
          detail: { dialog: this.localName },
          bubbles: true,
          composed: true,
        })
      );
    }

    super.disconnectedCallback();
  }

  closeDialog(): Promise<boolean> | boolean {
    if (this._closePromise) return this._closePromise;

    const dialog = this.renderRoot.querySelector<HTMLElement & { open: boolean }>(
      "ha-dialog"
    );
    if (!dialog) return true;

    this._closePromise = new Promise<boolean>((resolve) => {
      this._closeResolve = resolve;
    });
    dialog.open = false;
    return this._closePromise;
  }

  private _dialogElement(): (HTMLElement & { open: boolean }) | null {
    return this.renderRoot.querySelector<HTMLElement & { open: boolean }>(
      "ha-dialog"
    );
  }

  private _dialogBody(): HTMLElement | null {
    return this._dialogElement()?.shadowRoot?.querySelector<HTMLElement>(".body") ?? null;
  }

  private _pathContainsClass(ev: TouchEvent, className: string): boolean {
    return ev.composedPath().some(
      (node) => node instanceof HTMLElement && node.classList.contains(className)
    );
  }

  private _onTouchStart = (ev: TouchEvent) => {
    if (ev.touches.length !== 1 || this._pathContainsClass(ev, "dialog-tabs")) {
      this._touchY = undefined;
      this._swipeStartAtTop = false;
      return;
    }

    const body = this._dialogBody();
    this._touchY = ev.touches[0]?.clientY;
    this._swipeStartAtTop = !body || body.scrollTop <= 0;
  };

  private _onTouchMove = (ev: TouchEvent) => {
    if (this._touchY === undefined || !this._swipeStartAtTop || ev.touches.length !== 1) {
      return;
    }

    const currentY = ev.touches[0]?.clientY;
    if (currentY === undefined || currentY <= this._touchY) return;
  };

  private _onTouchEnd = (ev: TouchEvent) => {
    if (this._touchY === undefined) return;

    const currentY = ev.changedTouches[0]?.clientY;
    const delta = currentY === undefined ? 0 : currentY - this._touchY;
    this._touchY = undefined;

    if (this._swipeStartAtTop && delta >= 90) {
      const dialog = this._dialogElement();
      if (dialog) dialog.open = false;
    }

    this._swipeStartAtTop = false;
  };

  private _handleDialogShown = () => {
    const snapshot = this.params?.scrollSnapshot;
    const host = this.params?.host;
    if (!snapshot || !host) return;
    requestAnimationFrame(() => host.restoreSheetScroll(snapshot));
    requestAnimationFrame(() =>
      requestAnimationFrame(() => host.restoreSheetScroll(snapshot))
    );
  };

  private _handleClosed = (ev: Event) => {
    if (ev.target !== ev.currentTarget || this._closedFired) return;

    this.params?.host.closeSheet();
    this._closeResolve?.(true);
    this._closePromise = undefined;
    this._closeResolve = undefined;
    this._closedFired = true;

    this.dispatchEvent(
      new CustomEvent("dialog-closed", {
        detail: { dialog: this.localName },
        bubbles: true,
        composed: true,
      })
    );
    this.remove();
  };

  private _content(host: SheetHost, name: SheetName) {
    switch (name) {
      case "cleaning":
        return cleaningSheet(host);
      case "rooms":
        return roomsSheet(host);
      case "station":
        return stationSheet(host);
      case "maintenance":
        return maintenanceSheet(host);
      case "settings":
        return settingsSheet(host);
      case "history":
        return historySheet(host);
      case "remote":
        return remoteSheet(host);
    }
  }

  render() {
    const params = this.params;
    if (!params) return nothing;

    const { host, name } = params;
    return html`
      <ha-dialog
        .open=${true}
        .headerTitle=${host.t(`sheet.${name}` as StringKey)}
        width="full"
        style="--ha-dialog-surface-background:Canvas;--ha-dialog-surface-backdrop-filter:none;--ha-dialog-scrim-backdrop-filter:blur(3px);--dialog-content-padding:0;--ha-dialog-width-full:100vw;--ha-dialog-min-height:100dvh;--ha-dialog-max-height:100dvh;--ha-dialog-border-radius:0;"
        @opened=${this._handleDialogShown}
        @after-show=${this._handleDialogShown}
        @touchstart=${this._onTouchStart}
        @touchmove=${this._onTouchMove}
        @touchend=${this._onTouchEnd}
        @touchcancel=${this._onTouchEnd}
        @closed=${this._handleClosed}
      >
        ${name === "remote"
          ? nothing
          : html`<div class="dialog-tabs" role="tablist">
              ${SHEETS.map(
                (sheet) => html`<button
                  class="chip"
                  role="tab"
                  aria-selected=${sheet.name === name ? "true" : "false"}
                  aria-pressed=${sheet.name === name ? "true" : "false"}
                  @click=${() => host.openSheet(sheet.name)}
                >
                  <ha-icon icon=${sheet.icon}></ha-icon>
                  <span>${host.t(`sheet.${sheet.name}` as StringKey)}</span>
                </button>`
              )}
            </div>`}
        <div class="dialog-content">${this._content(host, name)}</div>
      </ha-dialog>
    `;
  }
}
