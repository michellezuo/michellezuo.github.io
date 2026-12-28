/**
 * The camera on the start page. The artwork is only a picture: the LCD text,
 * menu and buttons are real HTML laid over it, using the positions below.
 *
 * To use your own drawing or photo, put it in public/images/camera/, point
 * `image` at it, set `width` and `height` to its pixel size, and measure the
 * screen opening and buttons in those same pixels.
 */
export const camera = {
  image: 'images/camera/camera.svg',
  width: 1600,
  height: 1000,
  /** The opening for the LCD. */
  screen: { x: 84, y: 262, w: 900, h: 675 },
  /** Wrist strap: a separate layer. Set to null to remove it. */
  strap: { image: 'images/camera/strap.svg', x: 1540, y: 200, w: 200, h: 800 } as null | { image: string; x: number; y: number; w: number; h: number },
  /** Circles you can press on the camera body: centre x, centre y, radius. Delete any your drawing lacks. */
  buttons: [
    { action: 'enter', label: 'Shutter: enter the archive', x: 1240, y: 44, r: 62 },
    { action: 'enter', label: 'Play: enter the archive', x: 1140, y: 356, r: 48 },
    { action: 'zoom-out', label: 'Zoom the photo out', x: 1241, y: 356, r: 27 },
    { action: 'zoom-in', label: 'Zoom the photo in', x: 1297, y: 356, r: 27 },
    { action: 'up', label: 'Previous menu item', x: 1290, y: 488, r: 46 },
    { action: 'down', label: 'Next menu item', x: 1290, y: 724, r: 46 },
    { action: 'prev', label: 'Previous photo', x: 1172, y: 606, r: 46 },
    { action: 'next', label: 'Next photo', x: 1408, y: 606, r: 46 },
    { action: 'ok', label: 'OK: open the selected menu item', x: 1290, y: 606, r: 68 },
    { action: 'menu', label: 'Menu', x: 1140, y: 866, r: 48 },
  ],
  /** Photos behind the LCD text. The first one shows on load; left and right flip through them. */
  photos: [
    'photography/travel/shanghai-bund.jpg',
    'photography/travel/long-beach-sunset.jpg',
    'photography/travel/great-wall.jpg',
    'photography/travel/palace-of-fine-arts.jpg',
    'photography/travel/jefferson-memorial.jpg',
  ],
};
