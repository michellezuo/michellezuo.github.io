import { projects } from '../data/projects.ts';
import { research } from '../data/research.ts';
import { photos } from '../data/photography.ts';
import { bakes } from '../data/baking.ts';
import { isTodo, type Copy, type Photo } from '../data/types.ts';

/** Drafts are visible while you run `npm run dev` and left out of the build. */
export const DEV = import.meta.env.DEV;
const live = <T extends { draft?: boolean }>(xs: T[]) => (DEV ? xs : xs.filter((x) => !x.draft));

export const allProjects = live(projects);
export const allResearch = live(research);
export const visible = (xs: Photo[]) => xs.filter((p) => !p.hidden);
export const allPhotos = visible(photos);
export const allBakes = visible(bakes);

export const getProject = (slug: string) => allProjects.find((p) => p.slug === slug);

/** Paragraphs of a Copy field. A gap gives none, so nothing is published half-written. */
export const paragraphs = (copy: Copy): string[] =>
  isTodo(copy) ? [] : Array.isArray(copy) ? copy : [copy];

export const copyText = (copy: Copy): string => paragraphs(copy).join(' ');

export const years = (xs: { year: number }[]) => [...new Set(xs.map((x) => x.year))].sort((a, b) => b - a);
export const techs = (xs: { tech: string[] }[]) => [...new Set(xs.flatMap((x) => x.tech))].sort((a, b) => a.localeCompare(b));

/** Collection of a photo, from the folder it sits in. */
export const collectionOf = (p: Photo) => p.file.split('/')[1] ?? 'other';

/** 2026-06-06 → 06 / 06 / 2026, the way the camera stamped it. */
export const stamp = (iso?: string) => {
  if (!iso) return '';
  const [y, m, d] = iso.split('-');
  return `${m} / ${d} / ${y}`;
};

export const frameId = (i: number) => 'IMG_' + String(i + 1).padStart(4, '0');

/** One search string per item, so filtering stays in one place. */
export const haystack = (o: object, extra: string[] = []) =>
  [...Object.values(o).filter((v) => typeof v === 'string'), ...extra].join(' ').toLowerCase();
