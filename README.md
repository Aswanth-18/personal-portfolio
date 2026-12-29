# Aswanth — Personal Portfolio

Personal developer portfolio for **Aswanthamudan S** (`Aspiring Software Engineer`).

> *Think. Build. Evolve.*  
> Turning curiosity into code and ideas into meaningful digital experiences.

## Current Status: Phase 5 — Final Content Integration & Professional Readiness

All sections, interactive animations, themes (light default with dark toggle and persistence), assets, SEO metadata, and custom SVG favicon are complete and verified via ESLint and production build.

## Tech Stack

- **Core:** React.js (JavaScript), Vite, Tailwind CSS v4
- **Motion & Effects:** Motion for React, CSS animations, custom properties, backdrop filters, inline SVG noise
- **Icons & Typography:** Lucide React, Devicon (stylesheet), Space Grotesk & Inter (Google Fonts)
- **Linting:** ESLint 9 flat config

## Scripts

```bash
npm run dev      # Start Vite development server
npm run lint     # Run ESLint across the project
npm run build    # Build production bundle to dist/
npm run preview  # Preview the production build locally
```

## Adding Actual Projects Later

1. Place each project screenshot inside `public/images/projects/`.
2. Open `src/data/projects.js` and update the corresponding entry (`title`, `shortDescription`, `description`, `category`, `technologies`, `thumbnail`, `features`, `githubUrl`, `liveUrl`, `status`, `featured`).
3. Empty or `null` optional fields are safely omitted from the UI.
