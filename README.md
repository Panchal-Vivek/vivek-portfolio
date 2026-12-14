# Vivek Panchal — Cyberpunk Portfolio

A responsive React + Vite portfolio with a dark cyberpunk interface, neon lime/cyan accents, and modular sections.

## Run locally

1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. In the terminal, run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (usually http://localhost:5173).

## Personalize before publishing

Edit `src/data/portfolio.js`:
- Replace `YOUR_EMAIL@example.com` with your email address.
- Replace `+91XXXXXXXXXX` with your phone number.
- Update LinkedIn URL.
- Add your resume PDF to `public/` using the filename `Vivek-Panchal-Resume.pdf`, or change the `resume` property.
- Replace `public/profile-placeholder.svg` with your own profile image (keep the same filename or update the image path in `Hero.jsx`).
- Replace `#` project links with the correct repository/demo URLs.

The content is organized in `src/data/portfolio.js` so common portfolio details can be updated without editing the components.

## Production build

```bash
npm run build
npm run preview
```
