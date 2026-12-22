import { mdiClose } from "@mdi/js";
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
    @media (min-width: 871px) and (min-height: 501px) {
      :host {
        --ha-dialog-min-height: min(80vh, 720px);
        --ha-dialog-max-height: min(80vh, 720px);
        --ha-dialog-width-lg: 512px;
        --vertical-align-dialog: flex-start;
        --dialog-surface-margin-top: var(--ha-space-10, 40px);
      }
    }

    .dialog-sheet-header {
      display: none;
    }

    .dialog-tabs {
      position: sticky;
      top: 0;
      z-index: 2;
      display: flex;
      flex: none;
      gap: var(--ha-space-1, 4px);
      padding: var(--ha-space-1, 4px) var(--ha-space-4, 16px) var(--ha-space-3, 12px);
      box-sizing: border-box;
      width: 100%;
      overflow-x: auto;
      overflow-y: hidden;
      scrollbar-width: none;
      scroll-padding-inline: var(--ha-space-4, 16px);
      overscroll-behavior: contain;
      -webkit-overflow-scrolling: touch;
      border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      background: Canvas;
      touch-action: pan-x;
    }

    .dialog-tabs::-webkit-scrollbar {
      display: none;
    }

    .dialog-tabs--sheet {
      position: static;
    }

    @media (max-width: 870px), (max-height: 500px) {
      .dialog-sheet-header {
        display: block;
      }

      .dialog-tabs--dialog {
        display: none;
      }
    }

    .dialog-tabs .chip {
      flex: none;
      min-height: 44px;
      touch-action: pan-x;
      -webkit-tap-highlight-color: transparent;
      transition:
        background-color 120ms ease-in-out,
        color 120ms ease-in-out,
        box-shadow 120ms ease-in-out;
    }

    .dialog-tabs .chip[aria-selected="true"] {
      border-color: transparent;
      background: color-mix(in srgb, var(--card-accent) 20%, transparent);
      color: var(--card-accent);
      box-shadow: inset 0 0 0 2px var(--card-accent);
      font-weight: var(--ha-font-weight-medium, 500);
    }

    .dialog-tabs .chip[aria-selected="true"]::before {
      display: none;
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
  private _lastTabName?: SheetName;
  private _tabPointerStart?: { x: number; y: number };
  private _tabDrag = false;

  private _scrollSelectedTab() {
    const active = this.renderRoot.querySelector<HTMLElement>(
      ".dialog-tabs .chip[aria-selected='true']"
    );
    active?.scrollIntoView({
      behavior: "auto",
      block: "nearest",
      inline: "center",
    });
  }

  private _handleTabTouchStart = (ev: TouchEvent) => {
    ev.stopPropagation();
  };

  private _handleTabPointerDown = (ev: PointerEvent) => {
    if (ev.pointerType === "mouse" && ev.button !== 0) return;
    this._tabPointerStart = { x: ev.clientX, y: ev.clientY };
    this._tabDrag = false;
  };

  private _handleTabPointerMove = (ev: PointerEvent) => {
    const start = this._tabPointerStart;
    if (!start) return;
    if (Math.hypot(ev.clientX - start.x, ev.clientY - start.y) > 8) {
      this._tabDrag = true;
    }
  };

  private _handleTabPointerUp = () => {
    if (this._tabPointerStart) {
      window.setTimeout(() => {
        this._tabPointerStart = undefined;
        this._tabDrag = false;
      });
    }
  };

  private _handleTabClick = (ev: MouseEvent, name: SheetName) => {
    if (this._tabDrag) {
      ev.preventDefault();
      ev.stopPropagation();
      return;
    }
    this.params?.host.openSheet(name);
  };

  protected updated(changedProperties: PropertyValues<this>) {
    super.updated(changedProperties);

    const name = this.params?.name;
    if (name !== this._lastTabName) {
      this._lastTabName = name;
      requestAnimationFrame(() => this._scrollSelectedTab());
    }

    if (!changedProperties.has("params")) return;

    const nextHost = this.params?.host;
    if (this._registeredHost && this._registeredHost !== nextHost) {
      this._registeredHost.unregisterSheetDialog(this);
    }

    this._registeredHost = nextHost;
    this._registeredHost?.registerSheetDialog(this);

    requestAnimationFrame(() => this._scrollSelectedTab());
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
      "ha-adaptive-dialog"
    );
    if (!dialog) return true;

    this._closePromise = new Promise<boolean>((resolve) => {
      this._closeResolve = resolve;
    });
    dialog.open = false;
    return this._closePromise;
  }

  private _handleDialogShown = () => {
    const host = this.params?.host;
    const snapshot = this.params?.scrollSnapshot;
    if (!host || !snapshot) return;

    requestAnimationFrame(() => host.restoreSheetScroll(snapshot));
    requestAnimationFrame(() =>
      requestAnimationFrame(() => host.restoreSheetScroll(snapshot))
    );
  };

  private _handleClosed = (ev: Event) => {
    if (ev.target !== ev.currentTarget || this._closedFired) return;

    const host = this.params?.host;
    const snapshot = this.params?.scrollSnapshot;

    host?.closeSheet();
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

    if (host && snapshot) {
      const restore = () => host.restoreSheetScroll(snapshot);
      requestAnimationFrame(restore);
      requestAnimationFrame(() => requestAnimationFrame(restore));
      window.setTimeout(restore, 50);
      window.setTimeout(restore, 150);
    }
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
      <ha-adaptive-dialog
        .open=${true}
        .headerTitle=${host.t(`sheet.${name}` as StringKey)}
        width="large"
        flexcontent
        style="--ha-dialog-surface-background:Canvas;--ha-dialog-surface-backdrop-filter:none;--ha-dialog-scrim-backdrop-filter:blur(3px);--ha-bottom-sheet-height:100dvh;--ha-bottom-sheet-max-height:100dvh;--ha-bottom-sheet-surface-background:Canvas;--ha-bottom-sheet-border-radius:0;--ha-bottom-sheet-content-padding:0;"
        @opened=${this._handleDialogShown}
        @after-show=${this._handleDialogShown}
        @closed=${this._handleClosed}
      >
        <div slot="header" class="dialog-sheet-header">
          <ha-dialog-header>
            <ha-icon-button
              slot="navigationIcon"
              data-dialog="close"
              .label=${host.t("sheet.close")}
              .path=${mdiClose}
            ></ha-icon-button>
            <span slot="title">${host.t(`sheet.${name}` as StringKey)}</span>
          </ha-dialog-header>
          ${name === "remote"
            ? nothing
            : html`<div
                class="dialog-tabs dialog-tabs--sheet"
                role="tablist"
                @touchstart=${this._handleTabTouchStart}
                @pointerdown=${this._handleTabPointerDown}
                @pointermove=${this._handleTabPointerMove}
                @pointerup=${this._handleTabPointerUp}
                @pointercancel=${this._handleTabPointerUp}
              >
                ${SHEETS.map(
                  (sheet) => html`<button
                    class="chip"
                    role="tab"
                    aria-selected=${sheet.name === name ? "true" : "false"}
                    aria-pressed=${sheet.name === name ? "true" : "false"}
                    @click=${(ev: MouseEvent) => this._handleTabClick(ev, sheet.name)}
                  >
                    <ha-icon icon=${sheet.icon}></ha-icon>
                    <span>${host.t(`sheet.${sheet.name}` as StringKey)}</span>
                  </button>`
                )}
              </div>`}
        </div>

        ${name === "remote"
          ? nothing
          : html`<div
              class="dialog-tabs dialog-tabs--dialog"
              role="tablist"
              @touchstart=${this._handleTabTouchStart}
              @pointerdown=${this._handleTabPointerDown}
              @pointermove=${this._handleTabPointerMove}
              @pointerup=${this._handleTabPointerUp}
              @pointercancel=${this._handleTabPointerUp}
            >
              ${SHEETS.map(
                (sheet) => html`<button
                  class="chip"
                  role="tab"
                  aria-selected=${sheet.name === name ? "true" : "false"}
                  aria-pressed=${sheet.name === name ? "true" : "false"}
                  @click=${(ev: MouseEvent) => this._handleTabClick(ev, sheet.name)}
                >
                  <ha-icon icon=${sheet.icon}></ha-icon>
                  <span>${host.t(`sheet.${sheet.name}` as StringKey)}</span>
                </button>`
              )}
            </div>`}

        <div class="dialog-content">${this._content(host, name)}</div>
      </ha-adaptive-dialog>
    `;

  }
}
