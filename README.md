# Math 0 Question Bank

Mathematics (0) study site: **777 questions across 24 sections** —
lecture examples (Chapter 1 complete, Chapter 2 complete, Chapter 3
slides 1–19 only), Sheet 1 (212), Sheet 2 (134), and the two mock
exams (Mock Exam 1 + Mock Exam 2 — Chapters 1 & 2, 40 MCQ + 20
True/False each) featured at the top, organized lesson by
lesson, with a collapsible smart board for handwritten steps
(zoom/pan, lock zoom, per-question handwriting saved on the visitor's
device; collapse preference is global and persisted), last-step
choices (4 for MCQ, 2 for True/False) that lock on pick and then
reveal the full solution steps, and progress that resumes where each
visitor left off. Explanation videos are locked until a question is
solved («الفيديو: حل الأول عشان يفتح»); the urgent button
(«مستعجل مفيش وقت عايز الفيديو دلوقتي») opens the video early and
marks the question yellow («مستعجل», neither correct nor wrong) —
choices stay enabled in the same visit, with advice at the choices
to leave it and come back later; a real pick clears the yellow.
Peeked questions collect in «أسئلة غشتها 😂» until solved for real.
Every question has a whiteboard explanation video (Egyptian-colloquial
narration, English math terms; lazy per-question JSON in
`public/explanations/`, durations in `src/data/explanation-manifest.ts`).
Choices follow the source question: where the material presents a
final result, the choice shows the last step together with that final
result; naturally last-step/conceptual/graph questions keep their
natural form.

Developed by Omar Wael Omar.

## Tech

- React 19 + TypeScript, built with Vite
- Tailwind CSS 4
- KaTeX for math rendering, lucide-react for icons
- Inter (variable) via `@fontsource-variable/inter`, Cairo for Arabic
- No backend, no database, no AI, no environment variables, no
  external requests — the question bank is embedded in the bundle,
  and each visitor's progress and handwriting are saved in their own
  browser (localStorage / IndexedDB).

## Run locally

```bash
npm install
npm run dev
```

## Deploy on Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Framework preset: **Vite** (Vercel detects it automatically).
4. Build command: `npm run build` — Output directory: `dist`.
5. No environment variables are needed. Click **Deploy**.

Every later push to the main branch redeploys automatically.

## Missed Questions

- **Missed Questions** is local only: ids of questions a visitor got
  wrong (wrong choice or a Final Boss wrong answer) live in
  localStorage under `math0-question-bank:missed:v1`.
  Progress/handwriting keys are untouched; getting one right removes
  it. Peeked («مستعجل») questions never join this list.

## Link preview image

`scripts/og.png.b64` is the 1200x630 og:image (decoded to
`public/og.png` at build by `scripts/decode-og.mjs`). Keep all
essential content in the center square-safe zone so WhatsApp's
cropped thumbnail keeps it fully visible. WhatsApp caches previews
per URL, so old chats keep the old image; new sends pick up the new
one (a one-time cache-bust query on the shared URL forces a refresh).

## Dashboard counters

The tutorial buttons «تخطي الشرح» (`tutorial-skip`) and «يلا نبدأ»
(`start-solving`) increment Abacus counters in namespace
`omar-math0-j2xsjtwychkq` (fire-and-forget, no personal data), read by the
dashboard on Omar's personal site. Counting started 2026-12-31 from zero.
