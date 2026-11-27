---
name: Architectural Engineering Atlas
description: Precision drafting-vellum and night-blueprint portfolio system with interactive numbered architecture plates and a coordinate index rail.
colors:
  drafting-paper: "#f3f1ec"
  vellum-surface: "#faf9f6"
  vellum-recessed: "#eae6dd"
  archival-ink: "#161b22"
  slate-ink: "#3f4a56"
  graphite-muted: "#5b6673"
  hairline-rule: "#d6d2c7"
  hairline-rule-strong: "#b5afa0"
  prussian-cobalt: "#1a4b8c"
  prussian-cobalt-hover: "#12386b"
  cobalt-wash: "#e5ecf6"
  on-cobalt: "#ffffff"
  drafting-copper: "#b5542b"
  copper-wash: "#f5e9e3"
  status-live: "#247a4d"
  blueprint-paper: "#0d1218"
  blueprint-surface: "#141b24"
  blueprint-recessed: "#10161e"
  blueprint-ink: "#e7e5de"
  blueprint-ink-secondary: "#adb7c2"
  blueprint-ink-muted: "#8c98a6"
  blueprint-rule: "#242e3b"
  blueprint-rule-strong: "#374556"
  blueprint-cobalt: "#6ba4f0"
  blueprint-cobalt-hover: "#8bb9f5"
  blueprint-cobalt-wash: "#162942"
  on-blueprint-cobalt: "#09192e"
  blueprint-copper: "#e07b51"
  blueprint-copper-wash: "#2e1d16"
  blueprint-live: "#4cc385"
typography:
  display:
    fontFamily: "Archivo, 'Be Vietnam Pro', ui-sans-serif, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2rem, 3.1vw, 2.85rem)"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Archivo, 'Be Vietnam Pro', ui-sans-serif, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.35rem, 2.2vw, 1.65rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Archivo, 'Be Vietnam Pro', ui-sans-serif, system-ui, -apple-system, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "0em"
  body:
    fontFamily: "'Be Vietnam Pro', ui-sans-serif, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "0.06em"
rounded:
  none: "0px"
  xs: "2px"
  sm: "3px"
  md: "4px"
  full: "9999px"
spacing:
  xs: "6px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  gutter: "clamp(16px, 3.2vw, 44px)"
  col-gap: "clamp(24px, 4vw, 56px)"
  section-y: "clamp(44px, 6vw, 76px)"
components:
  button-primary:
    backgroundColor: "{colors.prussian-cobalt}"
    textColor: "{colors.on-cobalt}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "40px"
  button-primary-hover:
    backgroundColor: "{colors.prussian-cobalt-hover}"
  button-secondary:
    backgroundColor: "{colors.vellum-surface}"
    textColor: "{colors.archival-ink}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "40px"
  button-secondary-hover:
    backgroundColor: "{colors.vellum-recessed}"
  button-compact:
    backgroundColor: "{colors.vellum-surface}"
    textColor: "{colors.archival-ink}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "34px"
  icon-button:
    backgroundColor: "{colors.vellum-surface}"
    textColor: "{colors.slate-ink}"
    rounded: "{rounded.sm}"
    width: "34px"
    height: "34px"
  chip-tech:
    backgroundColor: "{colors.vellum-surface}"
    textColor: "{colors.slate-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "3px 8px"
  plate-card:
    backgroundColor: "{colors.vellum-surface}"
    textColor: "{colors.archival-ink}"
    rounded: "{rounded.none}"
  project-card:
    backgroundColor: "{colors.vellum-surface}"
    textColor: "{colors.archival-ink}"
    rounded: "{rounded.none}"
    padding: "18px"
---

# Design System: Architectural Engineering Atlas

## Overview

**Creative North Star: "The Architectural Engineering Atlas"**

The portfolio rejects both dark neon developer-terminal clichés and generic centered editorial resumes. Instead, it stages distributed systems and AI platform engineering as a technical drafting folio: warm archival drafting paper in light mode paired with deep night-blueprint slate in dark mode, structured by 1px hairline grids, a sticky numbered coordinate rail (`01 FOLIO` through `05 CONTACT`), and interactive numbered architecture plates (`FIG. 01`–`FIG. 03`) framed by registration crop marks.

