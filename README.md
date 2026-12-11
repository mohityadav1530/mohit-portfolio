
# Mohit Yadav – Portfolio

React + Vite + Lucide icons, plain CSS. No other dependencies.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview
```

## Edit content

| What | File |
| --- | --- |
| Name, bio, skills, experience, LinkedIn, email | `src/data/profile.js` |
| Projects (add/edit/remove) | `src/data/projects.js` |
| Colours, spacing | `src/styles.css` (`:root` variables) |

New projects appear in the gallery automatically; a new `platform` value adds its own filter.

## Resume

Put your PDF at `public/resume/Mohit-Yadav-Resume.pdf`. The Download Resume buttons activate once it exists.

## Project screenshots

By default each card requests a live preview of the real URL from the WordPress mShots service. For best quality
and speed, save your own screenshots in `public/screenshots/` and set `image: '/screenshots/name.jpg'` in
`src/data/projects.js`. If neither loads, a labelled placeholder is shown.

## Contact form

The form is not connected to any backend until you configure one, and it says so if submitted.
1. Create a free form at formspree.io (or any service that accepts a POST with form data).
2. Copy `.env.example` to `.env` and set `VITE_FORM_ENDPOINT=<your endpoint>`.
3. On Vercel/Netlify, add the same variable under Environment Variables.

## Deploy

- **Vercel:** import the repo; settings are picked up from `vercel.json`.
- **Netlify:** import the repo; settings are in `netlify.toml`.

