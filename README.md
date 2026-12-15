# The Luminary

A multi-page website for a **jewellery rendering studio** — React 19, Vite 7 and
React Router. Royal midnight-and-gold theme, 42 stills, 20 video clips, a detailed
services page, a plain-language rendering guide with interactive node graphs, and a
portfolio page for the artist, Hevin Bhagat.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
npm run preview  # preview the production build
```

## Pages

| Route | Page | What is on it |
| --- | --- | --- |
| `/` | Home | Hero, overview cards linking to every page, selected stills, motion preview, services summary, guide and artist teasers |
| `/renderings` | Renderings | 42 stills in a filterable masonry gallery with a full-screen lightbox |
| `/motion` | Motion | Feature film, turntables, stone studies, process films, ambient loops |
| `/services` | Services | Six services in detail, the five-stage process, what to send, engagement types, FAQ |
| `/rendering-guide` | Rendering Guide | What jewellery rendering is, the nine-stage pipeline, node graphs (gold, diamond, lighting, compositing), gem and metal values, render settings, glossary |
| `/hevin-bhagat` | Portfolio | Portrait, about, services offered, selected work, experience, education, certifications, skills |
| `/contact` | Contact | Contact card and an enquiry form that opens the visitor's email app |

## Things to replace with real details

These are placeholders. Edit them before the site goes live.

| What | Where |
| --- | --- |
| Experience, education and certification entries tagged **Sample** | `src/data/portfolio.js` (remove `sample: true` once an entry is real) |
| Portrait photo | Save as `public/assets/portfolio/hevin-bhagat.jpg`, then set `portrait` in `src/data/portfolio.js` |
| Email address, location, working hours, social links | `src/data/profile.js` |
| Headline numbers (120+ pieces, 4K, 48h) | `src/data/profile.js` |
| Service turnaround times and inclusions | `src/data/services.js` |
| Stills and clips (stock stand-ins, see credits) | `public/assets/` + `src/data/renderings.js`, `src/data/motion.js` |

The enquiry form has no backend: it builds an email in the visitor's own mail app.
To receive enquiries directly, connect it to a form service or your own endpoint in
`src/pages/Contact.jsx`.

## Structure

```
public/assets/
  hero/        home hero still
  renderings/  gallery stills
  motion/      video clips (.mp4)
  portfolio/   portrait photo goes here
src/
  pages/       one file per route
  components/  Navigation, Footer, Hero, PageHero, Gallery, Lightbox, NodeGraph,
               Reveal, VideoLoop, CtaBand, AmbientBand, IntroSequence, Portrait
  data/        all content — renderings, motion, services, guide, portfolio, profile
  styles/      variables.css (colour and type tokens), globals.css, pages.css
```

To add work, drop the file into `public/assets/…` and add one line to the matching
file in `src/data/`.

## Notes

- **Responsive:** layouts adapt at 1100, 900, 760, 640 and 420 px; the navigation
  becomes a full-screen menu at 1080 px and below.
- **Scroll reveals** are short (about 0.4 s) and start just before a section enters
  the screen. They, the intro and the video loops honour `prefers-reduced-motion`.
- **Videos** only play while on screen and rest on a chosen frame (`#t=` in
  `src/data/motion.js`).
- **Hosting:** this is a single-page app with client-side routes, so the host must
  serve `index.html` for unknown paths (Netlify, Vercel and similar do this with one
  rewrite rule).
- Type: Cinzel (labels), Cormorant Garamond (display), Inter (body) from Google Fonts.
- Node names in the guide follow Blender's Cycles renderer; gem values are standard
  published optical figures.

## Media credits

All imagery and video are royalty-free stock used to dress the demo. They are
photographs and footage, not the studio's own renders — replace them before launch.

- **Stills:** [Pexels](https://www.pexels.com) (Pexels License — no attribution required)
- **Video:** [Mixkit](https://mixkit.co) (Mixkit Free License — no attribution required)
