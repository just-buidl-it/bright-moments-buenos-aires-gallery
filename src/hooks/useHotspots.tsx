import { RefObject, useEffect, useRef, useState } from 'react'

type Condition = (point: { x: number, y: number }) => boolean;

interface Options {
  enabled: boolean,
  // called once the mouse has been in a zone for DWELL_TIME
  onTrigger: (zone: number) => void,
  onLeave: () => void,
}

const DWELL_TIME = 500;
// after a trigger, moving the mouse in the same zone can trigger it again, but a parked mouse never does
const REARM_TIME = 2000;
const HIDE_CURSOR_TIME = 3000;

// Returns the zone under the mouse, or undefined when there is none or the mouse is idle
const useHotspots = (conditions: Condition[], ref: RefObject<HTMLElement | null>, options: Options) => {
  const [hovered, setHovered] = useState<number>();
  const latest = useRef(options);
  latest.current = options;
  const { enabled } = options;

  useEffect(() => {
    if (!enabled) return undefined;
    let zone = -1;
    let triggeredAt = 0;
    let dwellTimeout: number | undefined;
    let cursorTimeout: number | undefined;

    const startDwell = () => {
      dwellTimeout = window.setTimeout(() => {
        dwellTimeout = undefined;
        triggeredAt = Date.now();
        latest.current.onTrigger(zone);
      }, DWELL_TIME);
    }

    const update = (e: MouseEvent) => {
      const nextZone = conditions.findIndex((c) => c({ x: e.clientX, y: e.clientY }));
      if (nextZone !== zone) {
        window.clearTimeout(dwellTimeout);
        dwellTimeout = undefined;
        triggeredAt = 0;
        if (zone > -1) latest.current.onLeave();
        zone = nextZone;
        if (zone > -1) startDwell();
      } else if (zone > -1 && !dwellTimeout && Date.now() - triggeredAt > REARM_TIME) {
        startDwell();
      }

      setHovered(zone > -1 ? zone : undefined);
      if (ref.current) ref.current.style.cursor = zone > -1 ? 'pointer' : 'default';
      window.clearTimeout(cursorTimeout);
      cursorTimeout = window.setTimeout(() => {
        setHovered(undefined);
        if (ref.current) ref.current.style.cursor = 'none';
      }, HIDE_CURSOR_TIME);
    }

    // a click acts straight away, so it replaces the pending dwell
    const click = () => {
      window.clearTimeout(dwellTimeout);
      dwellTimeout = undefined;
      triggeredAt = Date.now();
    }

    window.addEventListener('mousemove', update);
    window.addEventListener('click', click);
    return () => {
      window.removeEventListener('mousemove', update);
      window.removeEventListener('click', click);
      window.clearTimeout(dwellTimeout);
      window.clearTimeout(cursorTimeout);
      setHovered(undefined);
    }
  }, [conditions, enabled, ref])

  return hovered;
}

export default useHotspots;
