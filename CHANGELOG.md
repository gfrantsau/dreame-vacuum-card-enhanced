# Changelog

## [0.1.99] - 2026-12-27

### Fixes
- **Button press feedback**: add the same subtle press-in scale used by the Viomi microwave card to the vacuum action buttons and circular icon buttons.

[0.1.99]: https://github.com/gfrantsau/dreame-vacuum-card-enhanced/releases/tag/v0.1.99

## [0.1.94] - 2026-12-27

### Fixes
- **Android select menus**: replace the platform picker used by select pills and floor selection with an in-card popover menu on Android, allowing the same control to close the menu on a second tap while preserving native iOS selectors.

[0.1.94]: https://github.com/gfrantsau/dreame-vacuum-card-enhanced/releases/tag/v0.1.94
## [0.1.93] - 2026-12-24

### Fixes
- **Map startup**: request the rendered map image even while the map camera is temporarily unavailable or calibration data has not arrived yet, allowing the Dreame integration to initialize the map without opening its device page.

[0.1.93]: https://github.com/gfrantsau/dreame-vacuum-card-enhanced/releases/tag/v0.1.93

## [0.1.92] - 2026-12-23

### Fixes
- **Modal tabs scrolling**: use the same minimum-distance horizontal reveal behavior as the card mode strip, without centering or jumpy `scrollIntoView()` positioning.
- **Modal tab interaction**: use native horizontal touch/trackpad scrolling plus smooth mouse-wheel and drag scrolling while preserving normal clicks.

[0.1.92]: https://github.com/gfrantsau/dreame-vacuum-card-enhanced/releases/tag/v0.1.92

## [0.1.91] - 2026-12-23

### Fixes
- **Map lifecycle**: prevent duplicate frame downloads, clear stale vector maps when switching robots, and stop map work while the card is detached.
- **Remote control**: keep the final stop command queued correctly when pointer lifecycle events fire more than once.
- **Display updates**: refresh card and tile features when Home Assistant replaces its entity-state formatter after translations load.
- **Cleaning history**: match map snapshots to runs by their exact start timestamp instead of list position.
- **Zone gestures**: cancel an in-progress zone edit when a pinch gesture starts.

### Features
- **Water volume**: expose the water-volume select in quick settings, the Cleaning sheet, and per-room custom cleaning settings.

[0.1.91]: https://github.com/gfrantsau/dreame-vacuum-card-enhanced/releases/tag/v0.1.91

## [0.1.21] - 2026-12-21

### Fixes
- **Desktop modal size**: keep the desktop dialog at a fixed height independent of sheet content, while preserving the existing large width.
- **Mobile behavior**: leave the adaptive iPhone bottom-sheet sizing and animation unchanged.

[0.1.21]: https://github.com/gfrantsau/dreame-vacuum-card-enhanced/releases/tag/v0.1.21

# Changelog

## [0.1.20] - 2026-12-21

### Fixes
- **Responsive modal**: use Home Assistant's adaptive dialog again so desktop keeps a normal large dialog while iPhone uses the native animated bottom-sheet presentation.
- **Mobile fullscreen**: force the iPhone bottom sheet to occupy the full dynamic viewport regardless of content amount.
- **Lovelace scroll stability**: restore the saved dashboard position after Home Assistant closes the dialog and restores focus, preventing the dashboard from jumping to the top.

[0.1.20]: https://github.com/gfrantsau/dreame-vacuum-card-enhanced/releases/tag/v0.1.20

# Changelog

## [0.1.19] - 2026-12-21

### Fixes
- **Lovelace scroll position**: restore the saved dashboard position after the Home Assistant dialog has actually opened, instead of restoring it before the native dialog enters the top layer.
- **Swipe to close**: restore downward swipe-to-close for the fullscreen modal while keeping the native Home Assistant dialog and its fullscreen viewport.
- **Tab interaction**: exclude horizontal tab swipes from the modal close gesture.

