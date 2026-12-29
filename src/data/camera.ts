/**
 * The camera on the start page. The artwork is only a picture: the LCD text,
 * the menu, the mode switch and every button are real HTML laid over it, using
 * the positions below.
 *
 * To use your own drawing or photo, put it in public/images/camera/, point
 * `image` at it, set `width` and `height` to its pixel size, and measure the
 * screen opening and the controls in those same pixels.
 */

/** A control on the body. Round ones give `r`; rectangular ones give `w`/`h` from the top-left. */
export interface Control {
  action: string;
  label: string;
  x: number;
  y: number;
  r?: number;
  w?: number;
  h?: number;
  /** Shown under the camera while the control is hovered or focused. */
  hint?: string;
}

export const camera = {
  image: 'images/camera/camera.svg',
  width: 1600,
  height: 1000,
  /** The opening for the LCD. */
  screen: { x: 84, y: 262, w: 900, h: 675 },

  /** Wrist strap and charm: a separate layer, which sways when you touch it. */
  strap: { image: 'images/camera/strap.svg', x: 1540, y: 200, w: 200, h: 800 } as null | { image: string; x: number; y: number; w: number; h: number },

  /** The two indicator lights beside the viewfinder. */
  lamps: {
    ready: { x: 672, y: 172, r: 8 },    // green: blinks as a photo changes
    busy: { x: 672, y: 203, r: 8 },     // amber: on while the slideshow runs
  },

  /**
   * The mode switch. The knob is drawn here rather than in the SVG so it can
   * slide; `stops` are the left edge of each position, in artwork pixels.
   */
  modeSwitch: {
    track: { x: 1120, y: 164, w: 330, h: 58 },
    knob: { w: 130, h: 48 },
    stops: [1130, 1220, 1310],
  },

  /** Every control you can press. Delete any your own drawing doesn't have. */
  buttons: [
    { action: 'enter', label: 'Shutter: enter the archive', hint: 'Enter the archive', x: 1240, y: 44, r: 62 },

    { action: 'mode-review', label: 'Review mode', hint: 'Review: browse the photos', x: 1195, y: 250, r: 24 },
    { action: 'mode-movie', label: 'Movie mode: play the photos automatically', hint: 'Movie: play the photos', x: 1285, y: 251, r: 24 },
    { action: 'mode-photo', label: 'Photo mode', hint: 'Photo: press the shutter', x: 1378, y: 253, r: 26 },

    { action: 'play', label: 'Play or pause the slideshow', hint: 'Play / pause', x: 1140, y: 356, r: 48 },
    { action: 'zoom-out', label: 'Zoom the photo out', hint: 'Zoom out', x: 1241, y: 356, r: 27 },
    { action: 'zoom-in', label: 'Zoom the photo in', hint: 'Zoom in', x: 1297, y: 356, r: 27 },

    { action: 'up', label: 'Previous menu item', hint: 'Move up the menu', x: 1290, y: 488, r: 46 },
    { action: 'down', label: 'Next menu item', hint: 'Move down the menu', x: 1290, y: 724, r: 46 },
    { action: 'prev', label: 'Previous photo', hint: 'Previous photo', x: 1172, y: 606, r: 46 },
    { action: 'next', label: 'Next photo', hint: 'Next photo', x: 1408, y: 606, r: 46 },
    { action: 'ok', label: 'OK: open the selected menu item', hint: 'Open', x: 1290, y: 606, r: 68 },

    { action: 'peek', label: 'Look through the viewfinder', hint: 'Look through the viewfinder', x: 462, y: 146, w: 162, h: 82 },
    { action: 'sound', label: 'Sound: off', hint: 'Sound on / off', x: 1358, y: 304, w: 128, h: 102 },

    { action: 'menu', label: 'Menu', hint: 'Jump into the menu', x: 1140, y: 866, r: 48 },
    { action: 'protect', label: 'Delete: these are protected', hint: 'Delete', x: 1440, y: 866, r: 48 },
  ] as Control[],

  /** Photos behind the LCD text. The first shows on load. */
  photos: [
    'photography/travel/shanghai-bund.jpg',
    'photography/travel/long-beach-sunset.jpg',
    'photography/travel/great-wall.jpg',
    'photography/travel/palace-of-fine-arts.jpg',
    'photography/travel/jefferson-memorial.jpg',
  ],

  /** How long each photo holds in movie mode, in milliseconds. */
  slideshowMs: 3200,

  /**
   * The camera's sounds, made in the browser rather than loaded from files.
   * Off until the visitor presses the speaker, and remembered after that.
   */
  sound: {
    /** Nothing plays until this is switched on, so a page never makes noise by itself. */
    defaultOn: false,
    storageKey: 'camera-sound',
    volume: 0.22,
  },

  /** How long the viewfinder stays dimmed before the screen comes back, in milliseconds. */
  peekMs: 2400,
};
