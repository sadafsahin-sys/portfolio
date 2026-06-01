# Portfolio

Personal portfolio website for **Md. Sahin Alam** — AI Automation Specialist & Python Developer.

Built with [Next.js](https://nextjs.org) (App Router), TypeScript, and Tailwind CSS.

## Editing your content

All text, links, skills, and projects live in a single file:

```
lib/content.ts
```

Edit that file to change:

- **Name / title / tagline** — `name`, `title`, `tagline`
- **Profile picture** — `profilePicture`: drop an image in `/public` (e.g. `/public/profile.jpg`) and set `"/profile.jpg"`, or paste an external image URL. Leave `""` to show your initials.
- **About / skills / services / projects / contact** — the matching fields.

## Develop locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo.
3. Vercel auto-detects Next.js — just click **Deploy**. No configuration needed.
