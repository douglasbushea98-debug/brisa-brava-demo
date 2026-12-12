# Build brief: Brisa Brava Coffee Roasters — demo website (FICTIONAL)

You are building a portfolio-quality sample website for a FICTIONAL small business. It will be shown on Fiverr to sell website design, so it must look custom-designed by a skilled human studio, NOT like a template or typical AI output. Work autonomously in this folder (it is the project root) until everything below is done and npm run build passes.

## Business (all fictional)
- Name: Brisa Brava Coffee Roasters. Small-batch Cuban-style coffee roaster with a walk-up ventanita (window) and a few stools, in Little Havana, Miami. Fictional address: 1418 SW 8th St Suite B, Miami, FL 33135 (fictional; phone 305-555-0142; email hola@brisabrava.example).
- Story: family roaster started by fictional siblings "Marisol and Tico Abreu" in 2016 in a garage in Westchester, moved to Calle Ocho in 2021. Roasts on a 15-kilo drum. Sells cafecito, colada, cortadito, café con leche, pastelitos, plus bags of beans (blends e.g. "Madrugada" dark espresso blend, "Brisa" medium, "Malecón" single-origin, decaf "Siesta"). Offers colada catering trays for offices, and a Saturday cupping class.
- Hours: Mon–Sat 6:30am–3pm, Sun 7am–1pm.
- Write all copy yourself: confident, warm, a little witty, with occasional Spanish words (Miami Spanglish), never cheesy. No lorem ipsum.
- Reviews: 6–8 invented reviews with invented first names + last initial. No real people.

## Pages (Astro multi-page)
1. Home (/) — hero, short story teaser, featured menu items, beans for sale, review highlight, visit/hours, CTA.
2. Menu (/menu) — ventanita drinks with prices, pastries, bags of beans (with roast level, tasting notes, price), catering trays.
3. About (/about) — story, the roasting process (visual step sequence), values.
4. Reviews (/reviews) — full reviews page, styled distinctively (not a 3-card grid).
5. Visit & Order (/visit) — hours, address, stylized map illustration (SVG, not a real embed), catering / order-ahead inquiry form.
- Shared header nav and footer on all pages. Footer MUST include exactly: "Demo site — fictional business, made for a design portfolio."
- The form must NOT submit anywhere: no action URL, preventDefault in JS, then show an inline message like "This is a demo — nothing was sent." Same for any newsletter field.

## Stack
- Astro (latest) + Tailwind CSS (use the official current integration, e.g. @tailwindcss/vite for Tailwind v4) + GSAP with ScrollTrigger for scroll motion. Install via npm. Static output.
- Respect prefers-reduced-motion (disable/simplify animations).
- Make sure content is visible even if JS fails (don't leave elements at opacity 0 permanently; set initial hidden states from JS, not CSS, or use gsap.from).
- Also set up so it can be built with base path "/" (default). Do NOT git push, do NOT create any GitHub repo, do NOT deploy anywhere. A local git init + commit is fine.

## Design direction (decide boldly, then commit)
Before coding, write DESIGN.md with your chosen direction: palette (with hex), type pairing, layout ideas, texture, motion. Suggested direction (refine it, but keep its spirit): "Sun-bleached Calle Ocho print shop" — looks like vintage Cuban coffee-bag and cigar-box labels, hand-painted ventanita signage and risograph prints. Warm cane-sugar cream paper background with subtle grain/noise texture (SVG feTurbulence or CSS), deep espresso brown ink, a hot tomato/coral red and a faded Miami teal or mango accent. Stamped/badge elements, ticket-stub price tags, slightly rotated stickers, thick rules, misregistered two-color print effect on some headings, a scrolling marquee strip (e.g. "CAFECITO · COLADA · CORTADITO ·").
- Typography: distinctive pairing. Big expressive display face (e.g. a high-contrast or chunky serif or a condensed poster face from Fontshare or Google Fonts — e.g. Zodiak, Gambetta, Boska, Tanker, Rowdies, Anton, "Climate Crisis", "DM Serif Display", "Bodoni Moda" — your call) + a clean but characterful body face + optional mono for prices. BANNED fonts: Inter, Roboto, Poppins, Space Grotesk, Montserrat, Playfair Display, Fraunces, Open Sans, Arial/system default as the main look. Self-host or load via Google Fonts / Fontshare API.
- Layout: asymmetric, editorial. Overlapping elements, off-grid image placement, huge type that bleeds, varied section rhythms. AVOID: purple/blue gradients, centered-everything hero, generic three equal cards in a row, glassmorphism, rounded-everything SaaS look, emoji icons, stock "hero with button on dark overlay".
- Imagery: prefer hand-built SVG/CSS illustration (coffee bag labels, cups, palm fronds, roaster drum, the ventanita window, bean shapes, a stylized map). If you use photos, use ONLY free-license Unsplash/Pexels images with NO recognizable people/faces, download them into public/images/ (verify each file is a real image, not an HTML error page) and list sources in CREDITS.md. Never real people's photos.
- Motion: purposeful — headline reveals, parallax stickers, marquee, menu items sliding in, a roaster drum or bean that rotates on scroll. Not everything should animate.
- Fully responsive: must look intentional at 390px phone width (mobile nav menu that works, no horizontal overflow, readable type) and 1440px desktop.
- Accessibility basics: semantic HTML, alt text, sufficient contrast, focus states.

## Done when
- npm run build succeeds with no errors and dist/ contains all 5 pages.
- No horizontal scrolling at 390px width on any page (check for overflow; use overflow-x: clip on body only as last resort).
- DESIGN.md and (if photos used) CREDITS.md exist.
- Print a short summary of what you built and the final design choices at the end.

