# PROJECT_CONTEXT.md — CO1023 Digital Systems Prep (HCMUT)

> **Read this file FIRST before scanning or grepping the repo.** It contains the full architecture, invariants, file map, storage schema, and design rules so new chats stay fast and quota-efficient.

- **Repo:** `nguyengiaphu1/co1023-digital-systems-prep` (default branch: `main`)
- **Live Site (GitHub Pages):** https://nguyengiaphu1.github.io/co1023-digital-systems-prep/
- **Stack:** Zero-build static SPA — Vanilla HTML5, CSS3, classic browser `<script>` JS (works on both `https://` and `file://`, 100% offline-capable).
- **Test / Validation:** `npm test` (`node scripts/validate_bank.mjs`) — validates all 200 static MCQs (IDs 1–200, 4 unique options, valid answers, non-empty explanations, all 61 SVG refs), 29 ICs, 26 traps, 5 formula groups, and stress-tests **500** dynamically generated problems across all 10 generators.
- **Last Updated:** 2026-12-14

---

## 1. File Map (~8,900 lines total)

| File | Lines | Role & Exports |
| --- | ---: | --- |
| `index.html` | ~380 | App shell, Warmly ambient halo stage, 5-tab segmented nav (`#modeTabs`), 5 `<section id="view-*">` views, appearance popover, confirm modal, toast host. **Remember to bump `?v=N` on edited CSS/JS files for GitHub Pages cache-busting!** |
| `css/styles.css` | ~1,800 | Warmly Tactile UI design system: light (`Warmly Apricot`) & dark (`Smoked Espresso`) themes, 4 atmosphere presets (`warm`, `emerald`, `aqua`/`ocean`, `sunset`), spring-gliding `.segmented-thumb`, `.exp-steps` numbered explanations, Generator History panel, 2-col Guide page grid, responsive breakpoints (`1120px`, `860px`, `720px`). |
| `js/app.js` | ~1,500 | Main IIFE SPA controller: persistence (`co1023_ds_prep_v1`), `syncSegmentedThumb()`, `switchMode()`, `renderExplanationHTML()`, Practice mode + keyboard shortcuts (`1-4`/`A-D`, `←`/`→`, `F`, `Esc`), Mock Exam engine + timer + guide tab lock, Infinite Generator + persistent History (`renderGeneratorHistory`), Browse/Search, Dedicated full-page Guide (`renderGuidePage`). |
| `js/generator.js` | ~800 | `window.DS_GENERATOR` — 10 algorithmic procedural generators with guaranteed unique options, distractor traps, dynamic SVG payloads, and rich `exp: { core, steps[], tip, distractors }`. |
| `js/svg-diagrams.js` | ~895 | `window.DS_SVG` — 28 static schematics (`DIAGRAMS`) + dynamic `render74151(inputs, selects)` and `render7Seg(bits)` in crisp monochrome `currentColor` exam-paper style. |
| `js/data-ic-guide.js` | ~504 | `window.DS_GUIDE` — `{ ics[29], traps[26], formulas[5] }` (all 29 unlabeled exam 74xx ICs including 7447, 74151, 74163, 74191, 7485, 74138, 74293, 74382, etc.). |
| `js/data-part1.js` | ~658 | `window.DS_CATEGORIES` (8 categories) + `window.DS_QUESTIONS_P1` (IDs 1–48: Cat 1 Number Systems/BCD, Cat 2 Boolean/Gates/K-Maps). |
| `js/data-part2.js` | ~751 | `window.DS_QUESTIONS_P2` (IDs 49–99: Cat 3 Adders/ALU/Timing, Cat 4 MUX/DEMUX/74151). |
| `js/data-part3.js` | ~707 | `window.DS_QUESTIONS_P3` (IDs 100–147: Cat 5 Decoders/7447/7485/Bus, Cat 6 Flip-Flops/Sequential). |
| `js/data-part4.js` | ~805 | `window.DS_QUESTIONS_P4` (IDs 148–200: Cat 7 Counters/Glitches, Cat 8 Shift Regs/Johnson/Blind 74xx). |
| `scripts/validate_bank.mjs` | ~109 | Node VM test runner for static bank + SVG integrity + 500-run generator stress test. |
| `pdfs/` | 3 PDFs | Print-ready A4 Landscape B&W open-book exam sheets: `CO1023_Dang_Bai_Va_Cach_Giai.pdf` (6p), `CO1023_Cam_Nang_29_IC_74xx.pdf` (9p, 29 core + 13 bonus ICs), & `CO1023_Giai_Nhanh_De_K24.pdf` (10p, all 55 K24 Exam Qs with SVGs + inline answers/solutions). |

---

## 2. SPA Modes & Key Features

All 5 modes live in `#modeTabs` (with sliding spring thumb `#modeTabThumb`) and map to URL hashes (`#practice`, `#exam`, `#generator`, `#browse`, `#guide`):

