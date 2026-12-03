# Thomas Matsuka Olubuyi Portfolio
React + TypeScript + Vite. Content lives in `src/data/content.ts`.

## Local development
1. Install Node.js 20+  2. Extract the ZIP  3. `cd thomas-matsuka-portfolio`  4. `npm install`  5. `npm run dev`  6. Open the URL Vite prints.

## Production build
`npm run build` creates `dist/`.

## Netlify
- Drop: run the build, then drag the `dist` folder to https://app.netlify.com/drop
- Git: push to GitHub, import in Netlify, build command `npm run build`, publish directory `dist`.
- To update: edit `src/data/content.ts`, rebuild, redeploy. Replace the CV at `public/assets/Thomas-Matsuka-Olubuyi-CV.pdf`.
