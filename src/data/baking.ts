import type { Photo } from './types.ts';

/**
 * FROM THE OVEN. Drop a photo in public/images/baking/ and it appears by
 * itself. Add a line here for its name, date, a note, or a recipe link:
 *   { file: 'baking/scones.jpg', title: 'Scones', date: '2027-01-10', caption: '…', link: { label: 'Recipe', href: 'https://…' } }
 *
 * Each bake is pinned up as its own polaroid. Give two or more the same
 * `strip: 'name'` and they're grouped into one photobooth strip instead, in
 * the order listed; the name is printed along the bottom of the strip.
 */
export const bakes: Photo[] = [
  { file: 'baking/berry-tart.jpg', title: 'Strawberry & blueberry tart', caption: 'Fresh berries over custard', alt: 'A round tart ringed with strawberries and blueberries on a red checked cloth' },
  { file: 'baking/thumbprints-window.jpg', title: 'Apricot thumbprints', caption: 'Half of them drizzled with dark chocolate', strip: 'Thumbprints, twice', alt: 'A plate of apricot thumbprint cookies on a sunny windowsill' },
  { file: 'baking/thumbprints-flowers.jpg', title: 'Thumbprints, round two', caption: 'With fall out the window', strip: 'Thumbprints, twice', alt: 'Chocolate-drizzled thumbprint cookies beside a vase of yellow flowers' },
  { file: 'baking/dad-birthday-tart.jpg', title: 'Fruit tart for my dad’s birthday', caption: 'Strawberries, blackberries and peaches', alt: 'A fruit tart with strawberries, blackberries and peaches' },
  { file: 'baking/banana-bread.jpg', title: 'Banana bread', caption: 'The classic', strip: 'Two kinds of banana bread', alt: 'A loaf of banana bread in a foil pan' },
  { file: 'baking/banana-bread-choc-chip.jpg', title: 'Chocolate chip banana bread', caption: 'Always make two', strip: 'Two kinds of banana bread', alt: 'Two loaves of chocolate chip banana bread' },
];