1. **Luyện tập (`#view-practice`)**: 200 verified MCQs across 8 HCMUT categories (includes all 55 Exam 2024–2025 Mã 2003 Qs + 10 PDF-key-fixed Qs), live stats ribbon, category/tag filters, instant-grade toggle, shuffle/reset, sticky 6-col navigator grid, keyboard shortcuts.
2. **Thi thử (90p) (`#view-exam`)**: 4 presets (`exam2024` 55Q/90m, `full55` 55Q/90m, `quick25` 25Q/40m, `traps30` 30Q/45m), optional answer shuffling, countdown timer, HCMUT 0.25-rounded 10-point grading, per-category breakdown, retry-missed-only exam. **Automatically locks `#guideModeTab` while exam is active.**
3. **Tính toán ∞ (`#view-generator`)**: 10 infinite procedural generators (`signed_repr`, `signed_arith`, `bcd_add`, `rca_timing`, `hex_xor`, `mux_74151`, `counter_freq`, `shift_johnson`, `seg7_7447`, `blind_ic`) + **persistent History panel (`#genHistoryCard`)** storing up to 100 solved problems with `Tất cả / Chỉ câu sai` filter, expandable SVG + step-by-step explanation, and `Luyện tiếp dạng này →`.
4. **Tra cứu (`#view-browse`)**: Full-text search + category/tag filters across all 200 questions with toggleable answers and inline explanations.
5. **IC 74xx & Bẫy (`#view-guide`)**: Dedicated full-page 2-column reference view with Warmly sliding sub-tabs (`#guidePageTabs` / `#guideTabThumb`) for `29 IC 74xx (Ẩn tên)` (live search + family filters), `26 Bẫy & Lỗi PDF`, and `Bảng Công Thức`.

---

## 3. Persistence Schema (`localStorage`)

Key: `co1023_ds_prep_v1`
```json
{
  "uiVersion": 2,
  "theme": "light | dark",
  "wallpaper": "warm | emerald | aqua | sunset",
  "blur": 14,
  "motion": true,
  "answers": { "<qId>": 0 },
  "revealed": { "<qId>": true },
  "flagged": { "<qId>": true },
  "instantGrade": true,
  "order": [1, 2, "...200"],
  "genHistory": [{ "uid": "...", "num": 1, "time": "HH:MM", "genId": "...", "badge": "...", "lo": "...", "stem": "...", "options": [], "answer": 0, "chosen": 0, "isCorrect": true, "diagram": null, "exp": {} }],
  "genStreak": 0,
  "genRight": 0,
  "genTotal": 0
}
```
Note: `uiVersion: 2` ensures legacy v1 users migrate to `warm` + `blur: 14` while preserving all saved progress.

---

## 4. Non-Negotiable Design & Engineering Invariants

1. **Warmly Tactile Aesthetic**:
   - Warm espresso neutrals (`#261E19`, `#5D5047`, `#84776D`) in light mode, Smoked Espresso (`#171311` / `#F5EFE9`) in dark mode — never cold generic slate/pure black.
   - Deep charcoal-espresso primary CTAs (`--cta-bg`), floating white utility pills, soft sandstone segmented tracks with **spring-gliding `.segmented-thumb`** (`cubic-bezier(0.32, 1.18, 0.44, 1)` synced via `syncSegmentedThumb()`).
   - Typography: `Be Vietnam Pro` + `JetBrains Mono` (`tabular-nums` for counters/timers/scores).
   - No kicker pills above `<h1>`, no one-sided `border-left` stripes on explanation boxes, no nested bordered card clutter.
2. **Authentic Exam-Fidelity SVGs (ZERO Spoilers!)**:
   - All schematics in `js/svg-diagrams.js` and dynamic generator SVGs MUST stay clean monochrome `currentColor` engineering drawings.
   - **NEVER** put answer bitstrings, ON-segment lists, formulas (`T_min = ...`, `Worst-case = ...`), state sequences (`0000→1000→...`), MOD counts, opcode tables (`000:CLR...`), blind-IC function subtitles (`Sync Counter`, `8-to-1 MUX`), or trap warning callouts on SVGs.
3. **Detailed Step-by-Step Explanations**:
   - Every explanation must explain the underlying logic, show numbered intermediate steps (`exp.steps[]`), give a concrete 3-second exam shortcut (`exp.tip`), and call out common distractor traps (`exp.distractors`).
4. **Cache-Busting & Zero-Build**:
   - Keep classic deferred `<script>` tags (no bundler/ESM imports in browser).
   - Whenever modifying `css/styles.css`, `js/app.js`, `js/generator.js`, or `js/svg-diagrams.js`, increment its `?v=N` query param in `index.html` so GitHub Pages visitors don't get stuck on stale cache.
   - Always run `npm test` before committing.

---

## 5. Recent Changelog

- `fe86d77` (2026-12-14): Stripped all answer spoilers, formulas, state sequences, and blind-IC function hints across all 28 SVGs + dynamic 7447/74151 diagrams; unified to monochrome exam-paper ink style (`?v=5`).
- `7839850` (2026-12-14): Moved `IC 74xx & Bẫy` into dedicated full-page 5th tab (`#view-guide`), added persistent `Tính toán ∞` history panel (`#genHistoryCard`), and upgraded all 10 generators + `renderExplanationHTML` with numbered step-by-step worked solutions and 3-second tips (`?v=4`).
- `76c4add` (2026-12-14): Added Warmly spring-sliding pill thumb (`syncSegmentedThumb`) to mode and guide segmented tab bars (`?v=3`).
- `c5d156a` (2026-12-14): Added `?v=2` cache-busting query params to `index.html`.
- `fb72b7e` (2026-12-14): Redesigned entire app with Warmly Tactile light/dark UI (Warmly Apricot / Smoked Espresso, 4 atmospheres, mobile responsive polish, inline SVG favicon).
- `bc93bb3` (2026-12-14): Initial release (200 MCQs, 10 infinite generators, 29 IC 74xx guide, validation suite).
