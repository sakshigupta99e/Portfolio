# Glorifire Quotient Case Study Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A page at `/case-study/quotient` that matches the "TV - 4" design at 1400px and reads well on phones.

**Architecture:** One React component plus one stylesheet, like the Inventory case study. Every size is `calc(N * var(--u))`, where `--u` is one design pixel. Text sections use normal flow with the design's gaps; notes and connector lines are absolutely placed over each screenshot, and drop into the flow below 1000px.

**Tech Stack:** React 19, TypeScript, plain CSS, `@fontsource/poppins`, `@fontsource/assistant` (new).

**Spec:** `docs/superpowers/specs/2026-12-22-glorifire-quotient-case-study-design.md`

## Global Constraints
- Copy is verbatim from the SVG, typos included. Business Benefit is numbered 1-6.
- Title Poppins 700 52px; h2 600 30px; h3 500 26px; body 400/600 20px; notes Assistant 400/600 20px; bands 600 36px.
- Content column 1260px (70-1330); note boxes 370px wide, 20px radius, `#FFFBF4`.
- No deployment.

## Review Focus
- 320-390px phones: no sideways scrolling, nothing clipped.
- Widths 1000-1399: same line breaks as 1400, notes still on their targets.
- Screens wider than 1400: bands reach both edges, content centred.
- Trailing slash in the URL still opens the page; the other pages still open.
- Missing alt text on informative images.

### Task 1: Images
**Files:** Create `src/assets/quotient/*`
**Produces:** `hero-tablets.webp`, `fiitjee-logo.webp`, `pattern.svg`, `flower.webp`, `interview-1.webp`, `interview-2.webp`, `trial-screens.webp`, `screen-landing.webp`, `screen-journey.webp`, `screen-weightage.webp`, `screen-grid.webp`, `screen-grid-edit.webp`, `screen-faculty.webp`, `faculty-table.webp`
- [ ] Extract each embedded image, cropped to its frame by the SVG pattern transform; composite the sidebar patch onto `screen-grid`.
- [ ] Render the tablets group at 2x on transparency.
- [ ] Check: each file's aspect ratio equals its frame's to within 1%. Commit.

### Task 2: Page
**Files:** Create `src/components/QuotientCaseStudy.tsx`, `src/components/quotientCaseStudy.css`; modify `src/App.tsx`, `src/caseFiles.ts` (`href: '/case-study/quotient'`), `package.json`, `README.md`
**Produces:** `export default function QuotientCaseStudy()`
- [ ] Write the layout check first: every SVG text line outside the tablets exists on the page at 1400px within 1.5px of its x and baseline (the title: y only); page height 13136. Run it; it fails.
- [ ] Build the page until the check passes. `tsc --noEmit` is clean.
- [ ] Commit.

### Task 3: Visual checks
- [ ] Compare with the PDF render section by section at 1400px; list every remaining difference.
- [ ] Check 360, 390, 768, 1024, 1920: `scrollWidth === clientWidth`; at 1024 the line breaks equal those at 1400.
- [ ] Home, Inventory and the card's button still work. Commit and push the branch.