Every surface is engineered for high-signal technical verification without visual clutter. Display titles in `Archivo`, bilingual Vietnamese/English prose in `Be Vietnam Pro`, and coordinate indices and tabular telemetry in `JetBrains Mono` work together on crisp tonal steps rather than drop shadows or decorative gradients. Motion is limited to purposeful 160ms drafting state shifts and `IntersectionObserver`-triggered SVG flow dots that disappear under `prefers-reduced-motion`.

**Key Characteristics:**
- **Dual-polarity drafting palette:** Warm archival vellum (`#f3f1ec` ground, `#faf9f6` plate surface) by default, inverting cleanly to deep blueprint slate (`#0d1218` ground, `#141b24` plate surface) via `[data-theme='dark']` before first paint.
- **Numbered system plates:** Interactive `FIG. 01`–`FIG. 03` schematics with `10px × 10px` registration crop marks, dot-matrix canvas grids, clickable SVG nodes, and live specification inspectors.
- **Hairline structural rhythm:** `1px` rules and tonal surface alternation replace elevation shadows across cards, metric strips, and section dividers.
- **Bilingual EN/VI parity:** Self-hosted `Archivo`, `Be Vietnam Pro`, and `JetBrains Mono` subsets (`vietnamese`, `latin-ext`, `latin`) ensure crisp Vietnamese diacritics across UI chrome, SVG diagrams, and ATS PDFs.
- **Confirmed visual rejections:** No neon glows, glassmorphic cards, floating orbs, animated gradient text, or hidden-behind-hover skill tags.

## Colors

The palette pairs neutral architectural paper and slate inks with restrained Prussian cobalt for interactive authority and drafting copper for active protocol buses and failover states.

### Primary
- **Prussian Cobalt** (`#1a4b8c` light / `#6ba4f0` dark): Primary action buttons (`.btn--primary`), active coordinate rail markers, active figure tabs, focus rings, proof links, and selected SVG node outlines.
- **Prussian Cobalt Hover** (`#12386b` light / `#8bb9f5` dark): Hover state for primary buttons and underlined proof/jump links.
- **Cobalt Wash** (`#e5ecf6` light / `#162942` dark): Subtle background tint for selected diagram nodes, `FIG. 01`–`FIG. 03` badges, data-plane SVG zones, and CV menu action hover states.
- **On Cobalt** (`#ffffff` light / `#09192e` dark): High-contrast foreground text and selection ink over cobalt fills.

### Secondary
- **Drafting Copper** (`#b5542b` light / `#e07b51` dark): Highlights critical architectural buses and edges (e.g., `2-Way MCP Bus`, `Credential Pool`, `Kafka Saga Bus`), active `429 failover` simulation controls, animated SVG `FlowDots`, and award callouts.
- **Copper Wash** (`#f5e9e3` light / `#2e1d16` dark): Background fill for accented/promoted diagram nodes and active failover toggle buttons.
- **Status Live** (`#247a4d` light / `#4cc385` dark): Reserved strictly for the `7px` availability indicator dot (`.status-dot`) in the top margin strip.

### Neutral
- **Drafting Paper / Blueprint Paper** (`#f3f1ec` light / `#0d1218` dark): Root canvas background (`--paper`) and sticky header frosted backdrop (`color-mix(in srgb, var(--paper) 94%, transparent)`).
- **Vellum Surface / Blueprint Surface** (`#faf9f6` light / `#141b24` dark): Elevated flat plate canvas, cards (`.project`, `.skill-group`, `.principles__item`), metric strips, and control surfaces.
- **Vellum Recessed / Blueprint Recessed** (`#eae6dd` light / `#10161e` dark): Sticky coordinate rail background, plate headers and tab bars, diagram inspector strips, footer, and button hover fills.
- **Archival Ink / Blueprint Ink** (`#161b22` light / `#e7e5de` dark): Primary headings, metric values, and body emphasis.
- **Slate Ink / Blueprint Ink Secondary** (`#3f4a56` light / `#adb7c2` dark): Body copy, project summaries, bullet lists, and secondary button/link text.
- **Graphite Muted / Blueprint Ink Muted** (`#5b6673` light / `#8c98a6` dark): Monospace metadata, periods, SVG sub-labels, dot-grid background pattern (`20%`–`22%` opacity), and registration crop marks.
- **Hairline Rule & Strong Rule** (`#d6d2c7` & `#b5afa0` light / `#242e3b` & `#374556` dark): `1px` section dividers, table/metric cell partitions, card borders, and interactive plate frames.

### Named Rules
**The Signal-over-Decoration Rule.** Prussian cobalt signals primary actions, selection, and verified links; drafting copper signals active system buses, failover paths, and animated data flow. Neither accent is used as decorative page chrome.

