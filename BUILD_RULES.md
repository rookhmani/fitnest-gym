# BUILD_RULES.md (FitNest Gym, concept project by MANI10X)

## Page depth rules (most important)
- Every page must be LONG. Minimum: the section count listed in my request for that page.
- Every section must be generous: at least py-20 on desktop, a heading, 2-3 sentences of 
  real copy, AND a visual element (image slot, bento grid, numbered list, card row, 
  table, timeline, or interactive widget). No section may be only a heading and one 
  sentence. No big empty areas.
- Every page starts with a hero of at least min-h-[80vh] that has: eyebrow label, giant 
  uppercase headline, supporting paragraph, 2 CTA buttons, a large ImageSlot with a 
  glow-frame, floating glass info cards, glow orbs and diagonal-stripe decoration.
- Every page ends with an animated gradient CTA band.
- At 1440x900, each page should scroll at least 6 to 10 screen-heights (Home 14+).
- Alternate section backgrounds: ink #07070A, carbon #101015, graphite #1A1A22, and an 
  occasional lime #C6F135 band with dark text. Never two identical-looking sections in a row.
- Mix layouts: bento grids, split image/text, overlapping cards, sticky columns, 
  horizontal scroll rows, giant numbered lists, marquee tickers, outlined watermark text.

## Design
- Dark premium fitness look. Colors: lime #C6F135 primary accent, orange #FF6B2C secondary, 
  ember #FF3D2E sparingly, white, mist #A1A1AA.
- Huge uppercase display headings (Bebas Neue/Oswald) with clamp() sizes, Inter body.
- Rounded-3xl cards, 1px white/10 borders, soft glows, subtle grain, dotted grid patterns, 
  angled section dividers, neon hover glows.

## Images
- Every image goes through <ImageSlot /> reading from src/data/images.js. Missing files 
  show a polished designed placeholder (animated gradient + dotted grid + large faded 
  Lucide icon + caption), never a broken image, empty box or raw URL.
- Each page needs at least 8 image slots (Home 16+). Use frames: glow-frame, offset-frame, 
  tilt-card, stacked, badge-corner. Images must be large and overlap text blocks for depth.
- Keep IMAGES_NEEDED.md updated with every slot: file name (.webp), page and section, 
  size/aspect ratio, one-line photo description.

## Motion
- Reveal on scroll (fade-up, fade-left/right, scale-in, stagger), hover lifts, tilt, 
  shine on buttons, marquee tickers, animated gradient CTA, scroll progress bar, 
  floating Book-a-Trial button. Respect prefers-reduced-motion.

## Honesty
- Top notice bar and footer line: "Concept project by MANI10X. Fictional gym, created to 
  showcase our work."
- NEVER invent testimonials, reviews, ratings, awards, certifications, member counts, 
  years in business, results, before/after, statistics or medical claims. 
- Trainers: first names only, labelled sample profiles. Pricing and schedule labelled sample.
- No real brands, logos, addresses, phones or emails.

## Quality
- Responsive 320px to 1920px, no horizontal scroll, no overlap, 44px touch targets.
- One H1 per page, per-page title and meta description, accessible tabs/accordions/menus.
- No console errors, no dead links, every button works.
- After each page: run npm run build and fix errors.
