# Shahnawaz Akhtar Fatmee: portfolio

A minimal 3D portfolio for an AI engineer, built with Next.js 16, Tailwind CSS 4 and Three.js (React Three Fiber), exported as a static site.

**Concept: the forward pass.** Each page is a flight through a 3D neural network: scrolling moves the camera from layer to layer. The hero heading types through the target roles (`availability.roles` in `content.ts`).

**`/` (home)**: short and direct.

| Layer | Section |
| --- | --- |
| 00 input | Hero: availability, name, typing role, pitch, numbers, portrait |
| 01 approach | Secure, fast and cost-efficient AI: self-hosted, fine-tuned open models (`approach`) |
| 02 projects | "Explore my work" link to /projects |
| 03 skills | Core strengths and toolkit |
| 04 about | Story, experience, degree certificate, résumé |
| 05 output | Contact form and direct details |

**`/projects/`**: every project as a full-screen layer. On wide screens each has a floating 3D screen of the live site; clicking it opens the site. On phones a framed screenshot tilts into place instead.

| Layer | Section | Opens |
| --- | --- | --- |
| 00 index | Jump list of every project | |
| 01 voice | Consiva phone agent | consiva-voice.gignati.com |
| 02 retrieval | Consiva RAG assistant | consiva-ai-rag.gignati.com |
| 03 agents | FATMEE | github.com/Shahnawazfatmi/TARS |
| 04 multi-agent | Gignaati Workbench (contributor: AI integration & agents) | Microsoft Store listing |
| 05 founder | InfluPort, my startup | influport.in |
| 06 freelance | Innovations Demandify & Supply website | innovationdemandifysupply.com |
| 07 research | NVIDIA GB10 voice stack, BERT, CKD detection, movie recommender | |
| 08 output | "Hiring for an AI role?" | |

## Run it

```bash
npm install
npm run dev        # development server (port 3000 is often taken here; use: npx next dev -p 4173)
npm run build      # static export to /out
npm start          # serve /out locally
```

## Where things live

```
src/lib/content.ts                  all text, numbers and links (edit content here)
src/lib/journey.ts                  scroll position → camera depth
src/lib/shot.ts                     draws a screenshot inside a browser frame
src/components/three/NeuralScene    the 3D network, project screens, output core, camera
src/components/Experience.tsx       mounts the 3D behind the page
src/app/page.tsx                    home page
src/app/projects/page.tsx           projects page
src/components/Sections.tsx         layer tag, section heading, full project layer (shared)
src/components/RoleRotator.tsx      the typing role in the hero
public/shots/                       live-site screenshots (1440×900)
public/me/                          portrait (hero), avatar (logo), degree certificate (ID numbers redacted)
previous-design/                    the last design, kept for reference
```

## Common edits

- **Add a project**: add an entry to `projects` in `content.ts` with the next free `depth`, add a layer with the same depth to `projectLayers`, and bump the depths of the layers after it. Put a 1440×900 screenshot in `public/shots/`.
- **Refresh a screenshot**: replace the PNG in `public/shots/`, keeping the file name. `crop: [x, y, w, h]` shows only part of the image (used for the RAG chat widget).
- **Contact form delivery**: put your Formspree form ID in `site.formspree` in `content.ts` (for example `"abcdwxyz"`; the full `https://formspree.io/f/...` URL also works). It is public anyway, and this way the Netlify build has it too. `NEXT_PUBLIC_FORMSPREE_ENDPOINT` in `.env.local` overrides it locally. With neither, the form opens the visitor's email app.
- **Résumé**: replace `public/Shahnawaz_Akhtar_Fatmee_Resume.pdf`, keeping the file name.

## Deploy

The GitHub repo is connected to Netlify: every push to `main` rebuilds and publishes the site.
