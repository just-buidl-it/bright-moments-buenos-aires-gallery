import { RefObject, useEffect, useRef, useState } from 'react'
import { angleBetween } from '../config/room';

interface Options {
  enabled: boolean,
  count: number,
  // called when the mouse comes to rest near the edge of the screen
  onRest: (index: number) => void,
}

const REST_TIME = 400;
const REST_DISTANCE = 12; // px the mouse may wander while resting
const HIDE_TIME = 3000;
const EDGE = 0.7; // how far out from the center the edge starts, from 0 to 1

// The edge of the screen is a map of the room: the top is the first piece, and the rest follow clockwise.
// Returns the piece the point is closest to, or undefined in the middle of the screen
export const pieceAt = (x: number, y: number, count: number) => {
  const dx = (x / window.innerWidth) * 2 - 1;
  const dy = (y / window.innerHeight) * 2 - 1;
  if (Math.max(Math.abs(dx), Math.abs(dy)) < EDGE) return undefined;
  const angle = angleBetween(0, (Math.atan2(dx, -dy) * 180) / Math.PI);
  return (Math.round((angle * count) / 360) + count) % count;
}

// Returns whether the mouse was moved recently, and the piece it points at
const useMouseRest = (ref: RefObject<HTMLElement | null>, options: Options) => {
  const [isActive, setIsActive] = useState(false);
  const [pointedAt, setPointedAt] = useState<number>();
  const latest = useRef(options);
  latest.current = options;
  const { enabled } = options;

  useEffect(() => {
    if (!enabled) return undefined;
    let anchor = { x: -Infinity, y: -Infinity };
    let restTimeout: number | undefined;
    let hideTimeout: number | undefined;

    const update = ({ clientX: x, clientY: y }: MouseEvent) => {
      const index = pieceAt(x, y, latest.current.count);
      setPointedAt(index);
      setIsActive(true);
      if (ref.current) ref.current.style.cursor = 'default';
      window.clearTimeout(hideTimeout);
      hideTimeout = window.setTimeout(() => {
        setIsActive(false);
        if (ref.current) ref.current.style.cursor = 'none';
      }, HIDE_TIME);

      if (Math.hypot(x - anchor.x, y - anchor.y) < REST_DISTANCE) return;
      anchor = { x, y };
      window.clearTimeout(restTimeout);
      if (index === undefined) return;
      restTimeout = window.setTimeout(() => latest.current.onRest(index), REST_TIME);
    }

    window.addEventListener('mousemove', update);
    return () => {
      window.removeEventListener('mousemove', update);
      window.clearTimeout(restTimeout);
      window.clearTimeout(hideTimeout);
      setIsActive(false);
    }
  }, [enabled, ref])

  return { isActive, pointedAt };
}

export default useMouseRest;
