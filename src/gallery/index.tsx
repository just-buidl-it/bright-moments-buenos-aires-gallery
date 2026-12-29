import React, { useEffect, useRef, useState } from 'react';
import { animate, AnimatePresence, motion, useMotionValue } from 'framer-motion';
import { clamp } from 'lodash';
import { Welcome, Loading, Frame, Tunnel } from '../components'
import useHotspots from '../hooks/useHotspots'
import useFullScreen from '../hooks/useFullscreen';
import { useGalleryContext } from '../context';
import useCollection from '../hooks/useCollection';
import { ART_IN, ART_OUT, DRIFT_SPEED } from '../config/transitions';
import styles from './styles';

const INFO = 0;
const BACK = 1;
const FORWARD = 2;

const EDGE = 0.1; // share of the window width
const CORNER = 120; // px

// The switch to full screen happens on a black screen: the greeting fades out, then the art fades in.
// Keep FADE_OUT under a second, as browsers only allow full screen shortly after a click.
const FADE_OUT = 0.7;
const FADE_IN = { duration: 2, delay: 0.5, ease: 'easeInOut' } as const;

const conditions = [
  // info
  ({ x, y }: { x: number, y: number }) => x > window.innerWidth - CORNER && y > window.innerHeight - CORNER,
  // back
  ({ x }: { x: number }) => x < window.innerWidth * EDGE,
  // forward
  ({ x }: { x: number }) => x > window.innerWidth * (1 - EDGE),
]

const Gallery: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null)
  const [viewInfo, setViewInfo] = useState(false);
  const [isMobile, isSmall] = useGalleryContext(['isMobile', 'isSmall']);
  const [setSeenWelcome] = useGalleryContext(['setSeenWelcome']);
  const [index, setIndex] = useState(0);
  const [isEntering, setIsEntering] = useState(false);
  const { data } = useCollection();
  const { requestFullScreen, fullscreen } = useFullScreen();
  const piece = data[index];
  const isReady = Boolean(piece.scriptInfo && piece.hash && piece.script);
  const isOpen = fullscreen && !isMobile && !isSmall;

  // AnimatePresence freezes if the piece changes again mid-exit, so changes made
  // during an exit only move the target, which is shown once the exit finishes
  const isExiting = useRef(false);
  const shown = useRef(0);
  const target = useRef(0);
  const shownAt = useRef<number | null>(null);
  const hasStarted = useRef(false);
  const travel = useMotionValue(0);

  const drift = () => {
    const minute = 60;
    animate(travel, travel.get() + DRIFT_SPEED * minute, { duration: minute, ease: 'linear' });
  }

  const onArtReady = () => {
    if (isExiting.current) return;
    hasStarted.current = true;
    if (travel.get() > 2) travel.set((travel.get() % 1) + 1);
    animate(travel, 0, ART_IN);
  }

  const showTarget = () => {
    if (isExiting.current || target.current === shown.current) return;
    isExiting.current = isOpen && isReady;
    shownAt.current = null;
    shown.current = target.current;
    setIndex(target.current);
    if (isExiting.current) animate(travel, travel.get() + 1, ART_OUT);
  }

  const navigate = (step: 1 | -1) => {
    if (!hasStarted.current) return;
    target.current = clamp(target.current + step, 0, data.length - 1);
    setViewInfo(false);
    showTarget();
  }

  const onExitComplete = () => {
    isExiting.current = false;
    drift();
    // let the next piece mount before moving on from it
    if (target.current !== shown.current) setTimeout(showTarget, 50);
  }

  const activate = (zone?: number) => {
    if (zone === INFO) setViewInfo(true);
    if (zone === BACK) navigate(-1);
    if (zone === FORWARD) navigate(1);
  }

  useEffect(() => {
    // the loading and welcome screens replace the frame without an exit animation
    if (!isReady || !isOpen) {
      isExiting.current = false;
      shownAt.current = null;
      animate(travel, 0, { duration: 0.5 });
    } else {
      drift();
    }
    if (!isOpen) setViewInfo(false);
    if (isOpen) {
      setSeenWelcome();
      setIsEntering(false);
    }
  }, [isReady, isOpen])

  const hovered = useHotspots(conditions, ref, {
    enabled: isOpen,
    shownAt,
    onTrigger: activate,
    onLeave: () => setViewInfo(false),
  });

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      if (e.key === 'ArrowLeft') navigate(-1);
      if (e.key === 'ArrowRight') navigate(1);
      if (e.key === 'i') setViewInfo((v) => !v);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  })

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
      onClick={(e) => {
        const zone = conditions.findIndex((c) => c({ x: e.clientX, y: e.clientY }));
        activate(zone);
      }}
    >
      <Tunnel travel={travel} />
      {isReady ? (
        <AnimatePresence mode="wait" onExitComplete={onExitComplete}>
          <Frame
            key={piece.tokenId}
            script={piece.script}
            tokenData={{ hash: piece.hash, tokenId: piece.tokenId }}
            scriptInfo={piece.scriptInfo}
            viewInfo={viewInfo}
            projectDetails={piece.projectDetails}
            onReady={onArtReady}
            onShown={() => { shownAt.current = Date.now(); }}
          />
        </AnimatePresence>
      ) : <Loading />}
      <div css={styles.hint(hovered === BACK && index > 0, 'left')}>←</div>
      <div css={styles.hint(hovered === FORWARD && index < data.length - 1, 'right')}>→</div>
      <div css={styles.hint(hovered === INFO && !viewInfo, 'corner')}>i</div>
    </motion.div>
  )
};

export default Gallery;