**The Dual-Polarity Blueprint Rule.** Every semantic color variable in `:root` maps 1:1 to an explicit night-blueprint counterpart in `:root[data-theme='dark']` without relying on CSS filter inversions.

## Typography

**Display Font:** `Archivo` (weights `500`–`700`, fallback `'Be Vietnam Pro', ui-sans-serif, system-ui, -apple-system, sans-serif`)
**Body Font:** `Be Vietnam Pro` (weights `400`, `500`, `600`, fallback `ui-sans-serif, system-ui, -apple-system, sans-serif`)
**Label/Mono Font:** `JetBrains Mono` (weights `400`–`600`, fallback `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`)

**Character:** Engineered and bilingual by construction. All three families are self-hosted in `src/fonts/fonts.css` as split `woff2` subsets (`vietnamese`, `latin-ext`, `latin`) with `font-display: swap`, uniting geometric industrial headings (`Archivo`) with crisp Vietnamese diacritics (`Be Vietnam Pro`) and technical coordinate indices (`JetBrains Mono`).

### Hierarchy
- **Display** (`700`, `clamp(2rem, 3.1vw, 2.85rem)`, `1.06` line-height, `-0.025em` tracking): Hero identity title (`.hero__name`), paired with a `600` secondary role span (`clamp(1.4rem, 2.2vw, 2.05rem)`, `1.15` line-height, `-0.02em` tracking).
- **Headline** (`600`, `clamp(1.35rem, 2.2vw, 1.65rem)`, `1.2` line-height, `-0.02em` tracking): Featured architecture headings (`.feature__name`) and large interactive email display link (`.contact__email` at `clamp(1.35rem, 2.8vw, 2.1rem)`).
- **Title** (`600`, `1.125rem` / `18px`, `1.25` line-height): Secondary project card titles (`.project__name`) and timeline company names (`.job__company` at `1.0625rem`).
- **Body** (`400`, `1rem` / `16px`, `1.6` line-height): Primary reading prose, summaries, and bullet lists (`0.9375rem` inside dense detail blocks), capped at `48ch`–`66ch` measure with `text-wrap: pretty`.
- **Label** (`500`–`600`, `0.75rem`–`0.8125rem`, `0.04em`–`0.08em` tracking, uppercase where structural): Coordinate rail items (`01 FOLIO`), sticky section titles (`.section__title`), `FIG. 01`–`FIG. 03` badges, fact terms, and technology tags.

### Named Rules
**The Diacritic Parity Rule.** Headings, UI buttons, SVG labels, and body copy must remain legible and balanced in both English and Vietnamese without line-height clipping or fallback font substitution.

**The Tabular Telemetry Rule.** All date ranges, figure numbers, and quantitative KPI metrics (`--font-mono`, `font-variant-numeric: tabular-nums`) align vertically across strips and timelines.

## Layout

The application opens with a sticky `52px` top margin strip (`--header-h`) spanning full width above a two-region atlas shell (`.atlas-shell`): a `52px` sticky vertical coordinate rail (`--rail-w`) on the left and the main fluid content container (`--wrap: 1320px`, horizontal gutter `clamp(16px, 3.2vw, 44px)`) on the right.

In the opening viewport (`.hero`), an asymmetric two-column spread (`minmax(0, 0.92fr) minmax(0, 1.38fr)`, gap `18px clamp(24px, 3.5vw, 48px)`) pairs the engineer's title, 2-line summary, action controls, and `2×2` facts grid on the left with the interactive `FIG. 01`–`FIG. 03` Atlas Plate Showcase on the right. Below the hero, every section adopts a consistent two-column specification grid (`--cols: minmax(0, 260px) minmax(0, 1fr)`, `--col-gap: clamp(24px, 4vw, 56px)`), pinning sticky uppercase mono section headers in the left column while detailed architectures, diagrams, timelines, and skill matrices flow down the right column.

