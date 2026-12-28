# michellezuo.github.io

My personal site: a digital archive built around a camera. The start page is the back of a compact
digital camera whose screen is the website; everything behind it is a quieter editorial archive of
projects, research, photographs and baking.

Built with [Astro](https://astro.build) — static HTML, no client framework — and deployed to GitHub
Pages.

## Run it

```powershell
npm install
npm run dev        # http://localhost:4321
```

| Command | |
|---|---|
| `npm run dev` | Local site, with live reload. Shows drafts and unfinished notes. |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the built site exactly as it will be published |
| `npm run check` | TypeScript and Astro checks |
| `npm run test:links` | Walk the built site for broken links, missing alt text and missing metadata |
| `npm run photos` | Shrink oversized photos in `public/images/` in place |
| `npm run todo` | List everything still marked to fill in |

## Where things are

```
public/
  images/
    camera/        the camera drawing + strap   ← replace with your own art
    photography/   The Roll, one folder per collection
    baking/        From the Oven
    projects/      project screenshots and diagrams
    research/      research figures
    about/         portrait
  assets/resume.pdf
src/
  data/            ← all the words and the content live here
    site.ts        name, contact, nav, education, experience, skills
    camera.ts      where the screen and buttons sit on the camera art
    projects.ts    one entry per project
    research.ts    one entry per research project
    photography.ts photo captions, dates and places
    baking.ts      bakes
    types.ts       the shape of all of the above, plus todo()
  components/      Nav, Card, Gallery, Filters, Figure, Camera…
  layouts/         Base (head + metadata), Archive (nav + footer)
  pages/           one file per route
  styles/          tokens.css (colour, type, spacing) + base.css
scripts/           photo optimizer, link checker, todo lister
```

Content is kept apart from the components on purpose: adding a project or a photo means editing a
data file, never a component. See **[ASSETS_GUIDE.md](ASSETS_GUIDE.md)** for exactly where each kind
of file goes.

## Pages

| Route | |
|---|---|
| `/` | The camera. Menu, screen and buttons all work. |
| `/archive/` | The archive home |
| `/projects/`, `/projects/<slug>/` | Grid with search and filters; a full page per project |
| `/research/`, `/research/<slug>/` | Same, for research |
| `/the-roll/` | Photography, by collection, with a lightbox |
| `/from-the-oven/` | Baking |
| `/about/` | About |
| `/recruiter/` | The short version: education, projects, research, skills, resume, contact |

## Deploying

`.github/workflows/deploy.yml` builds and publishes on every push to `v2`. In the repository's
**Settings → Pages**, set **Source** to **GitHub Actions** (once).

After merging the redesign into `main`, change `branches: [v2]` in that workflow to `branches:
[main]`.

The site is published at the domain root, so `base` in `astro.config.mjs` is `/`. Internal links go
through `url()` in `src/lib/url.ts`, so changing `base` moves the whole site without touching a page.

## Notes

- `inspiration/` and `design-references/` are moodboards and are git-ignored. Nothing in them is
  published — everything on the live site is my own work or was made for it.
- Pages carry a title, description, canonical URL, favicon and a social preview image.
- Keyboard-operable throughout: the camera menu, the filters, the galleries and the lightbox.
  Reduced motion is respected.
