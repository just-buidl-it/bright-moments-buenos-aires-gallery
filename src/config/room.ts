
// below about 1.2 the widest frames overlap
const WALL_DISTANCE = 1.2;
const ART_FADE_ANGLE = 15;
const VIEW_ANGLE = 65;

export const angleBetween = (from: number, to: number) => ((((to - from) % 360) + 540) % 360) - 180;

export const wallTransform = (angle: number, windowWidth: number) => {
  if (Math.abs(angle) < 0.01) return 'none';
  const distance = windowWidth * WALL_DISTANCE;
  return `perspective(${distance}px) translateZ(${distance}px) rotateY(${-angle}deg) translateZ(${-distance}px)`;
}

export const artOpacity = (angle: number) => Math.max(0, 1 - Math.abs(angle) / ART_FADE_ANGLE);

export const wallOpacity = (angle: number) => Math.max(0, 1 - Math.abs(angle) / VIEW_ANGLE);

export const turnSpring = (angle: number) => {
  const speed = 3.4 - Math.abs(angle) / 120;
  return { type: 'spring', stiffness: speed ** 2, damping: 2 * speed, mass: 1, restDelta: 0.02, restSpeed: 0.05 } as const;
}

export const LOADING_SPEED = 12; // degrees per second
export const ART_FADE_IN = { duration: 1.6, ease: 'easeInOut' } as const;
export const WALL_FADE_IN = { duration: 0.6, ease: 'easeOut' } as const;
export const WALL_FADE_OUT = { duration: 1.4, ease: 'easeInOut' } as const;
export const ENTRANCE_ANGLE = 40;

export const HUES = [
  '#8f86e8',
  '#6fc4ff',
  '#2b4bff',
  '#ffab8f',
  '#c4161c',
  '#3fbf74',
  '#ff2fa0',
  '#f0a020',
  '#27b3c9',
  '#a9b8a6',
  '#ff6a1f',
];
