# Design System — Interactive Workbench Portfolio

## Direction & Feel
- **Editorial Technical Workbench**: Quiet, readable monochrome editorial layout paired with live interactive engineering demos. Hierarchy relies on crisp `1px` hairlines, tabular monospace metrics, and high-contrast ink rather than decorative card boxes, tinted alert panels, or highlighter background pills.
- **Avoid**: Traffic-light tinted boxes, thick (`3px`) decorative left accent borders, background `<mark>` metric pills that break parenthesis spacing, double dividers between adjacent hairline sections, or dimming primary problem/result prose in `--wb-muted`.

## Depth Strategy
- **Borders-only + Minimal Surface Shift**: Every section and ledger uses `1px` `var(--wb-hairline)` rules on a unified `var(--wb-panel)` or `var(--wb-canvas)` surface. Reserve `var(--wb-elevated)` only for inset preview frames or controls.

## Token Hierarchy (`src/app/globals.css`)
- **Surfaces**:
  - `--wb-canvas`: `#fafafa` (light) / `#121212` (dark)
  - `--wb-panel`: `#ffffff` (light) / `#1a1a1a` (dark)
  - `--wb-elevated`: `#f1f1ef` (light) / `#0c0c0c` (dark)
- **Borders**: `--wb-hairline` (`#e2e2de` light / `rgba(244, 244, 242, 0.12)` dark)
- **Text**:
  - `--wb-ink`: `#111111` (light) / `#f4f4f2` (dark) — body uses `85%` (`problem`/`solution`) and `92%` (`result`) opacity for high legibility.
  - `--wb-muted`: `#5a5a57` (light) / `#949490` (dark) — strictly for metadata labels, captions, and secondary indexes (`02`).
- **Semantic Accents**:
  - `--wb-accent`: `#c81e1e` (light) / `#f06449` (dark) — primary terracotta accent, index `01`, and problem metric underline.
  - `--wb-pass`: `#15803d` (light) / `#6ec498` (dark) — verified metric indicator dot, index `03`, and result numbers.
  - `--wb-warn`: `#b45309` (light) / `#e8b960` (dark) — sample mockup source disclosure notice.

## Typography & Spacing
- **Fonts**: `--font-sans` (`Pretendard Variable`, `Pretendard`, sans-serif) for Korean editorial body; `--font-mono` (`JetBrains Mono`, monospace with `font-variant-numeric: tabular-nums`) for indexes (`01`–`03`), ratios, and quantitative metrics.
- **Spacing Base Unit**: `4px` (`space-y-2` `8px` list items, `mt-2.5` `10px` header-to-list, `pt-4`/`space-y-4` `16px` modal section rhythm, `py-5` `20px` + `px-6`/`pr-6`/`pl-6` `24px` 3-column case study grid).

## Reusable Patterns
1. **2-Column Hairline KPI Ledger** (`ProjectDetailModal`)
   - `grid grid-cols-2 divide-x divide-[var(--wb-hairline)] border-y border-[var(--wb-hairline)]`
   - Cell label with small `size-1.5` `var(--wb-pass)` status dot + tabular monospace headline value (`14px`–`15px` bold `--wb-ink`).
2. **Editorial Summary Block (`EditorialSummaryBlock`, `src/components/workbench/EditorialSummary.tsx`)**
   - Numbered header row (`01` `--wb-accent` / `02` `--wb-muted` / `03` `--wb-pass` in `11px` mono + `13px` bold `--wb-ink` title).
   - High-contrast bullet list (`space-y-2`, `13px`, `leading-[1.68]`) fed by `splitSummaryItems()` (`sentences` for problem/solution, parenthesis-aware `results` for comma-separated achievements).
   - Used identically in stacked form inside `ProjectDetailModal` (`border-t pt-4 first:border-t-0 first:pt-0`) and 3-column `divide-x` grid inside `CaseStudyPanel` (`py-5 md:pr-6 / md:px-6 / md:pl-6`).
3. **Pure-Typography Metric Emphasis (`HighlightedMetricText`, `src/lib/text-format.ts`)**
   - Highlights only quantitative tokens (arrowed deltas, dimensions `24×24px`, ranges `1.1~2.9`, percentages, currency, unit-bound metrics) while excluding version strings (`React 19`, `MySQL 9.6`, `SHA-256`).
   - Renders inline `<span>` without background fill or horizontal padding so surrounding parentheses stay flush:
     - `problem`: `font-mono font-semibold text-[var(--wb-ink)] underline decoration-[var(--wb-accent)]/55 decoration-1 underline-offset-[3px]`
     - `solution`: `font-mono font-semibold text-[var(--wb-ink)]`
     - `result`: `font-mono font-semibold text-[var(--wb-pass)]`
4. **Screen Origin Disclosure (`ProjectDetailModal`, `CareerArchive`)**
   - Distinguishes `public-service` (`실서비스 화면`), `local-app` (`로컬 실행 화면`), and `virtual-mock` (`직접 제작한 UI 샘플` / `제작 샘플` thumbnail tag shown on mixed-source projects) without altering real UI screenshot fidelity.
