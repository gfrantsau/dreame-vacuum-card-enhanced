import { css, html, LitElement, nothing, type PropertyValues } from "lit";
import { mdiClose } from "@mdi/js";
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
import { cardStyles, menuStyles } from "./styles";

export const SHEET_DIALOG_TYPE = "dreame-card-dialog";

export interface DreameCardDialogParams {
  host: SheetHost;
  name: SheetName;
}

export class DreameCardDialog extends LitElement {
  static styles = [
    cardStyles,
    menuStyles,
    css`
      :host {
        position: fixed;
        inset: 0;
        display: block;
        width: 100vw;
        height: 100dvh;
        min-height: 100vh;
        z-index: 2147483000;
        contain: strict;
        isolation: isolate;
        pointer-events: auto;
      }

      .dialog-backdrop {
        position: fixed;
        inset: 0;
        width: 100vw;
        height: 100dvh;
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        box-sizing: border-box;
        overflow: hidden;
        overscroll-behavior: none;
        background: var(--ha-dialog-surface-background, Canvas);
        color: var(--primary-text-color);
        touch-action: none;
        -webkit-tap-highlight-color: transparent;
      }

      .dialog-header {
        flex: none;
        display: flex;
        align-items: center;
        gap: var(--ha-space-2, 8px);
        min-height: 56px;
        padding:
          var(--safe-area-inset-top, 0px)
          var(--safe-area-inset-right, 0px)
          0
          var(--safe-area-inset-left, 0px);
        box-sizing: border-box;
        background: Canvas;
        border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      }

      .dialog-title {
        flex: 1;
        min-width: 0;
        padding: 0 var(--ha-space-2, 8px);
        font-size: var(--ha-font-size-xl, 20px);
        font-weight: var(--ha-font-weight-medium, 500);
        line-height: 24px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .dialog-header ha-icon-button {
        flex: none;
        touch-action: manipulation;
      }

      .dialog-tabs {
        flex: none;
        display: flex;
        gap: var(--ha-space-1, 4px);
        padding: var(--ha-space-1, 4px) var(--ha-space-4, 16px) var(--ha-space-3, 12px);
        overflow-x: auto;
        scrollbar-width: none;
        border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
        background: Canvas;
        overscroll-behavior-x: contain;
        touch-action: pan-x;
        -webkit-overflow-scrolling: touch;
      }

      .dialog-tabs::-webkit-scrollbar {
        display: none;
      }

      .dialog-tabs .chip {
        flex: none;
        touch-action: manipulation;
        -webkit-tap-highlight-color: transparent;
      }

      .dialog-scroll {
        flex: 1;
        min-height: 0;
        overflow: auto;
        overscroll-behavior: contain;
        -webkit-overflow-scrolling: touch;
        touch-action: pan-y;
        scrollbar-width: thin;
      }

      .dialog-content {
        padding: 0 var(--ha-space-6, 24px) var(--ha-space-6, 24px);
      }

      @media (max-width: 600px) {
        .dialog-title {
          font-size: var(--ha-font-size-l, 18px);
        }

        .dialog-content {
          padding:
            0
            var(--ha-space-4, 16px)
            calc(var(--ha-space-6, 24px) + var(--safe-area-inset-bottom, 0px))
            var(--ha-space-4, 16px);
        }
      }
    `,
  ];

  private _params?: DreameCardDialogParams;
  private _registeredHost?: SheetHost;
  private _closePromise?: Promise<boolean>;
  private _closeResolve?: (value: boolean) => void;
  private _closedFired = false;
  private _touchY?: number;

  public dialogNext = true as const;

  public get params(): DreameCardDialogParams | undefined {
    return this._params;
  }

  public set params(value: DreameCardDialogParams | undefined) {
    const old = this._params;
    this._params = value;
    this.requestUpdate("params", old);
  }

  protected updated(changedProperties: PropertyValues<this>) {
    super.updated(changedProperties);
    if (!changedProperties.has("params")) return;

    const nextHost = this.params?.host;
    if (this._registeredHost && this._registeredHost !== nextHost) {
      this._registeredHost.unregisterSheetDialog(this);
    }

    this._registeredHost = nextHost;
    this._registeredHost?.registerSheetDialog(this);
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

    const promise = Promise.resolve(true);
    this._closePromise = promise;
    this._close();
    return promise;
  }

  private _close = () => {
    if (this._closedFired) return;

    this.params?.host.closeSheet();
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
    this.remove();
  };

  private _onTouchStart = (ev: TouchEvent) => {
    this._touchY = ev.touches[0]?.clientY;
  };

  private _onTouchEnd = () => {
    this._touchY = undefined;
  };

  private _onTouchMove = (ev: TouchEvent) => {
    const target = ev.target as Node | null;
    const tabs = this.renderRoot.querySelector(".dialog-tabs");
    if (target && tabs?.contains(target)) return;

    const content = this.renderRoot.querySelector<HTMLElement>(".dialog-scroll");
    if (!content || !target || !content.contains(target)) {
      ev.preventDefault();
      return;
    }

    if (this._touchY === undefined || content.scrollHeight <= content.clientHeight) {
      ev.preventDefault();
      return;
    }

    const currentY = ev.touches[0]?.clientY;
    if (currentY === undefined) {
      ev.preventDefault();
      return;
    }

    const deltaY = currentY - this._touchY;
    const atTop = content.scrollTop <= 0;
    const atBottom =
      content.scrollTop + content.clientHeight >= content.scrollHeight - 1;

    if ((deltaY > 0 && atTop) || (deltaY < 0 && atBottom)) {
      ev.preventDefault();
    }
  };

  private _onWheel = (ev: WheelEvent) => {
    const target = ev.target as Node | null;
    const tabs = this.renderRoot.querySelector(".dialog-tabs");
    if (target && tabs?.contains(target)) return;

    const content = this.renderRoot.querySelector<HTMLElement>(".dialog-scroll");
    if (!content || !target || !content.contains(target)) {
      ev.preventDefault();
      return;
    }

    if (content.scrollHeight <= content.clientHeight) {
      ev.preventDefault();
      return;
    }

    const atTop = content.scrollTop <= 0;
    const atBottom =
      content.scrollTop + content.clientHeight >= content.scrollHeight - 1;

    if ((ev.deltaY < 0 && atTop) || (ev.deltaY > 0 && atBottom)) {
      ev.preventDefault();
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
      <div
        class="dialog-backdrop"
        role="dialog"
        aria-modal="true"
        aria-label=${host.t(`sheet.${name}` as StringKey)}
        @touchstart=${this._onTouchStart}
        @touchmove=${this._onTouchMove}
        @touchend=${this._onTouchEnd}
        @touchcancel=${this._onTouchEnd}
        @wheel=${this._onWheel}
      >
        <div class="dialog-header">
          <ha-icon-button
            .path=${mdiClose}
            .label=${host.t("sheet.close")}
            @click=${this._close}
          ></ha-icon-button>
          <div class="dialog-title">
            ${host.t(`sheet.${name}` as StringKey)}
          </div>
        </div>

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

        <div class="dialog-scroll">
          <div class="dialog-content">${this._content(host, name)}</div>
        </div>
      </div>
    `;
  }
}
