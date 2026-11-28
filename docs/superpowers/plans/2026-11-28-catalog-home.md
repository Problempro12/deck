# Catalog Home Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make `/` a pleasant brand-first home: Deck stage hero (no featured deck), continue strip, filterable queue with theme dots and slide counts.

**Architecture:** Pure lib for last-visit storage + theme accent hex; richer `StageMark` + CSS atmosphere; `CatalogPage` rewrite; one write from `DeckPage` into localStorage.

**Tech Stack:** Vite, React 19, Tailwind 4, Vitest, existing fonts (Bricolage, IBM Plex).

**Spec:** `docs/superpowers/specs/2026-11-28-catalog-home-design.md`

## Global Constraints

- Hero must not depend on any presentation slug.
- Russian UI; keep «Слайды» / «Доклад» link names for existing tests.
- No new npm deps; CSS motion with `prefers-reduced-motion`.
- No purple glow / card-wall / emoji.
- Push to `main` deploys.

## Review Focus

- Corrupt / missing localStorage → continue strip hidden, page still works.
- Unknown slug in last-visit → strip hidden.
- Filter empty → one «Ничего» line, list not blank crash.
- Reduced motion → no drift / stagger required for correctness.
- Heading still matches `/Колоды/` or updated test if copy changes to brand-led H1.

---

### Task 1: Last visit + theme accent

**Files:**
- Create: `src/lib/lastVisit.ts`
- Create: `src/lib/lastVisit.test.ts`
- Modify: `src/lib/themes.ts` — add `accent: string` hex per theme; `getThemeAccent(id)`
- Modify: `src/lib/themes.test.ts` — accent present for every theme id

**Interfaces:**
- Produces: `type LastVisit = { slug: string; slide: number; at: number }`; `LAST_VISIT_KEY = 'deck:last'`; `readLastVisit(): LastVisit | null`; `writeLastVisit(visit: LastVisit): void`; `getThemeAccent(id: DeckThemeId | undefined): string`

- [ ] **Step 1:** Tests: read null when empty/corrupt; write then read round-trip; `getThemeAccent('north-frost') === '#9fd0ff'` (and peers: dark-academic `#e2b13c`, court-gold `#e4c27a`, iron-pair `#e0a45a`, loss-ledger `#ff5a3c`, code-demo `#5eead4`, light-seminar `#8a6a12`).

- [ ] **Step 2:** Implement lib + theme accents.

- [ ] **Step 3:** `npm test -- src/lib/lastVisit.test.ts src/lib/themes.test.ts` → PASS

- [ ] **Step 4:** Commit `feat: add last-visit storage and theme accent hex`

---

### Task 2: Persist visit from DeckPage

**Files:**
- Modify: `src/pages/DeckPage.tsx` — `useEffect` on `slug`+`index` → `writeLastVisit`
- Modify: `src/pages/DeckPage.test.tsx` — assert localStorage after render with `?s=2`

- [ ] **Step 1:** Failing test that welcome `?s=2` writes `{ slug: 'welcome', slide: 2, ... }`.

- [ ] **Step 2:** Implement effect (1-based slide via `toSlideParam` / index+1).

- [ ] **Step 3:** Tests pass; commit `feat: remember last opened slide on deck page`

---

### Task 3: StageMark atmosphere + catalog CSS

**Files:**
- Modify: `src/components/StageMark.tsx` — stronger ramp light + `stage-drift` class
- Modify: `src/index.css` — `@keyframes stage-drift`, `.catalog-ambient` background, `.queue-rise` stagger, reduced-motion kills

- [ ] **Step 1:** Visual-only; no new unit test required beyond build.

- [ ] **Step 2:** Implement CSS + StageMark; commit `style: ambient stage mark for catalog hero`

---

### Task 4: CatalogPage rewrite

**Files:**
- Modify: `src/pages/CatalogPage.tsx`
- Modify: `src/pages/CatalogPage.test.tsx`

**Behavior:**
- Hero: brand Deck as display H1 (or keep visible «Колоды» for test — prefer keep an h1 matching `/Колоды|Deck/`; update test to `getByRole('heading', { name: /Deck/i })` and keep a visible «Колоды» section heading).
- Copy under brand: `Сцены для докладов.`
- StageMark in hero (brand only).
- Continue strip if `readLastVisit()` slug exists in `listPresentations()`.
- Queue: accent dot, description, `N слайдов`, filter input; `/` focuses filter when not in input.
- Empty filter → «Ничего».

- [ ] **Step 1:** Extend tests: continue link when storage set; filter hides non-match; theme/description/slide count visible for jargon; first «Доклад» href unchanged.

- [ ] **Step 2:** Implement page.

- [ ] **Step 3:** `npm test && npm run build` → PASS

- [ ] **Step 4:** Commit `feat: redesign catalog home with stage hero and filter`

- [ ] **Step 5:** Push `main`; confirm deploy.
