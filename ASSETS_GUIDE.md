# Where things go

Everything you'll want to change lives in two places: pictures in `public/`, words in `src/data/`.
No build step is needed to add a photo — drop the file in, and it shows up.

---

## 1. The camera on the start page

**Folder:** `public/images/camera/`

| File | What it is |
|---|---|
| `camera.svg` | The camera body. **This is the one to replace with your own drawing.** |
| `strap.svg` | The wrist strap, drawn on a separate layer so you can keep or drop it. |

The camera art is only a picture. The screen text, the menu and the buttons are real HTML laid on
top of it, so swapping the drawing changes nothing else.

**To use your own drawing or a photo of your camera:**

1. Save it into `public/images/camera/` (SVG is best; a PNG or JPEG with the camera shot straight-on
   also works).
2. Open `src/data/camera.ts` and set `image`, `width` and `height` to your file and its pixel size.
3. Measure, in that same pixel grid, where the screen opening sits and put it in `screen`
   (`x`, `y` from the top-left corner, then `w` and `h`).
4. Do the same for each button you want to work: centre `x`, centre `y` and radius `r`. Delete any
   your drawing doesn't have; nothing breaks if a button is missing.

Run `npm run dev` while you do this — each control highlights as you hover it and names itself in
the line under the camera, so you can see whether your numbers line up.

**What each control does** (all of it is in `src/data/camera.ts` and `src/components/Camera.astro`):

| Control | |
|---|---|
| Shutter (top) | Enters the archive. In photo mode it flashes the screen first. |
| ▶ / movie / camera icons | The three modes: review, movie (plays the photos by itself), photo. |
| Mode switch | Its knob slides to whichever mode is on. |
| ▶ round button | Plays or pauses the slideshow. |
| − / + rocker | Zooms the photo on screen. At either end it says MIN or MAX. |
| Pad: up / down | Moves through the menu. |
| Pad: left / right | Previous and next photo. Taking the wheel pauses the slideshow. |
| OK | Opens the selected menu item. |
| MENU | Jumps into the menu. |
| Delete | Says PROTECTED. Nothing is deletable. |
| Viewfinder | Dims the screen as though you had your eye to it: just the photo, for a few seconds. |
| Speaker holes | Sound on or off. **Off until pressed**, then remembered on that browser. |
| Green lamp | Blinks as the photo changes. |
| Amber lamp | Stays on while the slideshow runs. |
| Strap | Sways when you touch it. |

**Sound** is two clicks made in the browser — no audio files — in `src/data/camera.ts` under
`sound`: a two-part shutter and a quiet tick as the frame changes. It never plays until someone
presses the speaker, so the page is silent on arrival. `volume` there changes how loud, and
`defaultOn: true` would start it on, which I'd leave alone on a page recruiters open.

A control your own drawing doesn't have can simply be deleted from the `buttons` list; the rest keep
working. If you add one, give it an `action` that already exists in the list above.

**The photo behind the screen text:** the list at the bottom of `src/data/camera.ts`. Any photo in
`public/images/photography/` works; the left and right buttons flip between them.

---

## 2. The Roll (your photography)

**Folders:**

```
public/images/photography/travel/
public/images/photography/friends/
public/images/photography/campus/
public/images/photography/everyday/
public/images/photography/other/
```

Drop a photo into one of these and it appears in that collection. The folder it's in *is* the
collection — nothing else to set.

To give it a title, a date or a place, add a line to `src/data/photography.ts`:

```ts
{
  file: 'photography/travel/kyoto-station.jpg',
  title: 'Kyoto Station',
  caption: 'Waiting for the last train',
  location: 'Kyoto, Japan',
  date: '2027-03-14',          // YYYY-MM-DD; shown the way the camera stamps it
  alt: 'The glass roof of Kyoto Station at night',
}
```

The Roll is laid out as a pin board: photos keep their own proportions and drop into whichever
column has room, so portrait and landscape shots mix without being cropped. The title and place
appear over the photo on hover, and stay visible on a phone. Nothing to configure — just add photos.

