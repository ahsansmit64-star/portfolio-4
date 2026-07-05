# MAN.DEV — 2D Single-Page Portfolio

Plain HTML/CSS/JS — no build step, no framework. Open `index.html` directly
in a browser, or serve the folder with any static server, or deploy it
anywhere (see below — configs are included for the major platforms).

```bash
npm install -g serve   # or just: npx serve .
npm start              # http://localhost:3000
```

## What's new in this pass

- **Dark / light mode toggle** — top-right switch in the navbar, persisted
  across visits (`localStorage`), with every color driven by CSS variables
  so the whole site relights instantly instead of just swapping a class.
- **Smoother, more advanced interface**:
  - Preloader + scroll progress bar + back-to-top button
  - Scroll-reveal animations (sections fade/slide in as you reach them)
  - Animated stat counters in the hero (years, projects, tech, satisfaction)
  - A typed/erasing tagline that cycles through your specialties
  - Richer glass effect with an animated gradient edge and hover lift
- **More content**:
  - A "Tools & Technologies" icon grid (HTML5, CSS3, JS, React, Node,
    TypeScript, Python, Git, Figma)
  - A 4-step "How I Work" process section
  - An experience timeline (4 milestones)
  - An embedded Google Map for Quetta in the contact section
  - Richer project cards with icons and tech tags
- **Real images/icons for deployment**: a generated favicon (`.ico` + `.svg`),
  a full PWA icon set (`assets/icons/`), and an Open Graph/Twitter share
  image (`assets/og-image.jpg`) built from your uploaded photo.

## Deploy anywhere

This is a static site, so any static host works. Configs are included for:

| Platform | How |
|---|---|
| **Vercel** | `npx vercel --prod` (uses `vercel.json`) |
| **Netlify** | Drag-and-drop the folder in the Netlify dashboard, or `npx netlify-cli deploy --prod --dir .` (uses `netlify.toml`) |
| **Firebase Hosting** | Edit `.firebaserc` with your project ID, then `npx firebase-tools deploy --only hosting` (uses `firebase.json`) |
| **GitHub Pages** | Push to a repo's `main` branch — `.github/workflows/deploy.yml` deploys automatically via Actions. Enable Pages → "GitHub Actions" as the source in repo settings. |
| **Any static host / cPanel / FTP** | Upload every file as-is; there's nothing to build. |

All configs set long-lived caching for `/assets/*` and basic security headers.
`404.html` is a matching "lost in space" error page for hosts that support one.

## Structure

```
index.html          the page
404.html            styled not-found page (same galaxy background)
styles.css          design tokens (dark + light theme) + all component styles
galaxy.js           the animated spiral-galaxy canvas background (shared by both HTML pages)
script.js           preloader, theme toggle, nav, reveal animations, counters,
                     skills, tech grid, carousel, socials, contact form
manifest.json        PWA metadata
robots.txt / sitemap.xml   basic SEO plumbing — update the domain before deploying
assets/
  profile.jpg        your uploaded photo
  og-image.jpg        generated social-share preview image
  icons/              favicon + app icon set (generated)
```

## The background

Canvas-drawn spiral galaxy, not a video file: ~2,600 points on logarithmic
spiral arms plus a glowing core, rotating slowly. No external hosting or
licensing needed, loads instantly, and reacts to your cursor — a `<video>`
background can't do that without extra plumbing. In light mode it fades to
~28% opacity so it doesn't fight with the paler UI.

## The cursor

The system cursor is untouched. A soft glow trails it and is what pushes
nearby galaxy particles outward — the reaction people notice, without
replacing the actual cursor.

## Wire up the contact form (optional)

1. Create a Supabase project and a `messages` table:
   ```sql
   create table messages (
     id uuid primary key default gen_random_uuid(),
     name text,
     contact text,
     message text,
     created_at timestamptz default now()
   );
   ```
2. Open `script.js` and fill in near the bottom:
   ```js
   const SUPABASE_URL = "https://your-project.supabase.co";
   const SUPABASE_ANON_KEY = "your-anon-key";
   ```

Without those, the form tells the visitor it isn't wired up yet instead of
failing silently.

## Before you go live — placeholders to replace

- **Fiverr / LinkedIn URLs** (`index.html`, `#intro`) and the **six social
  links** (`#team`) point to the generic homepages — swap in your real
  profile URLs.
- **Hero stats** (`20+ Projects`, `99% Satisfaction`, etc.) are reasonable
  placeholders — replace with your real numbers.
- **`robots.txt`** and **`sitemap.xml`** reference `your-domain.example` —
  update once you have a real domain.
- **`.firebaserc`** needs your actual Firebase project ID if you use that host.
- Swap `assets/profile.jpg` for a higher-res headshot any time — the OG
  image (`assets/og-image.jpg`) was generated from the same photo, so
  regenerate it if you change the photo (or just replace it with your own).

## Colors

CSS variables at the top of `styles.css`: `--cyan`, `--violet`, `--bg-slate`,
etc., with a full override block under `[data-theme="light"]`.
