# ArtViSiON — Infinity Atelier & 3D Floating Owl Mascot (v7)

Interactive 3D exhibition counter portfolio (*Concept Nº 02 · Indore, Est. 2014*) integrated with the **60" (5 ft) double-sided rotating CGI Owl Mascot**, real-time 24-hour solar sky, individual grabbable acrylic/ACP layers, and universal cross-device / cross-OS UI.

---

## Live Features

- **60" (5 ft) Floating Double-Sided Owl Mascot** (`992 × 1524 mm`, scalable `24"–84"`)
  - Positioned outside the inner plaza inlay circle (`Z = +4920 mm`) with exact **1 ft (`304.8 mm`) levitation gap** above the honed travertine floor on a `Ø1065 mm` (`TT-1065`) 360° turntable.
  - **Layered CGI Construction:** Front & back `8 mm` cast black acrylic base sandwiching a proud `+9.8 mm` (`12 mm` thick) clear frosted **3000K warm-white neon** core, `3 mm` brushed Silver ACP, `24K` champagne Mirror Gold, warm-white opal neon eyes, and solid non-lit deep crimson beak/lips (`emissive = 0`).
  - **Seamless Articulation & Emotions:** Rounded ball-socket wings, independent foot stepping, live cursor eye tracking, idle blinking, tickle giggles, eye-touch startled jump, blushing shyness, beak/lip dance, and fast-touch run-away acting.
  - **16 Grabbable Materials:** Touch or pull any individual sheet to inspect exact mm dimensions, area (sf), weight (kg), kerf, adhesive & LED specs — synced live to both the on-screen glass card and the counter's 3D touchscreen tablet.
- **Exclusive Mascot Focus Mode:** Clicking/tapping the mascot smoothly zooms in and locks input exclusively to the mascot, showing a high-contrast **`← BACK`** pill (`Esc` supported) that pulls back into full live orbiting & spinning.
- **Unique Main Counter Table Drawers (`01–05`) & Island Sample Trays**
  - Main counter document drawers: **`01 STATIONERY`** (Cards & Quotes) · **`02 BRAND KIT`** (Identity Pack) · **`03 PORTFOLIO`** (Studio Folio) · **`04 BLUEPRINTS`** (Site Drawings) · **`05 DISPATCH`** (Job Sheets).
  - Circular island glass trays: **`01 · PRINT`** · **`02 · SIGN`** · **`03 · CRAFT`** · **`04 · FINISH`** · **`05 · BUILD`**.
- **Real-Time 24-Hour Solar Sky:** Physically calibrated daylight, golden hour, and twilight/night synced automatically to local device time (with live cycle preview, manual solar scrubber, and exposure slider `70–125%`).
- **Crisp Minimal Glass UI:** Subpixel-antialiased typography, aspect-matched 2K canvas textures (`anisotropy` maxed), dynamic `<meta name="theme-color">`, and `↺ Reset` right on the bottom dock.

---

## Universal Device & OS Compatibility

Tested CSS cascade, safe-area insets (`env(safe-area-inset-*)`), `100dvh` / `-webkit-fill-available`, normalized input events, and immersion fallbacks for:

| Device Class | Breakpoint / Input | OS & Browsers Supported |
|---|---|---|
| **4K / Ultrawide / Exhibition Kiosk** | `≥ 1920 px` | Windows 10/11 (Edge, Chrome, Firefox), Linux (Chrome, Firefox), ChromeOS |
| **Desktop & Laptop** | `1081 – 1919 px` | macOS (Safari, Chrome, Firefox + trackpad pinch), Windows, Linux |
| **Tablets / iPads** | `641 – 1080 px` | iPadOS Safari, Android Chrome/Samsung Internet, Windows Touch |
| **Smartphones (Portrait)** | `≤ 640 px` & `≤ 390 px` (iPhone SE / 360px) | iOS Safari (with bottom-sheet drawer + CSS fullscreen fallback), Android Chrome/WebView |
| **Smartphones (Landscape)** | `max-height: 500px` | Compact side-sheet layout on iOS & Android |
| **Accessibility** | `pointer: coarse`, `prefers-reduced-motion`, `prefers-contrast: more`, `:focus-visible`, ARIA | VoiceOver, TalkBack, keyboard `Esc` / `1–5` shortcuts |

---

