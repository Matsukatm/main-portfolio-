# Thomas Matsuka Olubuyi | Portfolio

A single-page personal portfolio for **Thomas Matsuka Olubuyi**, Software Developer | IT Support & Systems Specialist | Customer Support, based in Nairobi, Kenya.

Live site: https://matsuka-portfolio.netlify.app

## Tech stack

- [React 18](https://react.dev/) with TypeScript
- [Vite 5](https://vitejs.dev/) for dev server and production build
- [Lucide React](https://lucide.dev/) for icons
- Plain CSS with design tokens (CSS variables), no UI framework
- Deployed on [Netlify](https://www.netlify.com/)

## Features

- Sections: Hero, About and core competencies, Experience timeline, Selected projects, Technical skills, Education and certifications, Contact
- Sticky navigation with active-section highlighting
- Mobile menu with `aria-expanded` state and Escape-to-close
- Download CV button (serves the PDF in `public/assets`)
- Automatic light and dark theme based on the device setting
- Skip-to-content link, visible focus styles, semantic landmarks
- Respects `prefers-reduced-motion`
- SEO basics: page title, meta description, Open Graph tags, JSON-LD Person data, `robots.txt`, favicon
- No backend, database or API keys required

## Project structure

```
thomas-matsuka-portfolio/
├── public/
│   ├── assets/
│   │   └── Thomas-Matsuka-Olubuyi-CV.pdf   # CV download
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── data/
│   │   └── content.ts      # All portfolio content and TypeScript types
│   ├── styles/
│   │   └── global.css      # Design tokens and all styling
│   ├── App.tsx             # Page layout and sections
│   └── main.tsx            # React entry point
├── index.html              # Meta tags, SEO and structured data
├── netlify.toml            # Netlify build settings
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## Getting started

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open the local URL that Vite prints (usually `http://localhost:5173`).
On Termux, use `npm run dev -- --host`.

## Scripts

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Starts the Vite dev server                    |
| `npm run build`   | Type-checks with `tsc`, then builds to `dist` |
| `npm run preview` | Serves the production build locally           |

## Updating the content

Almost everything shown on the site lives in `src/data/content.ts`:

- `summary` and `competencies`: the About section
- `roles`: work experience
- `projects`: project names, stacks, descriptions and GitHub links
- `skills`: grouped technical skills
- `education` and `certs`: education and certifications

To change the CV, replace `public/assets/Thomas-Matsuka-Olubuyi-CV.pdf` and keep the same filename.

To change colours or fonts, edit the CSS variables at the top of `src/styles/global.css`.

## Deployment (Netlify)

**From GitHub (recommended)**

1. Push this repository to GitHub.
2. In Netlify choose **Add new site → Import an existing project** and select the repo.
3. Use these settings (already set in `netlify.toml`):
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy. Every push to `main` triggers a new build.

**Manual**

```bash
npm run build
```

Then drag the generated `dist` folder to https://app.netlify.com/drop.

## Accessibility

- Semantic HTML landmarks (`header`, `nav`, `main`, `section`, `footer`)
- Keyboard-navigable with visible focus outlines
- Icon-only buttons have accessible names
- Motion is disabled for users who prefer reduced motion

## Contact

- Email: tommiespice@gmail.com
- GitHub: https://github.com/Matsukatm
- Location: Nairobi, Kenya

## License

All rights reserved. Content, including the CV and project descriptions, belongs to Thomas Matsuka Olubuyi.
