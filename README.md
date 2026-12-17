# FitNest Gym (concept by MANI10X)
Fictional gym, portfolio demo only.

## Run
    npm install
    npm run dev
    npm run build && npm run preview

## Structure
`src/components` shared UI (`Layout.jsx`: header, footer, notice, scroll handling; `ui.jsx`: cards, buttons, FAQ, etc.), `src/pages` screens, `src/data` content and image map.

## Images
Put `.webp` files with the names in IMAGES_NEEDED.md into `src/assets/`, then restart the dev server. Empty slots show placeholders.

## Contact form
Create a form at formspree.io, copy `.env.example` to `.env.local`, set `VITE_CONTACT_FORM_ENDPOINT=https://formspree.io/f/your-id`, restart.

## Deploy on Vercel
Push to GitHub, import the repo (Vite preset, output `dist`), add the same environment variable, deploy. `vercel.json` handles deep links.
