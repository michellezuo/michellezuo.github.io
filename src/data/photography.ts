import type { Photo } from './types.ts';

/**
 * THE ROLL. Drop a photo in public/images/photography/<collection>/ and it
 * appears by itself. Add a line here to give it a title, date or place.
 * Photos show in this order; ones without a line come last.
 */
export const collections = [
  { id: 'travel', label: 'Travel' },
  { id: 'friends', label: 'Friends' },
  { id: 'campus', label: 'Campus' },
  { id: 'everyday', label: 'Everyday' },
  { id: 'other', label: 'Other' },
];

// Dates are only filled in where the camera stamped one on the photo.
export const photos: Photo[] = [
  { file: 'photography/travel/shanghai-bund.jpg', title: 'The Bund at night', location: 'Shanghai, China', alt: 'Shanghai skyline lit up at night, reflected in the Huangpu River' },
  { file: 'photography/travel/great-wall.jpg', title: 'The Great Wall', location: 'Beijing, China', alt: 'The Great Wall running along a green ridge under a clear blue sky' },
  { file: 'photography/travel/santa-monica-route66.jpg', title: 'End of Route 66', location: 'Santa Monica Pier, CA', date: '2026-04-19', alt: 'Michelle reaching up to the Route 66 sign on Santa Monica Pier' },
  { file: 'photography/campus/duke-football.jpg', title: 'Duke football game', caption: 'First game in blue', location: 'Durham, NC', alt: 'Four friends in Duke jerseys under a stone archway' },
  { file: 'photography/travel/long-beach-sunset.jpg', title: 'Sunset on the beach', location: 'Long Beach, CA', alt: 'A dark beach at dusk with an orange horizon' },
  { file: 'photography/travel/palace-of-fine-arts.jpg', title: 'Palace of Fine Arts', location: 'San Francisco, CA', date: '2026-04-17', alt: 'The Palace of Fine Arts rotunda across its lagoon' },
  { file: 'photography/friends/class-council-prom.jpg', title: 'Class council at prom', caption: 'The people who made it happen', alt: 'Seven friends in formal wear posing with their corsages' },
  { file: 'photography/travel/jingshan-pavilion.jpg', title: 'Jingshan Park', location: 'Beijing, China', alt: 'A tiered pavilion with red columns under a cloudy sky' },
  { file: 'photography/friends/graduation.jpg', title: 'Graduation', caption: 'TJ class of 2026', date: '2026-06-06', alt: 'Four friends in graduation caps and gowns' },
  { file: 'photography/travel/jefferson-memorial.jpg', title: 'Jefferson Memorial', location: 'Washington, DC', alt: 'The Jefferson Memorial reflected in still water' },
  { file: 'photography/friends/decision-day.jpg', title: 'Decision day', caption: 'Duke-bound', location: 'Washington, DC', date: '2026-05-18', alt: 'Two friends in Duke shirts on the steps of the Jefferson Memorial' },
  { file: 'photography/travel/victoria-peak.jpg', title: 'Victoria Peak', location: 'Hong Kong', alt: 'Hong Kong towers and harbor seen from Victoria Peak' },
];
