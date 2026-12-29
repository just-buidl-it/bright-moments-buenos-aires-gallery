import React, { useEffect, useRef, useState } from 'react';
import { animate, AnimatePresence, motion, useMotionValue, useMotionValueEvent } from 'framer-motion';
import { Compass, Frame, Info, Room, Welcome } from '../components'
import useFullScreen from '../hooks/useFullscreen';
import useMouseRest, { pieceAt } from '../hooks/useMouseRest';
import useWindowSize from '../hooks/useWindowSize';
import { useGalleryContext } from '../context';
import useCollection from '../hooks/useCollection';
import { angleBetween, ENTRANCE_ANGLE, LOADING_SPEED, turnSpring, WALL_FADE_IN, WALL_FADE_OUT } from '../config/room';
import styles from './styles';

const FADE_OUT = 0.7;
const FADE_IN = { duration: 2, delay: 0.5, ease: 'easeInOut' } as const;

const LOAD_DELAY = 200;
const ARRIVAL_ANGLE = 6;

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
  const [hung, setHung] = useState([0]);
  const [waitingFor, setWaitingFor] = useState<number>();
  const yaw = useMotionValue(0);
  const wall = useMotionValue(1);

  const target = useRef(0);
  const ready = useRef(new Set<number>());
  const isWallShown = useRef(true);
  const loadTimeout = useRef<number | undefined>(undefined);
  const hasStarted = useRef(false);

  const showWall = () => {
    isWallShown.current = true;
    animate(wall, 1, WALL_FADE_IN);
  }

  const hideWallOnArrival = () => {
    const isArriving = Math.abs(angleBetween(yaw.get(), target.current * step)) < ARRIVAL_ANGLE;
    if (!isWallShown.current || !isArriving || !ready.current.has(target.current)) return;
    isWallShown.current = false;
    animate(wall, 0, WALL_FADE_OUT);
  }

  useMotionValueEvent(yaw, 'change', hideWallOnArrival);

  const face = (index: number) => {
    const turn = angleBetween(yaw.get(), index * step);
    animate(yaw, yaw.get() + turn, {
      ...turnSpring(turn),
      onComplete: () => {
        if (target.current === index) setHung([index]);
      },
    });
  }

  const turnTo = (index: number) => {
    if (!hasStarted.current || index === target.current) return;
    target.current = index;
    setFacing(index);
    setViewInfo(false);
    setWaitingFor(ready.current.has(index) ? undefined : index);
    showWall();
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
    if (index !== target.current) return;
    setWaitingFor(undefined);
    hideWallOnArrival();
  }

  useEffect(() => {
    if (!isOpen) {
      setViewInfo(false);
      return undefined;
    }
    setSeenWelcome();
    setIsEntering(false);
    setHung([target.current]);
    showWall();
    yaw.set(target.current * step - ENTRANCE_ANGLE);
    return () => {
      yaw.stop();
      window.clearTimeout(loadTimeout.current);
    }
  }, [isOpen])

  const { scriptInfo: info, script: code, hash: seed } = data[facing];
  const isLoaded = Boolean(info && code && seed);

  useEffect(() => {
    if (!isOpen) return;
    if (isLoaded) {
      setWaitingFor(ready.current.has(target.current) ? undefined : target.current);
      face(target.current);
    } else {
      const minutes = 10;
      animate(yaw, yaw.get() + LOADING_SPEED * 60 * minutes, { duration: 60 * minutes, ease: 'linear' });
    }
  }, [isOpen, isLoaded])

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
    else if (!window.getSelection()?.toString()) setViewInfo((v) => !v);
  }

  const enter = async () => {
    if (isEntering) return;
    setIsEntering(true);
    await new Promise((resolve) => { setTimeout(resolve, FADE_OUT * 1000); });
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
        waitingFor={waitingFor}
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
            onRemoved={() => ready.current.delete(index)}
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
