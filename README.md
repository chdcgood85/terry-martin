# Terry Martin — Portfolio

Senior software engineer portfolio site (Next.js).

## Scripts

```bash
npm install
npm run dev      # local development
npm run build    # production build
npm start        # serve the production build
```

## Content

Resume-driven copy lives in `content/` (`profile.ts`, `experience.ts`, `projects.ts`). Project images are in `public/projects/`. Live resume: [flowcv.com/resume/3aj7trsh3m89](https://flowcv.com/resume/3aj7trsh3m89).

## Deploy

Deploy on [Vercel](https://vercel.com). Point the production domain in `app/layout.tsx` (`metadataBase`) and in `app/sitemap.ts` / `app/robots.ts` as needed.
