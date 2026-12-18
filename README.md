# Shahnawaz Akhtar Fatmee: portfolio

A newspaper-style portfolio for an AI engineer, set as a broadsheet called **The Daily Inference**. Built with Next.js 16 and Tailwind CSS 4, exported as a static site.

**Design.** Warm newsprint paper (#f3eee3) with a fine grain, black ink (#16130f) and one press red (#a3161a). Four faces: UnifrakturMaguntia (masthead only), Playfair Display (headlines), Source Serif 4 (body copy, decks) and Libre Franklin (kickers, labels, bylines). Structure comes from rules: heavy, double and hairline, not shadows or rounded cards. Photos print in halftone (greyscale plus a dot screen) and come back in colour on hover.

**Motion, kept newspaper-quiet.** The masthead settles like a press plate, the front-page headline prints word by word, the "Latest" ticker runs under the masthead, the wanted role flips like a split-flap board, numbers count up, a typewritten "Live wire" replays an agent booking, a red dot runs along Fig. 1, the experience rail fills as you scroll, and sections rise in. Everything stops under reduced motion.

**Opening.** On a fresh visit or reload of the front page, the paper lies folded on a desk; a click, scroll, swipe or key press unfolds it and zooms into the live page (`src/components/PaperIntro.tsx`). It is skipped when returning from `/projects/`, for `/#section` links and under reduced motion.

**Ask my AI.** A retrieval assistant that runs entirely in the browser: it scores the question against `src/lib/kb.ts` (built from `content.ts`) and streams the best answer back with links to its sources. No server, no API key, no data sent.

**`/` (front page)**

| Section | id | What it holds |
| --- | --- | --- |
| Front page | `top` | Lead story with portrait, Position Wanted classified, By the numbers, Live wire, Inside this edition |
| Opinion | `approach` | Secure, fast, cost-efficient AI: op-ed, pull quote, Fig. 1 pipeline, three pillars |
| Section B teaser | `work` | "Explore my work" and three clippings, linking to `/projects/` |
| Classifieds | `stack` | Three competency ads and the skill listings |
| Profile | `about` | Career record with filling rail, degree clipping, fact file |
| Letters | `contact` | Email, phone, links and the clip-and-send contact form |

**`/projects/` (Section B: Technology)**: an index, then every project as a full article (B1–B6): kicker, headline, deck, a halftone screenshot that opens the live site, By the numbers, How it's built, stack and buttons. Then research briefs (B7) and a closing Position Wanted ad.

## Run it

```bash
npm install
npm run dev        # development server (port 3000 is often taken here; use: npx next dev -p 4173)
npm run build      # static export to /out
npm start          # serve /out locally
```

## Where things live

```
src/lib/content.ts                  all text, numbers and links (edit content here), incl. the paper's name and ticker
src/lib/kb.ts                       knowledge base and retrieval for "Ask my AI"
src/app/globals.css                 the newspaper design system (paper, rules, type, halftone, motion)
src/app/page.tsx                    front page
src/app/projects/page.tsx           Section B: every project
src/components/SiteHeader.tsx       masthead, edition line and sticky section bar
src/components/Paper.tsx            ticker, section bar, word-by-word headline
src/components/AgentTrace.tsx       the "Live wire" agent dispatch
src/components/AskAI.tsx            the "Ask my AI" panel
src/components/RoleRotator.tsx      the flipping role in Position Wanted
public/shots/                       live-site screenshots (1440×900)
public/me/                          portrait, avatar, degree certificate (ID numbers redacted)
previous-design/                    an earlier design, kept for reference
```

## Common edits

- **Add a project**: add an entry to `projects` in `content.ts` and put a 1440×900 screenshot in `public/shots/`. Page numbers (B1, B2…) follow the order of the list.
- **Refresh a screenshot**: replace the PNG in `public/shots/`, keeping the file name.
- **Teach "Ask my AI" something new**: add an entry to `kb` in `src/lib/kb.ts` with the words visitors might use in `keys`.
- **Contact form delivery**: put your Formspree form ID in `site.formspree` in `content.ts` (for example `"abcdwxyz"`; the full `https://formspree.io/f/...` URL also works). It is public anyway, and this way the Netlify build has it too. `NEXT_PUBLIC_FORMSPREE_ENDPOINT` in `.env.local` overrides it locally. With neither, the form opens the visitor's email app.
- **Résumé**: replace `public/Shahnawaz_Akhtar_Fatmee_Resume.pdf`, keeping the file name.

## Deploy

The GitHub repo is connected to Netlify: every push to `main` rebuilds and publishes the site.