- **`alt` matters.** It's what someone using a screen reader hears. Describe what's in the frame.
- Photos appear in the order they're listed; ones with no line come last.
- To hide one without deleting the file, add `hidden: true`.
- To add a whole new collection, make the folder and add it to `collections` in the same file.

---

## 3. From the Oven (baking)

**Folder:** `public/images/baking/`

Each bake is pinned up as a **polaroid**, tilted slightly, with its name on the chin.

Give two or more bakes the same `strip: 'name'` and they're grouped into one **photobooth strip**
instead, in the order you list them, with that name printed along the bottom:

```ts
{ file: 'baking/first-try.jpg',  title: 'First try',  strip: 'Croissants, three attempts', alt: '…' },
{ file: 'baking/second-try.jpg', title: 'Second try', strip: 'Croissants, three attempts', alt: '…' },
{ file: 'baking/third-try.jpg',  title: 'Third try',  strip: 'Croissants, three attempts', alt: '…' },
```

Strips work best with three or four photos of the same thing — a batch, or the same bake over time.
Two is fine; more than about five makes a very long strip. Remove the `strip` line and that bake
goes back to being its own polaroid.

Both polaroids and strip frames are cropped square, so put the subject near the middle of the frame.

Same idea otherwise, in `src/data/baking.ts`. A bake can also carry a recipe link:

```ts
{
  file: 'baking/miso-cookies.jpg',
  title: 'Miso chocolate chip cookies',
  date: '2027-02-02',
  caption: 'Salt where you don’t expect it',
  link: { label: 'The recipe', href: 'https://…' },
  alt: 'Cookies cooling on a wire rack',
}
```

---

## 4. Project screenshots and diagrams

**Folder:** `public/images/projects/`

Point to them from `src/data/projects.ts`:

```ts
cover: { src: 'images/projects/kairo-home.webp', alt: 'The Kairo home screen listing suggested call times' },
figures: [
  { src: 'images/projects/kairo-widget.webp', alt: '…', caption: 'The home screen widget.' },
],
```

`cover` is the card image and the social preview; `figures` are the larger screens further down the
page. Leave `cover` out and a neutral "no image yet" frame shows instead — nothing breaks.

Screenshots: take them at roughly 1400–1600px wide, then run `npm run photos` to shrink anything
oversized.

---

## 5. Research figures

**Folder:** `public/images/research/`, referenced from `src/data/research.ts` exactly as above.

The Wisconsin maps in there are figures from your own paper. Anything taken from a published paper
is fine to show when the paper is yours; don't add figures from other people's work.

---

## 6. Your resume, portrait and favicon

| What | Where | Note |
|---|---|---|
| Resume | `public/assets/resume.pdf` | Replace the file, keep the name, and every link updates. |
| Portrait | `public/images/about/michelle.jpg` | Used on About and in recruiter mode. |
| Social preview | `public/images/social-card.png` | 1200×630. Shown when the site is linked on LinkedIn or iMessage. |
| Tab icon | `public/favicon.svg`, `public/apple-touch-icon.png` | |

---

## 7. Moodboards — these never go on the website

| Folder | |
|---|---|
| `inspiration/` | Your earlier reference images. |
| `design-references/` | The Pinterest screenshots and references for this redesign. |

Both are listed in `.gitignore`, so they stay on your computer and are **not** committed or
published. That's deliberate: this repository is public, and Pinterest images are other people's
work. They're here to look at while designing, not to put on the site.

Everything shown on the live site is yours or was made for it: your photographs, your paper's
figures, screenshots of your own projects, and original SVG artwork.

---

## 8. Marking something to finish later

In `src/data/projects.ts` and `src/data/research.ts` you'll see:

```ts
contributions: todo('Which parts of this were yours?'),
```

A `todo(...)` shows as a dashed blue note while you run `npm run dev`, and is **left off the
published site entirely** — so nothing half-written ever goes live. Replace it with real text when
you're ready. `npm run todo` lists every one still outstanding.

---

## 9. Image sizes, briefly

- Photographs: about 2000px on the long side is plenty. `npm run photos` resizes anything larger in
  place and fixes sideways phone photos.
- Screenshots and diagrams: `.webp` or `.svg`.
- Keep files under roughly 300KB so pages stay fast on a phone.