**Responsive Breakpoints:**
- `<= 1120px`: Hero spread and section grids collapse to single column; sticky left section titles unpin (`position: static`).
- `<= 1023px`: Left coordinate rail converts from a `52px` vertical column into a sticky horizontal scrollable top strip (`scroll-snap-type: x proximity`), hiding rotated desktop labels in favor of concise horizontal labels and adjusting `scroll-padding-top` to `calc(var(--header-h) + 46px)`.
- `<= 900px`: Secondary projects (`.more__grid`), skills (`.skills__grid`), principles, highlights, and contact grids stack to `1fr`; `.plate__metrics` flips from a `156px` right-hand vertical column to a horizontal 3-column strip under the SVG canvas.
- `<= 820px`: Deep-dive architecture diagrams default to `.diagram__stacked` ordered flow cards (`data-mobile-mode="stacked"`), exposing a `.diagram__toggle` button to switch into horizontally scrollable full SVG mode (`min-width: 780px`).
- `<= 640px`: Coordinate rail switches to an equal 5-column grid; hero plate SVG swaps to a 2-column `.plate__mobile-nodes` button grid; header location and status badges hide; hero type scales down (`1.65rem` name) for compact above-the-fold framing.

## Elevation & Depth

The Atlas is **flat-by-default**: depth is established through tonal stepping (`--paper` -> `--surface` -> `--surface-alt`) and crisp `1px` hairline borders (`--rule` / `--rule-strong`) rather than drop shadows. Interactive figure canvases (`.plate__canvas`, `.diagram__canvas`) embed subtle `1px` radial dot-grid drafting paper backgrounds (`18px` or `20px` pitch) to separate live schematic surfaces from surrounding prose.

### Shadow Vocabulary
- **Floating Menu Popover** (`box-shadow: 0 10px 26px rgba(15, 23, 42, 0.14)`): Used exclusively on `.cv-menu__panel` when expanded above sticky header and rail layers (`z-index: 50`).
- **Active Tab & Rail Indicators** (`box-shadow: inset -2px 0 0 var(--accent)` / `inset 0 -2px 0 var(--accent)`): Crisp `2px` inset stroke highlighting the active rail coordinate or plate tab without blur.
- **Sticky Frosted Header** (`backdrop-filter: blur(8px)` over `94%` `--paper`): Subtle surface separation when scrolling past content (`z-index: 40`).

### Named Rules
**The Hairline Partition Rule.** Adjacent cards, metric cells, and diagram panels share or butt against `1px` `--rule` borders rather than floating on drop shadows; elevation shadows are reserved strictly for transient overlaid menus.

## Shapes

The geometric vocabulary contrasts sharp architectural plates with tightly machined instrument controls:
- **Plates, Cards & Structural Grids (`0px`):** `.plate`, `.diagram`, `.project`, `.skill-group`, `.principles__item`, `.feature__metrics`, and `.feature__disclosure` use razor-sharp `0px` corners.
- **Registration Crop Marks:** Hero and deep-dive figure plates carry four `10px × 10px` L-shaped corner marks (`.plate__corner--tl/tr/bl/br`) offset `-5px` outside the border in `1.5px solid var(--ink-3)`.
- **Machined Controls (`2px`–`4px`):** Interactive buttons, language toggle, and header status chips use `3px` radius; tags, figure badges, and mobile node buttons use `2px`; SVG architecture nodes use `rx="3"` (hero plate, topped with a `3.5px` cobalt/copper cap bar) and `rx="4"` (deep-dive boxes).
- **Status Indicator (`50%`):** Only `.status-dot` (`7px × 7px`) is circular.

## Components

Every interactive surface transitions in `160ms cubic-bezier(0.2, 0, 0, 1)` (`--ease-draft`), uses explicit `1px` borders, and enforces `2px solid var(--accent)` `:focus-visible` outlines (`outline-offset: 2px`).

### Buttons & Controls
- **Primary Button (`.btn--primary`):** `40px` height, `0 16px` padding, `3px` radius, Prussian cobalt fill (`--accent`) with `--on-accent` text; shifts to `--accent-hover` on hover.
- **Secondary / Compact Button (`.btn`, `.btn--sm`):** `40px` (`34px` compact) height, `--surface` fill, `1px solid var(--rule-strong)` border; shifts to `--surface-alt` fill and `--ink` border on hover.
- **Icon & Language Controls (`.icon-btn`, `.lang-switch`):** `34px` height, `--surface` background, `1px solid var(--rule)` border; `.lang-switch` renders `EN / VI` in monospace `0.75rem` with the active code highlighted in `600` weight `--ink`.
- **Proof & Text Links (`.text-link`, `.text-link--proof`):** Inline flex with `14px`–`16px` stroke icons and `1px` bottom border (`--rule-strong`, or `45%` `--accent` for verified repository/deployment links).

