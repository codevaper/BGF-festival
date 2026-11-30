# Project memory

## Product intent & audience

- Gita Festival web project — a static-content React app for a Bhagavad Gita festival/celebration event.
- Audience: festival attendees and interested public; content is culturally/devotionally themed.

## Brand personality & voice

- Cultural and celebratory tone tied to Bhagavad Gita tradition; existing copy must be preserved verbatim.

## Visual design & UX direction

- Content organized via data files (e.g., `src/data/page1Data.ts`); imagery stored in `src/assets/*` and `public/images/*`.
- Styling via `src/index.css`; layout and components in `src/App.tsx`.
- **Strict constraint:** no visual/UI changes — existing design, styles, images, and copy are frozen and must remain exactly as uploaded.

## Decisions, constraints & rationale

- **Stack:** Vite + React + TypeScript; dev server runs on port 5173.
- **Deployment:** Netlify (`netlify.toml` present); publish directory is `dist`.
- **Verification approach:** Use `npm run build` to confirm TypeScript type-check and Vite bundling; dev server (long-running) cannot be started in this environment, so production build is the primary validation.
- **Do-not-modify list:** `index.html`, `src/App.tsx`, `src/index.css`, `src/data/page1Data.ts`, `src/assets/*`, `public/images/*`, `netlify.toml`, `vite.config.ts`.
- Build verified clean with zero errors after upload.

## Open questions & assumptions

- Project appears single-page or data-driven multi-section; unclear if more pages/page-data files are planned beyond `page1Data.ts`.
- Assumed Netlify is the sole deployment target; no other platform configs detected.