[0.1.19]: https://github.com/gfrantsau/dreame-vacuum-card-enhanced/releases/tag/v0.1.19

# Changelog

## [0.1.18] - 2026-12-21

### Fixes
- **Fullscreen modal**: use Home Assistant's native dialog with a forced 100vw x 100dvh surface on desktop and iPhone, independent of content height.
- **Lovelace scroll stability**: snapshot the dashboard's scroll containers before opening the modal and restore their positions after the native dialog enters the top layer.
- **Native interaction**: keep Home Assistant's own modal, focus and touch behavior instead of maintaining a custom overlay implementation.

[0.1.18]: https://github.com/gfrantsau/dreame-vacuum-card-enhanced/releases/tag/v0.1.18

# Changelog

## [0.1.17] - 2026-12-21

### Fixes
- **Modal rendering**: restore the last known working Home Assistant dialog implementation after the 0.1.16 fullscreen overlay introduced broken rendering on desktop and iPhone.
- **Interaction stability**: remove the custom fullscreen overlay, touch interception and non-native modal surface introduced in 0.1.16.
- **Regression control**: keep the root-level Home Assistant dialog-manager mounting introduced in 0.1.15 while reverting only the broken 0.1.16 dialog implementation.

[0.1.17]: https://github.com/gfrantsau/dreame-vacuum-card-enhanced/releases/tag/v0.1.17

# Changelog

## [0.1.16] - 2026-12-21

### Fixes
- **Fullscreen modal**: replace the native Home Assistant dialog with a root-level fixed sheet that always occupies the full viewport, regardless of content height.
- **Lovelace scroll stability**: the modal no longer enters the browser's native dialog top layer, so opening it does not change the dashboard scroll position.
- **iPhone interaction**: keep the modal outside the card shadow root while using ordinary DOM controls, avoiding native dialog hit-testing issues in the Companion App.

[0.1.16]: https://github.com/gfrantsau/dreame-vacuum-card-enhanced/releases/tag/v0.1.16

## [0.1.15] - 2026-12-21

### Fixes
- **Modal mounting**: open control sheets through Home Assistant's root-level dialog manager instead of rendering the adaptive dialog inside the card shadow root.
- **iPhone interaction**: move the modal out of the nested Lovelace card tree so iOS hit-testing and top-layer behavior are handled by Home Assistant's standard dialog architecture.
- **Lovelace scroll position**: avoid opening the modal from inside the dashboard's scrolling card subtree, eliminating the page jump to the top caused by the previous in-card dialog.

[0.1.15]: https://github.com/gfrantsau/dreame-vacuum-card-enhanced/releases/tag/v0.1.15

## [0.1.14] - 2026-12-21

### Fixes
- **Modal architecture**: replace the card's custom HTML dialog and iOS-specific scroll/touch hacks with Home Assistant's native `ha-adaptive-dialog`, letting HA own the modal layer, focus, scroll locking, and mobile bottom-sheet behavior.
- **Glass theme compatibility**: keep the dialog surface opaque through HA's supported dialog surface variable instead of styling a custom fixed overlay.
- **iPhone interaction**: remove JavaScript touch interception and manual viewport/scroll compensation that could cause missed taps and page jumps in the Companion App.

[0.1.14]: https://github.com/gfrantsau/dreame-vacuum-card-enhanced/releases/tag/v0.1.14

## [0.1.13] - 2026-12-21

### Fixes
- **iPhone modal behavior**: use a fixed in-document sheet on iOS/WKWebView instead of the native HTML dialog, avoiding the iOS dialog tap reliability and background-scroll issues.
- **Scroll position preservation**: opening the desktop native dialog now restores the exact page position captured before the dialog was shown.

## [0.1.12] - 2026-12-21

### Fixes
- **Modal page scroll lock**: lock the Home Assistant top-level page scroll position while a control sheet is open, allowing only the sheet's own content to scroll.
- **Modal interaction reliability**: remove the previous global wheel/touch interception that could survive a dialog DOM replacement and interfere with subsequent button presses.

