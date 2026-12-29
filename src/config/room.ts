// The visitor stands in the middle of a round room, with the pieces spaced evenly along its wall.
// Angles are in degrees, clockwise seen from above; yaw is the direction the visitor is facing.

// distance to the wall, as a share of the window width: smaller feels like a wider view,
// but below about 1.2 the widest frames overlap
const WALL_DISTANCE = 1.2;
// art fades out before the next piece fades in, so only one piece is visible at a time
const ART_FADE_ANGLE = 15;
const VIEW_ANGLE = 65;

// signed difference between two angles the short way round, from -180 to 180
export const angleBetween = (from: number, to: number) => ((((to - from) % 360) + 540) % 360) - 180;

// places something on the wall at the given angle from where the visitor is facing
export const wallTransform = (angle: number, windowWidth: number) => {
  if (Math.abs(angle) < 0.01) return 'none'; // keeps art sharp when facing it
  const distance = windowWidth * WALL_DISTANCE;
  return `perspective(${distance}px) translateZ(${distance}px) rotateY(${-angle}deg) translateZ(${-distance}px)`;
}

export const artOpacity = (angle: number) => Math.max(0, 1 - Math.abs(angle) / ART_FADE_ANGLE);

export const wallOpacity = (angle: number) => Math.max(0, 1 - Math.abs(angle) / VIEW_ANGLE);

// a spring without bounce keeps its momentum when the visitor changes direction halfway;
// longer turns get a softer spring, so that they take longer
export const turnSpring = (angle: number) => {
  const speed = 3.4 - Math.abs(angle) / 120;
  return { type: 'spring', stiffness: speed ** 2, damping: 2 * speed, mass: 1, restDelta: 0.02, restSpeed: 0.05 } as const;
}

export const LOADING_SPEED = 12; // degrees per second
export const ART_FADE_IN = { duration: 1.6, ease: 'easeInOut' } as const;
export const WALL_FADE_IN = { duration: 0.6, ease: 'easeOut' } as const;
export const WALL_FADE_OUT = { duration: 1.4, ease: 'easeInOut' } as const;
