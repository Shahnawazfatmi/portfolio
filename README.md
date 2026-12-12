# Shahnawaz Akhtar Fatmee: portfolio

One immersive page built with Next.js 16, Tailwind CSS 4 and Three.js (React Three Fiber), exported as a static site.

**Concept: the forward pass.** Scrolling flies the camera through a 3D neural network. Each section is a layer, and signals pulse from layer to layer. Every project layer has a floating browser window showing a real screenshot of the live site; clicking it opens the site. On phones and tablets the same framed screenshot appears as a normal link.

| Layer | Section | Opens |
| --- | --- | --- |
| 00 input | Hero, headline numbers | |
| 01 founder | InfluPort, my startup | influport.in |
| 02 voice | Consiva phone agent | consiva-voice.gignati.com |
| 03 retrieval | Consiva RAG assistant | consiva-ai-rag.gignati.com |
| 04 agents | FATMEE | github.com/Shahnawazfatmi/TARS |
| 05 multi-agent | Gignaati Workbench (contributor: AI integration & agents) | Microsoft Store listing |
| 06 freelance | Innovations Demandify & Supply website | innovationdemandifysupply.com |
| 07 lab | NVIDIA GB10 voice stack, BERT, CKD detection, movie recommender | |
| 08 method | How a project runs, principles | |
| 09 skills | Core strengths (AI agents, AI system design, full-stack AI) and grouped toolkit | |
| 10 about | Story, experience, degree certificate, résumé | |
| 11 output | Contact form and direct details | |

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
src/app/page.tsx                    all sections
public/shots/                       live-site screenshots (1440×900)
public/me/                          portrait (hero), avatar (logo), degree certificate (ID numbers redacted)
previous-design/                    the last design, kept for reference
```

## Common edits

- **Add a project**: add an entry to `projects` in `content.ts` with the next free `depth`, add a layer with the same depth to `layers`, and bump the depths of the layers after it. Put a 1440×900 screenshot in `public/shots/`.
- **Refresh a screenshot**: replace the PNG in `public/shots/`, keeping the file name. `crop: [x, y, w, h]` shows only part of the image (used for the RAG chat widget).
- **Contact form delivery**: set `NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/your-id` in `.env.local` and in your host's settings. Without it, the form opens the visitor's email app.
- **Résumé**: replace `public/Shahnawaz_Akhtar_Fatmee_Resume.pdf`, keeping the file name.

## Deploy (free)

- **Vercel**: import the repo at vercel.com.
- **Netlify**: run `npm run build`, then drag `out/` onto https://app.netlify.com/drop.
