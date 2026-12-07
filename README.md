# Sonam Yadav — Developer Portfolio

A lightweight, single-page developer portfolio built with **React 19 + Vite**, plain CSS Modules, and Lucide icons. No UI frameworks, no router.

## Getting started

Requires **Node.js 20.19+** (or 22.12+).

```bash
npm install      # install dependencies
npm run dev      # start the dev server at http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve the production build locally
```

## Updating content

All text lives in **`src/data/portfolio.js`**: profile, about, skills, experience, projects, education. Components read from it, so you rarely need to touch JSX.

- **GitHub:** set `profile.github` to your profile URL. GitHub icons and links then appear in the hero, contact section, and footer automatically.
- **Project links:** fill in `github` and/or `live` on any project to show "Code" / "Live demo" links on its card.
- **Resume:** replace `public/Sonam_Yadav_Resume.pdf` (keep the filename, or update `profile.resume`). Visitors can view it in the browser (new tab) or download it from the hero, contact section, and nav.
- **Profile photo:** replace `public/profile.webp` (600×750) and `public/profile-sm.webp` (480×600), both 4:5 WebP. Paths are set in `profile.photo` / `profile.photoSmall`.

## Project structure

```
├── index.html                 # HTML shell, SEO meta tags
├── public/
│   ├── favicon.svg
│   ├── profile.webp           # profile photo (+ profile-sm.webp for mobile)
│   └── Sonam_Yadav_Resume.pdf # downloadable resume
└── src/
    ├── main.jsx               # React entry
    ├── App.jsx                # page composition
    ├── data/portfolio.js      # ← all site content
    ├── hooks/useReveal.js     # fade-in on scroll (IntersectionObserver)
    ├── styles/global.css      # design tokens, reset, buttons, tags
    └── components/            # one component + CSS module per section
        ├── Navbar, Hero, About, Skills, Experience,
        ├── Projects, Education, Contact, Footer
        └── Section, SocialLinks, ResumeActions, LinkedInIcon, GitHubIcon
```

Colours, fonts, spacing, and radii are CSS variables at the top of `src/styles/global.css`.

## Deployment

**Vercel:** import the repo. The Vite preset is detected automatically (build: `npm run build`, output: `dist`).

**Netlify:** import the repo with build command `npm run build` and publish directory `dist`. Or drag and drop the `dist/` folder into Netlify.

## Notes

- Respects `prefers-reduced-motion`: animations and smooth scrolling are disabled for users who request it.
- Keyboard accessible, with a skip link, visible focus states, and labelled icon buttons.