## Quick Start & GitHub Pages Deploy

### Local Preview
```bash
# Python 3
python3 -m http.server 8080
# Open http://localhost:8080/
```
*(Or use any static server such as `npx serve .` — note that ES module imports require `http://` or `https://`, not `file://`.)*

### GitHub Pages
1. Push the contents of this folder to your GitHub repository (e.g. `main` or `rj` branch).
2. Enable **Settings → Pages → GitHub Actions** (the included `.github/workflows/pages.yml` handles deployment automatically) or serve from the root branch.
3. Optional full-kiosk entry page is preserved at `/kiosk.html`.

---

## Key Files

| File | Description |
|---|---|
| `index.html` | Main application shell (`?v=owl-cgi-07`), cross-OS PWA/mobile metadata, Studio / Catalogue / Specs tabs |
| `app.js` | Interactive 3D Counter scene, GLSL solar sky, plaza & drawers, touchscreen tablet, input & focus controller |
| `owl-mascot-3d.js` | Self-contained 60" (5 ft) double-sided CGI Owl Mascot ES module (contours, PBR textures, animations, SFX, grab API) |
| `minimal-ui.css` | Full-screen glass UI, crisp typography, safe-area insets, universal device & OS responsive system |
| `style.css` | Base layout styles for Catalogue & Specs tabs |
| `three.js` | Local Three.js (`r160`) runtime (zero external CDN dependency) |
| `original-screen.html` | Interactive countertop catalogue touchscreen app (embedded via iframe) |
| `original-models/` | 3D JSON models (`A–E`) for the five division islands |
| `kiosk.html` | Standalone kiosk view route |
| `.github/workflows/pages.yml` | Automated GitHub Pages deployment workflow |

---

## v7 Changelog Summary

- **Code & Memory Cleanup:** Removed dead/discarded GPU allocations in `app.js` (10 unused bay-front textures, 2 unused placeholder screen textures, 5 unused `SAMPLE WORLD` textures, empty `plant()` stub, 26 hidden `plazaLines`, 24 unused `treeTrunks`/`treeCrowns` `InstancedMesh` entries, hidden legacy `lampPosts`/`lampHeads`/`sunDisk`, unused `outdoorColors`, legacy lighting fallback, duplicate `keydown`/`Escape` listeners, and legacy header tab text overwrite). Added proper `.geometry.dispose()` on replaced Creative island meshes.
- **Unique Non-Repeating Labels:** Replaced repeated `ADVERTISING / BRANDING / CREATIVE / DESIGNING / EXECUTION` + `PULL TO EXPLORE` (5×) on main counter table drawers with `STATIONERY`, `BRAND KIT`, `PORTFOLIO`, `BLUEPRINTS`, and `DISPATCH` (plus `01–05` subtitles); replaced repeated `PULL ↔` (5×) on island glass trays with `01 · PRINT` through `05 · BUILD`; updated stale `ROTATING A` → `EST. 2014` and stale `48"` docs → `60" (5 ft)` floating specs.
- **Bug & Edge-Case Fixes:** Fixed mobile 2-finger pinch `distance === 0` (`NaN`) camera crash; raised `isolateRenderer` DPR from blurry `1.0/1.4` to crisp `1.75/2.25` with safe WebGL fallback; added WebGL init error card; wrapped `setPointerCapture` in `try/catch`; normalized Firefox `deltaMode` & macOS trackpad pinch wheel zoom; added `blur`/`visibilitychange` stuck-drag recovery; recalibrated `resetFocus()` for the `z = +4.92 m` mascot.
- **All-Device & Cross-OS UX:** Fixed CSS cascade ordering bug where mobile `@media` was overridden by desktop rules; added notch/home-bar safe areas, `100dvh`/`-webkit-fill-available`, `visualViewport` + `ResizeObserver`, `-webkit-backdrop-filter` + opaque `@supports not` fallback, iPhone Safari CSS immersion fullscreen (`✕ Exit Fullscreen`), dynamic status bar `theme-color`, touch-friendly `36 px+` targets, bottom-sheet mobile drawer, slim scrollbars, `:focus-visible`, and `prefers-reduced-motion`.
- **Docs Consolidated:** Merged redundant `README.txt`, `UPDATE_NOTES_OWL_V3.md`, and `QA-REPORT.md` into this single `README.md`.
