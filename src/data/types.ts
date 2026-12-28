/**
 * A gap for you to fill in. `npm run dev` shows it as a dashed box and
 * `npm run todo` lists every one; the published site simply leaves it out.
 */
export interface Todo { todo: string }
export const todo = (note: string): Todo => ({ todo: note });
export const isTodo = (v: unknown): v is Todo => typeof v === 'object' && v !== null && 'todo' in v;

/** One paragraph, several paragraphs, or a gap. */
export type Copy = string | string[] | Todo;

export interface Figure {
  /** Path inside public/, for example "images/projects/kairo-slots.svg". */
  src: string;
  alt: string;
  caption?: string;
}
export interface Link { label: string; href: string }

interface Entry {
  /** Becomes the page address: /projects/<slug>/ */
  slug: string;
  title: string;
  subtitle: string;
  /** One or two sentences, used on cards and in search. */
  description: string;
  year: number;
  date: string;
  tech: string[];
  /** Leave out to show a neutral "no image" frame. */
  cover?: Figure;
  figures?: Figure[];
  /** Show on the archive home page. */
  featured?: boolean;
  /** true hides the entry from the published site (it still shows in `npm run dev`). */
  draft?: boolean;
}

export interface Project extends Entry {
  category: 'Quantum' | 'Mobile' | 'Data & ML' | 'Web';
  team?: string | Todo;
  overview: Copy;
  motivation: Copy;
  contributions: Copy;
  approach: Copy;
  challenges: Copy;
  results: Copy;
  repo?: string | Todo;
  demo?: Link;
  links?: Link[];
}

export interface Research extends Entry {
  area: string;
  affiliation: string;
  status: 'Published' | 'Preprint' | 'Preprint, under review' | 'Under review' | 'Ongoing';
  question: Copy;
  background: Copy;
  role: Copy;
  methodology: Copy;
  approach: Copy;
  findings: Copy;
  papers: { title: string; note: string; href?: string; todo?: string }[];
  links?: Link[];
}

export interface Photo {
  /** Path inside public/images/, for example "photography/travel/great-wall.jpg". */
  file: string;
  title?: string;
  caption?: string;
  /** YYYY-MM-DD */
  date?: string;
  location?: string;
  alt?: string;
  /** Baking only: a recipe or inspiration link. */
  link?: Link;
  /** Baking only: bakes sharing a name are pinned up together as one photobooth strip. */
  strip?: string;
  /** true keeps the file in the folder but off the site. */
  hidden?: boolean;
}
