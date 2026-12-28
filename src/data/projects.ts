import type { Project } from './types.ts';
import { todo } from './types.ts';

/**
 * PROJECTS. Each one becomes /projects/<slug>/. Anything you'd rather fill in
 * later can be todo('…'): it shows as a dashed note in `npm run dev` and is
 * left off the published site.
 */
export const projects: Project[] = [
  {
    slug: 'kairo',
    title: 'Kairo',
    subtitle: 'An iPhone app that finds a good time to call home',
    description:
      'A hackathon iPhone app and widget that suggests when to call family across time zones, ranking 30-minute slots from call and reply history alone.',
    category: 'Mobile',
    year: 2026,
    date: 'Nov 2026',
    featured: true,
    team: todo('Was Kairo solo or on a team? If it was a team, say who did what.'),
    tech: ['Swift', 'SwiftUI', 'WidgetKit', 'Supabase', 'TypeScript', 'React'],
    cover: { src: 'images/projects/kairo-slots.svg', alt: 'Two rows of thirty-minute blocks, one for Durham and one for Beijing, with the hours both people are awake marked in olive' },
    overview:
      'Calling family in another time zone usually means doing arithmetic in your head and guessing wrong. Kairo watches when calls actually connect and when replies actually come, and turns that into a short list of good times to try today, on the phone and on a home screen widget.',
    motivation:
      'The hard part of a long-distance call is not dialing, it is picking the moment. A shared calendar does not help when nobody keeps one, and a world clock tells you the hour but not whether anyone will pick up.',
    contributions: todo('What did you build yourself at the hackathon: the app, the widget, the ranking, the backend? Name the parts that were yours.'),
    approach: [
      'Slots are 30 minutes wide. Each one is scored from call and reply metadata only: when a call was made, how long it lasted, how fast a reply came. Older evidence counts for less, through time decay, so the ranking follows a changing routine instead of being stuck on last year’s.',
      'The app is SwiftUI, with a WidgetKit widget for the home screen and Supabase behind it. No message content is used, only the timing.',
    ],
    challenges:
      'The edge cases are what make scheduling hard rather than the ranking: daylight saving shifting one side and not the other, quiet hours that run across midnight, and two bookings landing on the same slot at once. The test suite covers all three.',
    results: '48 tests pass over that scheduling logic, covering DST changes, midnight quiet hours and concurrent bookings.',
    repo: todo('Is the Kairo repository public? If so, paste its URL here; if not, delete this line.'),
    links: [],
  },
  {
    slug: 'purchase-predictor',
    title: 'Online Shoppers Purchase Prediction',
    subtitle: 'Which browsing sessions end in a purchase',
    description:
      'A Random Forest over 12,205 shopping sessions that reaches 0.92 ROC-AUC and 90.5% accuracy, with a 64-feature pipeline fit on training data only.',
    category: 'Data & ML',
    year: 2026,
    date: 'Oct 2026',
    featured: true,
    team: 'Duke · 4-person team',
    tech: ['Python', 'scikit-learn', 'pandas', 'Random Forest'],
    cover: { src: 'images/projects/purchase-accuracy.svg', alt: 'Two bars: an 84 percent majority-class baseline and the model at 90.5 percent' },
    overview:
      'Most people who open an online store buy nothing, so a model that predicts "no purchase" every single time is already right about 84% of the time. The question is whether session behaviour can beat that, and by how much.',
    motivation:
      'For a small shop, knowing which visitors are likely to buy decides where attention and marketing go. It is only worth anything if the model does better than the majority-class guess.',
    contributions: todo('Which parts of this were yours: the feature pipeline, the model, the evaluation, the write-up? The rest was your three teammates.'),
    approach:
      'A 64-feature pipeline over 12,205 sessions, feeding a Random Forest. Every fitted step — encoders, scalers, imputation — is fit on the training split only, so nothing from the test set leaks backwards into training and inflates the score.',
    challenges:
      'Leakage and imbalance are the two traps. Fitting the pipeline inside the split handles the first. For the second, accuracy alone is not evidence, so the model is judged on ROC-AUC and confusion matrices, where a majority-class guesser has nowhere to hide.',
    results: '0.92 ROC-AUC and 90.5% accuracy: 6.5 points above the 84% majority-class baseline. Evaluated with ROC curves and confusion matrices.',
    repo: todo('Is the code for this on GitHub? Paste the URL, or delete this line.'),
  },
  {
    slug: 'findaqure',
    title: 'Find|A|Qure',
    subtitle: 'Grover’s search over antibody docking sites',
    description:
      'A HackTJ full-stack app that takes two FASTA sequences and ranks where an antibody is most likely to dock, using Grover’s algorithm over the candidate sites.',
    category: 'Quantum',
    year: 2026,
    date: 'Mar 2026',
    featured: true,
    team: 'HackTJ 2026 · with Holly Huang',
    tech: ['Python', 'Flask', 'FastAPI', 'NumPy', 'Grover’s algorithm', 'RCSB PDB API'],
    cover: { src: 'images/projects/findaqure-input.webp', alt: 'The Find|A|Qure input form, with fields for an antigen sequence and a list of antibody candidates' },
    figures: [
      { src: 'images/projects/findaqure-input.webp', alt: 'The input form, with an antigen name, an epitope sequence and a list of antibody candidates', caption: 'You paste an antigen epitope and the antibody candidates to search over.' },
      { src: 'images/projects/findaqure-grover.webp', alt: 'The explainer page comparing 56 classical oracle calls with about 8 under the double search', caption: 'The explainer page: why √N search beats checking all N.' },
    ],
    overview:
      'Finding where an antibody binds to an antigen means searching a large space of candidates with no structure to exploit, which is exactly the shape of problem Grover’s algorithm addresses. Find|A|Qure wraps that search in something you can actually use: paste in sequences, get back a ranked list of docking sites.',
    motivation:
      'Antibody discovery is slow, expensive trial and error in a lab. Narrowing down where a candidate is likely to bind before any bench work means fewer experiments.',
    contributions: [
      'I wrote the quantum search core: the oracle that marks good candidates by phase flip, the diffusion step, and the iteration loop, in NumPy; the search is nested, over antibodies on the outside and docking sites within each one.',
      'I built the Flask front end and its three pages — the input form, the ranked results, and the explainer page that works through the algorithm, including the end-to-end test on the influenza H1N1 HA epitope.',
      'Holly Huang wrote the piece that turns a FASTA sequence into a real structure: the RCSB PDB fetcher and the PDB parsing utilities.',
    ],
    approach:
      'Each docking site is scored on charge complementarity, hydrophobic match and sequence similarity. Grover’s search then amplifies the sites above the 75th percentile: the oracle flips their phase, the diffusion operator reflects every amplitude about the mean, and a few iterations later the good sites hold most of the probability. Candidates are matched to 3D structures in the Protein Data Bank.',
    challenges:
      'The oracle is the whole problem. Grover’s algorithm finds whatever you mark, so a scoring function that marks the wrong sites simply finds them faster; the physics had to go into the score. The iteration count matters too — run too many and the amplitude rotates back past the answer.',
    results: 'The app runs end to end on a real HIV-1 antigen/antibody pair from the Protein Data Bank, and on an influenza H1N1 hemagglutinin epitope. Built at HackTJ 2026.',
    repo: 'https://github.com/michellezuo/FindAQure',
  },
  {
    slug: 'adyn-funnel',
    title: 'Data & Dashboarding for ADYN',
    subtitle: 'An eight-stage funnel, and a dashboard its staff can drive',
    description:
      'Customer funnel analysis for ADYN (YC25) at Duke Impact Investment Group, plus the backend of a self-serve staff dashboard.',
    category: 'Data & ML',
    year: 2026,
    date: 'Sep 2026 – Present',
    team: 'Duke Impact Investment Group · 5-person team',
    tech: ['Python', 'pandas', 'SQL', 'Postgres', 'Dashboards'],
    cover: { src: 'images/projects/adyn-funnel.svg', alt: 'A schematic eight-stage funnel, each stage narrower than the one above it' },
    overview:
      'ADYN (YC 2025) personalizes birth control using hormone and genetic testing. My team turned their data into answers their own staff can look up, instead of questions that wait on an analyst.',
    motivation:
      'Nine open research questions and seven datasets, with no shared definition of what counted as a stage or a conversion. Until that was settled, every answer was arguable.',
    contributions: [
      'Turned those 9 research questions into a project roadmap that lines up ADYN’s business goals with its scientific ones.',
      'Delivered an 8-stage customer funnel analysis on read-only Postgres data, built on a 1,600-line Python package across 7 datasets (orders, hormone, genotype), with a 5-person team.',
      'Kept the funnel’s timing honest by excluding replacement orders and bulk accounts and flagging bulk-stamped dates.',
      'Building the backend of a self-serve staff dashboard with a metrics data dictionary (in progress).',
    ],
    approach:
      'Read-only access to their Postgres, with every transformation in a Python package rather than in notebooks, so a number can be traced back to the rows it came from and recomputed when the data changes.',
    challenges:
      'The timing data lies in specific, identifiable ways. Replacement orders look like new customers, bulk accounts move through the funnel in a way no individual does, and bulk-stamped dates record when a batch was processed, not when anything happened. Each one had to be found and excluded or flagged before stage-to-stage timing meant anything.',
    results: todo('Once the dashboard ships, what did it change for ADYN’s team? Keep it to what you can point at.'),
    links: [{ label: 'ADYN’s science', href: 'https://adyn.com/science/' }],
  },
  {
    slug: 'who-showed-up',
    title: 'Who Showed Up?',
    subtitle: 'An explorer for 2022 voter turnout, with the statistics in the open',
    description:
      'A site about one dataset: turnout in every state in November 2022, where every number is computed by Python from the CSV, in the browser if you change the question.',
    category: 'Data & ML',
    year: 2026,
    date: 'Oct 2026',
    featured: true,
    tech: ['Python', 'pandas', 'statsmodels', 'Pyodide', 'JavaScript', 'GitHub Pages'],
    cover: { src: 'images/projects/turnout-explore.webp', alt: 'A choropleth map of US states shaded by turnout, beside a panel inviting you to pick a state' },
    figures: [
      { src: 'images/projects/turnout-home.webp', alt: 'The home tab, explaining voting-age against voting-eligible population with headline statistics', caption: 'The denominator question comes first, because it changes the answer.' },
      { src: 'images/projects/turnout-explore.webp', alt: 'The explore tab: a map, a dot chart and a state picker, linked together', caption: 'Map, dot chart and distribution are linked: pick a state anywhere and it lights up everywhere.' },
    ],
    overview:
      'One CSV — votes cast in each state in November 2022 — and a site that tries to be honest about what it can and cannot tell you. Plain-English summaries come first; the regressions sit behind a toggle. Every figure is computed from the data, with nothing typed in by hand.',
    motivation:
      'Turnout numbers are quoted constantly and quietly depend on who you divide by. Counting all adults rather than only eligible voters produces an apparent immigration effect that is really an accounting artifact — the site makes that visible instead of arguing about it.',
    contributions: 'Mine throughout: the analysis engine, the site, the writing, and the three mascots, which are original drawings made for the project.',
    approach: [
      'The same Python runs in both places. Default views are precomputed by the real engine at build time, so the page loads instantly; change the question — hide states, write your own, build a model — and that identical code runs in your browser through Pyodide. No server, so it lives on GitHub Pages.',
      'Regressions use HC3 robust standard errors; bootstraps use 2,000 resamples at a fixed seed and permutation tests 5,000 shuffles, with Benjamini–Hochberg correction across the multi-variable screens.',
    ],
    challenges:
      'The interesting problem was presenting uncertainty without burying it. Each finding carries a verdict — robust, confounded, fragile, measurement artifact — decided by a stated rule, and a robustness chart refits it 128 ways across both outcomes and four samples. One finding is included precisely because it falls apart under that treatment.',
    results:
      'Eight findings, ranked from most solid to least. The regional gap holds in all 128 specifications; the prison association does not survive controlling for region; the non-citizen effect is shown to be a denominator artifact. Hosted on GitHub Pages, with no backend.',
    repo: 'https://github.com/michellezuo/voterturnout',
    demo: { label: 'Open the explorer', href: 'https://michellezuo.github.io/voterturnout/' },
  },
  {
    slug: 'class-showcase-wall',
    title: 'Class Showcase Wall',
    subtitle: 'A shared class wall, built as a small desktop computer',
    description:
      'A class-wide showcase where everyone forks their own copy and all the copies read and write one shared database, presented as a desktop with windows, a Dock and a Finder.',
    category: 'Web',
    year: 2026,
    date: 'Nov – Dec 2026',
    team: 'Duke COMPSCI 174 · with Prof. Owen Astrachan',
    tech: ['JavaScript', 'Supabase', 'Postgres', 'CSS', 'GitHub Pages'],
    cover: { src: 'images/projects/showcase-new-post.webp', alt: 'A desktop interface with a Dock, desktop widgets and an open New Post window' },
    figures: [
      { src: 'images/projects/showcase-new-post.webp', alt: 'The New Post window open over the desktop, with category cards and a Dock along the bottom', caption: 'Anyone can post without an account; a per-post secret key is what lets them edit it later.' },
    ],
    overview:
      'Everyone in the class gets their own copy of the site to redesign however they like, and every copy reads and writes the same database, so a post made anywhere shows up everywhere, live. Mine presents the wall as a small computer: menu bar, desktop icons, draggable windows, a Dock, a Finder and a pretend terminal.',
    motivation:
      'A shared wall with no accounts raises an obvious problem: if anyone can post, anyone can edit anyone else’s post. It needed ownership without a login.',
    contributions:
      'The desktop interface is mine: the window manager, the Finder with its filters and sorting, the post windows, the submission app, contributors, favorites, photos, the terminal, settings and widgets, plus the responsive and accessibility work.',
    approach:
      'No build step and no framework: ES modules, one file per app, with every database call behind a single module. Filtering and sorting happen in the browser over posts already loaded, so changing a filter costs no extra request.',
    challenges:
      'Editing without accounts: each post is issued a secret key held by the browser that created it, and that key is what proves ownership later. The windowing was the other half — dragging, resizing, focus order and keyboard operation, collapsing to full-screen windows and a launcher on phones.',
    results:
      'Live on GitHub Pages and used by the class. Keyboard-operable menus, Dock, icons and windows; focus moves into a window you open and back when you close it; text meets 4.5:1 contrast and the site respects reduced motion.',
    repo: 'https://github.com/michellezuo/compsci174-fall26',
    demo: { label: 'Open the wall', href: 'https://michellezuo.github.io/compsci174-fall26/' },
  },
  {
    slug: 'duke-hoops-intel',
    title: 'Duke Hoops Intel',
    subtitle: 'A Duke basketball database you can actually ask questions of',
    description:
      'Players, seasons and games from 2001–02 on, ingested from ESPN with source attribution, with cross-era comparison and plain-English stat search.',
    category: 'Web',
    year: 2026,
    date: 'Nov 2026 – Present',
    team: '4-person team',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'Supabase', 'Python', 'GitHub Actions'],
    cover: { src: 'images/projects/duke-hoops.svg', alt: 'Placeholder frame for a Duke Hoops Intel screenshot' },
    // TODO(Michelle): a screenshot of /players or /compare would replace the placeholder here.
    overview:
      'A searchable database of Duke men’s basketball: 194 players, 26 seasons, 932 games, ingested daily from ESPN. You can compare up to four players from different eras, browse a season, or search in plain English for something like at least 15 points and 8 rebounds. An unofficial fan and study project, not affiliated with Duke or ESPN.',
    motivation:
      'Statistics from different eras are not directly comparable, and most places that show them say nothing about where a number came from or when the rules changed underneath it.',
    contributions: [
      'I built Phase 1, which is most of what the site is: the Python ingestion from ESPN, the Supabase schema and loader, the typed query layer every page reads through, and the pages themselves — home, the player database, player profiles, the season explorer, cross-era comparison and search — along with the charts and the daily GitHub Action that refreshes the data.',
      'Teammates have extended it since: a record validator that checks every computed season against Sports-Reference, CI, unit tests, a tenting study mode, and interface fixes.',
    ],
    approach:
      'Python ingests ESPN into JSON; the site reads Supabase when it is configured and falls back to a committed snapshot otherwise, so it runs with no credentials and no database. Every ingested row carries its source and the time it was retrieved, and a GitHub Action refreshes the snapshot daily.',
    challenges:
      'The sources disagree with each other. A validator checks every computed season record against Sports-Reference: one mismatch came from ESPN publishing a single game under two event IDs, another from two games missing from every ESPN endpoint. Missing values are shown as em-dashes rather than zeros, and a career total is null if any season is missing that statistic.',
    results: '194 players, 26 seasons, 932 games, 347 player-seasons and 828 game logs, each with source attribution. Calculated metrics are labelled as calculated.',
    repo: 'https://github.com/michellezuo/DukeHoops',
  },
  {
    slug: 'this-site',
    title: 'This Archive',
    subtitle: 'A website that opens with the back of a digital camera',
    description:
      'This site: an Astro static build on GitHub Pages where the landing page is a camera whose screen is real HTML, so the artwork can be swapped for a drawing.',
    category: 'Web',
    year: 2026,
    date: 'Dec 2026',
    tech: ['Astro', 'TypeScript', 'CSS', 'SVG', 'GitHub Pages'],
    cover: { src: 'images/projects/this-site.svg', alt: 'An outline of the camera landing page, with the screen marked as a separate layer' },
    overview:
      'I used to carry a digital camera everywhere, so this archive opens with one. The whole first page is the back of a compact camera, and the menu, the screen text and the buttons are HTML laid over the drawing rather than part of it.',
    motivation:
      'I wanted the camera to be mine eventually, drawn by hand. That only works if replacing the artwork does not break the site.',
    approach:
      'The artwork is one SVG with a stated viewBox. A small data file records where the screen opening and each button sit in those coordinates, and everything interactive is positioned from that. Swapping in a drawing means changing the file and re-measuring a few numbers.',
    contributions: 'Designed and built by me, with Claude Code as a pair.',
    challenges:
      'Keeping the camera from being a picture of a website. The buttons work — the pad moves through the menu, the zoom rocker scales the photo on screen — but every one of them is also a real link or control, so the page is navigable by keyboard and readable by a screen reader.',
    results: 'A static build with no client framework, deployed to GitHub Pages by GitHub Actions.',
    repo: 'https://github.com/michellezuo/michellezuo.github.io',
  },
];
