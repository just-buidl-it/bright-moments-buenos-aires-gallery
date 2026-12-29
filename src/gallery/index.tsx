import React, { useEffect, useRef, useState } from 'react';
import { animate, AnimatePresence, motion, useMotionValue } from 'framer-motion';
import { Compass, Frame, Info, Room, Welcome } from '../components'
import useFullScreen from '../hooks/useFullscreen';
import useMouseRest, { pieceAt } from '../hooks/useMouseRest';
import useWindowSize from '../hooks/useWindowSize';
import { useGalleryContext } from '../context';
import useCollection from '../hooks/useCollection';
import { angleBetween, LOADING_SPEED, turnSpring, WALL_FADE_IN, WALL_FADE_OUT } from '../config/room';
import styles from './styles';

// The switch to full screen happens on a black screen: the greeting fades out, then the art fades in.
// Keep FADE_OUT under a second, as browsers only allow full screen shortly after a click.
const FADE_OUT = 0.7;
const FADE_IN = { duration: 2, delay: 0.5, ease: 'easeInOut' } as const;

// wait before loading art, so that pieces passed by quickly are never loaded
const LOAD_DELAY = 200;

const Gallery: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null)
  const [viewInfo, setViewInfo] = useState(false);
  const [isMobile, isSmall] = useGalleryContext(['isMobile', 'isSmall']);
  const [setSeenWelcome] = useGalleryContext(['setSeenWelcome']);
  const [isEntering, setIsEntering] = useState(false);
  const { data } = useCollection();
  const { requestFullScreen, fullscreen } = useFullScreen();
  const windowSize = useWindowSize();
  const isOpen = fullscreen && !isMobile && !isSmall;

  const step = 360 / data.length;
  const [facing, setFacing] = useState(0);
  // art that is running: the piece the visitor faces, and while turning the one they came from
  const [hung, setHung] = useState([0]);
  const yaw = useMotionValue(0);
  const wall = useMotionValue(1);

  // the latest values, for callbacks of animations and timers
  const target = useRef(0);
  const ready = useRef(new Set<number>());
  const isTurning = useRef(false);
  const isSpinning = useRef(false);
  const loadTimeout = useRef<number | undefined>(undefined);
  // ignore navigation until the first piece appears, so that nobody misses it
  const hasStarted = useRef(false);

  const hideWall = () => {
    if (!isTurning.current && ready.current.has(target.current)) animate(wall, 0, WALL_FADE_OUT);
  }

  const face = (index: number) => {
    const turn = angleBetween(yaw.get(), index * step);
    isSpinning.current = false;
    isTurning.current = true;
    animate(yaw, yaw.get() + turn, {
      ...turnSpring(turn),
      onComplete: () => {
        if (target.current !== index) return;
        isTurning.current = false;
        ready.current = new Set([...ready.current].filter((i) => i === index));
        setHung([index]);
        hideWall();
      },
    });
  }

  const turnTo = (index: number) => {
    if (!hasStarted.current || index === target.current) return;
    target.current = index;
    setFacing(index);
    setViewInfo(false);
    animate(wall, 1, WALL_FADE_IN);
    face(index);
    window.clearTimeout(loadTimeout.current);
    loadTimeout.current = window.setTimeout(() => {
      setHung((current) => (current.includes(index) ? current : [...current, index]));
    }, LOAD_DELAY);
  }

  const turnBy = (steps: number) => turnTo((target.current + steps + data.length) % data.length);

  const onArtReady = (index: number) => {
    hasStarted.current = true;
    ready.current.add(index);
    if (index === target.current && isSpinning.current) face(index);
    else hideWall();
  }

  useEffect(() => {
    if (!isOpen) {
      setViewInfo(false);
      return undefined;
    }
    // only once the gallery is open, so the greeting doesn't change while entering full screen
    setSeenWelcome();
    setIsEntering(false);
    // look around the empty room until the art is ready
    ready.current.clear();
    setHung([target.current]);
    wall.set(1);
    isSpinning.current = true;
    const minutes = 10;
    animate(yaw, yaw.get() + LOADING_SPEED * 60 * minutes, { duration: 60 * minutes, ease: 'linear' });
    return () => {
      yaw.stop();
      window.clearTimeout(loadTimeout.current);
    }
  }, [isOpen])

  const { isActive, pointedAt } = useMouseRest(ref, { enabled: isOpen, count: data.length, onRest: turnTo });

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      if (e.key === 'ArrowLeft') turnBy(-1);
      if (e.key === 'ArrowRight') turnBy(1);
      if (e.key === 'i') setViewInfo((v) => !v);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  })

  const onClick = (e: React.MouseEvent) => {
    const index = pieceAt(e.clientX, e.clientY, data.length);
    if (index !== undefined) turnTo(index);
    // don't close the description when selecting its text
    else if (!window.getSelection()?.toString()) setViewInfo((v) => !v);
  }

  const enter = async () => {
    if (isEntering) return;
    setIsEntering(true);
    await new Promise((resolve) => { setTimeout(resolve, FADE_OUT * 1000); });
    // bring the greeting back if the browser refuses
    if (!await requestFullScreen()) setIsEntering(false);
  }

  if (!isOpen) return <Welcome onEnter={enter} isLeaving={isEntering} fadeOut={FADE_OUT} />

  return (
    <motion.div
      ref={ref}
      css={styles.container}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={FADE_IN}
      onClick={onClick}
    >
      <Room
        aspectRatios={data.map(({ scriptInfo }) => scriptInfo?.aspectRatio)}
        facing={facing}
        yaw={yaw}
        opacity={wall}
        windowSize={windowSize}
      />
      {hung.map((index) => {
        const { scriptInfo, script, hash, tokenId } = data[index];
        if (!scriptInfo || !script || !hash) return null;
        return (
          <Frame
            key={tokenId}
            scriptInfo={scriptInfo}
            script={script}
            tokenData={{ hash, tokenId }}
            angle={index * step}
            yaw={yaw}
            windowSize={windowSize}
            viewInfo={viewInfo && index === facing}
            onReady={() => onArtReady(index)}
          />
        )
      })}
      <AnimatePresence>
        {viewInfo ? <Info key={facing} data={data[facing].projectDetails} /> : null}
      </AnimatePresence>
      <Compass count={data.length} facing={facing} pointedAt={pointedAt} visible={isActive} />
    </motion.div>
  )
};

export default Gallery;
