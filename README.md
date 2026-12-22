# Sakshi · Portfolio

My product design portfolio: a one-page site built with React, Vite, TypeScript and Framer Motion, styled with plain CSS.

## Sections

| Section | Component | Content file |
|---|---|---|
| Hero: animated sky, pixel crab on the "Humans" selection box, viewfinder video frame, clickable design-token tag | `src/components/Hero.tsx` | `src/hero.ts` |
| Case files: four flip cards with the story on the back | `src/components/CaseFiles.tsx` | `src/caseFiles.ts` |
| The path: work history | `src/components/Path.tsx` | `src/path.ts` |
| Three beliefs: looping illustrations | `src/components/Beliefs.tsx` | `src/beliefs.ts` |
| Social proof: testimonials carousel | `src/components/Proof.tsx` | `src/proof.ts` |

To change words, links or media, edit the content file. The components don't need to change.

## Case study pages

| Page | Where |
|---|---|
| Inventory Mgmt | `/case-study/inventory`, React component `src/components/InventoryCaseStudy.tsx` |
| Glorifire Quotient | `/case-study/quotient`, React component `src/components/QuotientCaseStudy.tsx` |
| Liquidity Dashboard | `/case-study/liquidity/`, a self-contained static page in `public/case-study/liquidity/` (copy of the Framer case study, full width, no header or footer) |

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
npm run preview  # serve the production build
```

## Deploy

`netlify.toml` is set up for Netlify: build command `npm run build`, publish folder `dist`.

## Still to do

- Add `public/resume.pdf` (the "Resume" and "Download resume" links point to it).
- Add your photo and the 60-second video in `src/hero.ts` (`photo`, `video`).
- Swap the text stand-ins for the Case files logos with sharp SVG exports from Figma.
- Add links for "See the real numbers" on the AI Projects card in `src/caseFiles.ts`, and proofread the card copy.
- About, Contact and Footer sections.
