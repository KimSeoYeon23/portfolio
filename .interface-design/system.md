# Design System — Interactive Workbench Portfolio

## Direction & Feel
- **Editorial Technical Workbench**: Quiet, readable monochrome editorial layout paired with live interactive engineering demos. Hierarchy relies on crisp `1px` hairlines, tabular monospace metrics, and high-contrast ink rather than decorative card boxes, tinted alert panels, or highlighter background pills. Single exception: tech stack chips (pattern 6) carry a faint brand tint so stacks scan at a glance.
- **Avoid**: Traffic-light tinted boxes, thick (`3px`) decorative left accent borders, background `<mark>` metric pills that break parenthesis spacing, double dividers between adjacent hairline sections, or dimming primary problem/result prose in `--wb-muted`.

## Depth Strategy
- **Borders-only + Minimal Surface Shift**: Every section and ledger uses `1px` `var(--wb-hairline)` rules on a unified `var(--wb-panel)` or `var(--wb-canvas)` surface. Reserve `var(--wb-elevated)` only for inset preview frames or controls.

## Token Hierarchy (`src/app/globals.css`)
- **Surfaces**:
  - `--wb-canvas`: `#ffffff` (light) / `#0f1116` (dark)
  - `--wb-panel`: `#ffffff` (light) / `#161922` (dark)
  - `--wb-elevated`: `#f3f5fa` (light) / `#0a0c10` (dark)
- **Borders**: `--wb-hairline` (`#e1e4ec` light / `rgba(226, 230, 240, 0.12)` dark) — cool neutrals; no warm/olive greys (they read as muddy).
- **Text**:
  - `--wb-ink`: `#15171c` (light) / `#eef0f5` (dark) — body uses `85%` (`problem`/`solution`) and `92%` (`result`) opacity for high legibility.
  - `--wb-muted`: `#5b6170` (light) / `#9aa1b2` (dark) — strictly for metadata labels, captions, and secondary indexes (`02`).
- **Semantic Accents**:
  - `--wb-accent`: `#2340e8` (light) / `#8c9cff` (dark) — cobalt "review pencil" accent (7:1 on panel), index `01`, and problem metric underline.
  - `--wb-pass`: `#15803d` (light) / `#6ec498` (dark) — verified metric indicator dot, index `03`, and result numbers.
  - `--wb-fail`: `#c81e1e` (light) / `#f06449` (dark) — failures and heatmap heat colors only; never a UI accent.
  - `--wb-warn`: `#b45309` (light) / `#e8b960` (dark) — sample mockup source disclosure notice.

## Typography & Spacing
- **Fonts**: `--font-sans` (`IBM Plex Sans KR` via `next/font/google`, `--font-plex-kr`) for Korean editorial body; `--font-mono` (`IBM Plex Mono` via `next/font/google`, `--font-plex-mono` with `font-variant-numeric: tabular-nums`) for indexes (`01`–`03`), ratios, and quantitative metrics.
- **Spacing Base Unit**: `4px` (`space-y-2` `8px` list items, `mt-2.5` `10px` header-to-list, `pt-4`/`space-y-4` `16px` modal section rhythm, `py-5` `20px` stacked case study rows with `gap-x-6` `24px` title column and `gap-x-8` `32px` list columns).

## Reusable Patterns
1. **2-Column Hairline KPI Ledger** (`ProjectDetailModal`)
   - `grid grid-cols-2 divide-x divide-[var(--wb-hairline)] border-y border-[var(--wb-hairline)]`
   - Cell label with small `size-1.5` `var(--wb-pass)` status dot + tabular monospace headline value (`14px`–`15px` bold `--wb-ink`).
2. **Editorial Summary Block (`EditorialSummaryBlock`, `src/components/workbench/EditorialSummary.tsx`)**
   - Numbered header row (`01` `--wb-accent` / `02` `--wb-muted` / `03` `--wb-pass` in `11px` mono + `13px` bold `--wb-ink` title).
   - High-contrast bullet list (`space-y-2`, `13px`, `leading-[1.68]`) fed by `splitSummaryItems()` (`sentences` for problem/solution, parenthesis-aware `results` for comma-separated achievements).
   - Used identically in stacked form inside `ProjectDetailModal` (`border-t pt-4 first:border-t-0 first:pt-0`) and stacked `divide-y` rows inside `CaseStudyPanel` (`CASE_ROW_CLASS`: md+ `7rem` title column + list, lg+ list in `columns-2`).
3. **Pure-Typography Metric Emphasis (`HighlightedMetricText`, `src/lib/text-format.ts`)**
   - Highlights only quantitative tokens (arrowed deltas, dimensions `24×24px`, ranges `1.1~2.9`, percentages, currency, unit-bound metrics) while excluding version strings (`React 19`, `MySQL 9.6`, `SHA-256`).
   - Renders inline `<span>` without background fill or horizontal padding so surrounding parentheses stay flush:
     - `problem`: `font-mono font-semibold text-[var(--wb-ink)] underline decoration-[var(--wb-accent)]/55 decoration-1 underline-offset-[3px]`
     - `solution`: `font-mono font-semibold text-[var(--wb-ink)]`
     - `result`: `font-mono font-semibold text-[var(--wb-pass)]`
4. **Chronological Archive List (`CareerArchive`)**
   - `<ol>` of hairline-separated rows (newest `period` first), not a card grid: `lg:grid-cols-[136px_240px_1fr]` = period/company · borderless-radius thumbnail button · title button + summary + `result`-tone highlights + `TechStack` chips + links. Filters use the same underline-tab style as the stage tabs.
5. **Screen Origin Disclosure (`ProjectDetailModal`, `CareerArchive`)**
   - Distinguishes `public-service` (`실서비스 화면`), `local-app` (`로컬 실행 화면`), and `virtual-mock` (`직접 제작한 UI 샘플` / `화면 N장 · 직접 제작 샘플` caption under the archive thumbnail) without altering real UI screenshot fidelity.
6. **Tech Stack Chips (`TechStack`, `src/components/workbench/TechStack.tsx`)**
   - Splits the record's `"A · B · C"` string into `Badge variant="outline"` chips: ink text (`--wb-ink`), `size-1.5` brand-color dot, `color-mix(in srgb, <brand> 45%, transparent)` border, and `10%` background.
   - Brand colors come from simple-icons; a trailing version (`React 19`) is stripped for lookup. Techs whose brand color is black or missing (Next.js, Notion API, OpenAI API, WebSocket, Zustand, CKEditor, amCharts) fall back to `--wb-ink`.
   - Spans only, so it is valid inside `<button>` rows. Used in `ProjectDetailModal`, `CareerArchive` rows, the `ProjectStage` header and collapsed rows, and the `WorkbenchHero` "주력" line.
