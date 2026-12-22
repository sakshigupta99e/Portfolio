# Glorifire Quotient case study page: design

Status: approved 2026-12-22.

**Intent.** Publish the Glorifire Quotient (GQ) case study in the portfolio, matching the Figma frame "TV - 4" (1400 x 13136). Sources: the SVG export (measurements, artwork) and the PDF export (visual truth, including list markers, which the SVG drops).

**Goals**
- At 1400px wide: positions, sizes, weights, colours and line breaks match the PDF.
- Wider: content centred, coloured bands edge to edge. Phones: one readable column; each note sits below its screenshot, no connector lines.
- Real, selectable text. Opens from the card's "See the real numbers" button.

**Non-goals.** No creative changes, no copy edits, no deployment.

**Decisions**
- Main title: Poppins Bold 52px (owner's choice; the design uses Recoleta Alt). Everything else as in the SVG: Poppins, and Assistant 20px in the note boxes.
- Lists: bullets for Outcome and "From where did the problem arise?"; numbers for the others.
- Business Benefit is numbered 1-6 in the existing order (the design reads 1, 2, 3, 4, 6, 5).
- First interview photo rounded, second square. Use the sharper of the supplied/embedded image.
- Hero tablets and connector lines are taken from the SVG artwork.

**Approaches**
1. Real web page built from the SVG's measurements. More work; readable on phones. **Picked.**
2. Embed the SVG. Fast and exact on desktop, unreadable on phones, 7.5 MB.

**Left to the builder.** Component structure, image formats, breakpoint. Follow the Inventory case study's conventions.

**Check.** Compare the page with the PDF section by section at 1400px; check phone and wide widths.