### Chips & Badges
- **Tech Stack Tags (`.tags li`):** Rendered un-truncated in the DOM for `Cmd+F` lookup; `3px 8px` padding, `2px` radius, `0.75rem` monospace `--ink-2` on `--surface` with `1px solid var(--rule)`.
- **Figure Index Badges (`.feature__fig`):** `2px 6px` padding, `2px` radius, `0.75rem` uppercase `600` monospace `--accent` over `--accent-wash` with a `40%` `--accent` hairline border.

### Cards & Containers
- **Secondary Project Cards (`.project`):** Vertical flex containers (`18px` padding, `--surface`, `1px solid var(--rule)`) with top-aligned summary/tags and bottom-pinned `border-top` disclosure (`<details>`) + repository link or private deployment note.
- **Skill Groups & Principles (`.skill-group`, `.principles__item`):** `14px`–`16px` padded `--surface` containers with `1px solid var(--rule)` borders arranged in 2-column desktop grids.

### Navigation
- **Top Margin Strip (`.site-header`):** Sticky `52px` bar holding uppercase monospace brand identity, location (`HA NOI · UTC+7`), live availability pill, `EN / VI` toggle, theme toggle, and `CV · PDF` dropdown menu (`.cv-menu__panel`, `min-width: 248px`) offering EN/VI PDF downloads and online previews.
- **Coordinate Index Rail (`.atlas-rail`):** Sticky `52px` left rail dividing viewport height into 5 equal cells (`01 FOLIO`–`05 CONTACT`) with rotated vertical monospace text (`writing-mode: vertical-rl; transform: rotate(180deg)`). Active section receives `--surface` background, `--accent` text, and `inset -2px 0 0 var(--accent)`.

### Signature Component: Interactive Atlas Plates & Architecture Diagrams
- **Hero Plate Showcase (`.plate`):** Combines a header bar (`FIG. 01`–`FIG. 03` title + jump link), dot-grid interactive SVG canvas (`viewBox="0 0 724 276"`), live specification inspector (`role="status" aria-live="polite"`), right-hand `156px` 3-row telemetry strip, and 3-column bottom tab switcher (`role="tablist"`). Clicking or pressing `Enter`/`Space` on any SVG node highlights it in `--accent-wash` and updates the spec readout.
- **Deep-Dive Architecture Diagrams (`.diagram`):** Full-width interactive SVG schematics (`SotaAgents`, `LLM Gateway`, `CareerViet`) featuring Control/Data Plane zone boundaries, `FlowDots` SMIL particle animations triggered once on intersection (with `Replay flow` button), and a domain-specific `Simulate 429 failover` state toggle in `FIG. 02` that visually transitions `OpenAI` to dashed `.arch-node--cooldown` and promotes `Anthropic Claude` to `.arch-node--promoted` copper routing.

## Do's and Don'ts

### Do:
- **Do** preserve the `1px` `--rule` / `--rule-strong` structural hairline grid and tonal surface hierarchy (`--paper` -> `--surface` -> `--surface-alt`) across all new sections and cards.
- **Do** use `JetBrains Mono` with `font-variant-numeric: tabular-nums` for figure indices (`FIG. 01`), coordinate rail anchors, date spans, and telemetry readouts.
- **Do** supply complete English and Vietnamese copy (`src/data/profile.js`, `src/data/profile.vi.js`, `src/data/ui.js`) and verify diacritic clearance in `Archivo` and `Be Vietnam Pro`.
- **Do** keep every interactive SVG diagram keyboard-navigable (`role="button"`, `tabIndex={0}`, `aria-pressed`), paired with an `aria-live="polite"` inspector and a mobile stacked fallback below `820px`.
- **Do** render all technology tags directly in the DOM rather than hiding them behind "Show more" truncation, preserving `Cmd+F` findability for technical reviewers.

### Don't:
- **Don't** introduce drop shadows, glassmorphic floating cards, neon glows, or decorative gradients onto flat vellum/blueprint plates.
- **Don't** omit registration crop marks (`.plate__corner`) on numbered `FIG.` architecture plates or apply rounded pill corners (`> 4px`) to structural containers.
- **Don't** use drafting copper (`--copper`) for generic buttons or links; reserve it for critical system buses, `429 failover` hot paths, flow animations, and awards.
- **Don't** run continuous looping animations or ignore `@media (prefers-reduced-motion: reduce)` on SVG flow particles and `160ms` transitions.
- **Don't** alter `/cv.html` or `/cv-vi.html` print layout rules when extending the web atlas tokens.