## [0.1.11] - 2026-12-21

### Fixes
- **Modal background scroll lock**: wheel and touch gestures outside the open control sheet are blocked at the window capture level, preventing the Home Assistant dashboard or nested app scroll container from moving behind the modal.

Every release of Dreame Card, newest first. Each one is also published as a [GitHub release](https://github.com/fabioscarparo/dreame-vacuum-card/releases) with the bundle attached.

## [0.1.10] - 2026-12-21

### Fixes
- **Modal scroll isolation**: wheel and touch gestures no longer scroll the Home Assistant dashboard behind the control sheet; vertical wheel input over the sheet chrome is routed into the sheet content.

## [0.1.9] - 2026-12-21

### Fixes
- **Glass theme sheets**: control dialogs now use an opaque, theme-aware surface with a clearer backdrop so the controls remain readable on transparent/glass Home Assistant themes.

## [0.1.8] - 2026-12-17

### Fixes
- **Settings from dreame-vacuum 2.0.4**: the new obstacle crossing, stain recognition, voice and power saving settings showed up under *Other*. They now sit in the *Obstacles and AI*, *Voice and lights* and *Charging* groups, next to the settings they replace on newer robots.

### Documentation
- The bug report form says that *Current map data* is a camera entity, not a switch, to enable in Home Assistant's entity settings.

## [0.1.7] - 2026-12-11

### Fixes
- **Integration version in the debug info**: the version of the dreame-vacuum integration could be read from the update entity of this card, or of another repository with "dreame vacuum" in its name. It now comes only from the integration's own update entity.

### Documentation
- Dreame Vacuum Card is in the default HACS catalog, which is the Marketplace since Home Assistant 2026.11. The installation steps no longer ask to add a custom repository, and the bug report form points to the Marketplace.

## [0.1.6] - 2026-12-09

### Fixes
- **Maintenance notice names**: parts due for care showed the integration's internal keys, such as `sensor` or `water_outlet_filter`, and on the card each one appeared twice. They now use the same names as the maintenance tiles, each part once with its remaining life.
- **Maintenance sheet spacing**: the notice at the top of the sheet no longer touches the tabs, and it lists only the parts that have no tile.

### Documentation
- Add a preview of the floor switcher to the README.

## [0.1.5] - 2026-12-08

### Features
- **Floor switcher**: on robots with multi-floor maps, a chip over the map shows the current floor and lists the others, so the floor no longer has to be changed from the Settings sheet. It is locked during a run.
- **Floor on the tile**: the *Dreame Card setting* tile feature can show `selected_map`, to change floor from a Tile card.

### Fixes
- **Selections across floors**: picked rooms, zones and points are cleared when the robot changes floor, from the card or by itself. Room numbers repeat on every floor, so a pick made on one floor could clean rooms of another.

### Documentation
- Describe the floor switcher and the new tile setting in the README.

## [0.1.4] - 2026-12-04

### Features
- **Choose the station buttons on the tile**: the *Dreame Card station* tile feature now has a visual editor. It lists the station buttons your robot has, such as base station cleaning and self-repair, and shows the ones you check. With none checked it shows the first four, as before.

### Documentation
- List the valid `actions` keys of the station feature in the README.
- Add this changelog.

## [0.1.3] - 2026-12-02

### Features
- **German, French and Spanish**: the card's own strings (modes, actions, sheets, maintenance, editor) are now translated, using the same terms as the `dreame-vacuum` integration's translations. Regional variants such as `de-CH` or `fr-CA` use their base language; other languages still fall back to English. Corrections from native speakers are welcome.

### Fixes
- **Part names in German**: the reset confirmation keeps nouns capitalized, and the reset button's screen-reader label is a complete translated phrase instead of a word order built in code.

### Maintenance
- Map loader tests wait for finished downloads instead of a fixed time, so they no longer fail on busy CI runners.

### Documentation
- Add previews of the remaining sheets and card states to the README, and list the new languages.

## [0.1.2] - 2026-12-02

### Fixes
- **Avoid collision with Tasshack/dreame-vacuum v2.0+ embedded card**: rename custom elements from `dreame-vacuum-card` to `dreame-card` (Card Picker name: **Dreame Card**), along with `dreame-card-editor`, `dreame-card-map`, and the tile features (`custom:dreame-card-rooms-feature`, `custom:dreame-card-setting-feature`, `custom:dreame-card-station-feature`).

### Migration
- Update existing YAML cards from `type: custom:dreame-vacuum-card` to `type: custom:dreame-card` (and tile features from `custom:dreame-vacuum-*-feature` to `custom:dreame-card-*-feature`).
- The repository name and bundle filename (`dreame-vacuum-card.js`) are unchanged, so HACS updates in place.

## [0.1.1] - 2026-12-02

### Fixes
- **Cleaning path freezing mid-run**: filter empty and single-point `path` segments emitted by `dreame-vacuum` (e.g. across room, carpet, or mop-wash transitions) so invalid SVG `ML` commands no longer abort rendering of subsequent path segments, and deduplicate repeated consecutive vertices.
- **Map loader stalls**: add a 15 s request timeout (`AbortController`), `cache: "no-store"`, error retry backoff without locking on failed URLs, and proper resume when reconnecting the card or returning to the tab.
- **Live path reliability**: track `camera.*_map` `frame_id` alongside `entity_picture` for same-second updates, and keep the active cleaning path on same-floor frames where `dreame-vacuum` omits `path` entities while path length is unchanged.

### Documentation
- Add card icon, light/dark header wordmark, and status badges to the README.

## [0.1.0] - 2026-12-02

First release of **Dreame Vacuum Card**, a native-style Home Assistant dashboard card for Dreame robot vacuums using the [Tasshack/dreame-vacuum](https://github.com/Tasshack/dreame-vacuum) integration.

### Highlights
- **Interactive vector map**: client-side SVG rendering from `camera.<name>_map_data` with rooms, labels, walls, no-go/no-mop zones, virtual walls, live path, furniture, carpets, clickable obstacle photos, pan/zoom up to 8×, and live cleaning order strip. Automatic fallback to `camera.<name>_map` with calibration points.
- **Cleaning modes & quick settings**: whole home, ordered room selection, up to 5 movable/resizable zones, spot, and go-to (1 to 3 passes), plus context-aware quick settings and hold-to-drive remote control.
- **Control sheets**: Cleaning (with shortcuts), Rooms (with per-room overrides), Station, Maintenance (consumables with resets), Settings (with automatic Other/Diagnostics fallback and redacted debug export), and History.
- **Tile card features**: `dreame-vacuum-rooms-feature`, `dreame-vacuum-setting-feature`, and `dreame-vacuum-station-feature` for compact dashboards.
- **Native Home Assistant experience**: automatic entity discovery by `domain.translation_key`, `<ha-form>` visual editor, light/dark and custom themes, English and Italian UI, keyboard and screen-reader support.

### Requirements
- Home Assistant 2025.1 or newer
- `Tasshack/dreame-vacuum` integration
- Enable `camera.<name>_map_data` (*Current map data*) for the interactive vector map

[0.1.13]: https://github.com/gfrantsau/dreame-vacuum-card-enhanced/releases/tag/v0.1.13
[0.1.12]: https://github.com/gfrantsau/dreame-vacuum-card-enhanced/releases/tag/v0.1.12
[0.1.11]: https://github.com/gfrantsau/dreame-vacuum-card-enhanced/releases/tag/v0.1.11
[0.1.10]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.10
[0.1.9]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.9
[0.1.8]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.8
[0.1.7]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.7
[0.1.6]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.6
[0.1.5]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.5
[0.1.4]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.4
[0.1.3]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.3
[0.1.2]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.2
[0.1.1]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.1
[0.1.0]: https://github.com/fabioscarparo/dreame-vacuum-card/releases/tag/v0.1.0
