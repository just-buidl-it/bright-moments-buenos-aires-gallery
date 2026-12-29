import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { clamp } from 'lodash';
import { Welcome, Loading, Frame } from '../components'
import useHotspots from '../hooks/useHotspots'
import useFullScreen from '../hooks/useFullscreen';
import { useGalleryContext } from '../context';
import useCollection from '../hooks/useCollection';
import styles from './styles';

const INFO = 0;
const BACK = 1;
const FORWARD = 2;

const EDGE = 0.1; // share of the window width
const CORNER = 120; // px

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
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');
  const [isMobile, isSmall] = useGalleryContext(['isMobile', 'isSmall']);
  const [setSeenWelcome] = useGalleryContext(['setSeenWelcome']);
  const [index, setIndex] = useState(0);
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

  const showTarget = () => {
    if (isExiting.current || target.current === shown.current) return;
    isExiting.current = isOpen && isReady;
    // set direction first so exit animation is in the right direction
    setDirection(target.current > shown.current ? 'forward' : 'backward');
    setTimeout(() => {
      shown.current = target.current;
      setIndex(target.current);
    }, 5);
  }

  const navigate = (step: 1 | -1) => {
    target.current = clamp(target.current + step, 0, data.length - 1);
    setViewInfo(false);
    showTarget();
  }

  const onExitComplete = () => {
    isExiting.current = false;
    // let the next piece mount before moving on from it
    setTimeout(showTarget, 50);
  }

  const activate = (zone?: number) => {
    if (zone === INFO) setViewInfo(true);
    if (zone === BACK) navigate(-1);
    if (zone === FORWARD) navigate(1);
  }

  useEffect(() => {
    // the loading and welcome screens replace the frame without an exit animation
    if (!isReady || !isOpen) isExiting.current = false;
    if (!isOpen) setViewInfo(false);
    if (isOpen) setSeenWelcome();
  }, [isReady, isOpen])

  const hovered = useHotspots(conditions, ref, {
    enabled: isOpen,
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

  if (!isOpen) return <Welcome onEnter={requestFullScreen} />

  return (
    <div
      ref={ref}
      css={styles.container}
      onClick={(e) => {
        const zone = conditions.findIndex((c) => c({ x: e.clientX, y: e.clientY }));
        activate(zone);
      }}
    >
      {isReady ? (
        <AnimatePresence initial={false} mode="wait" onExitComplete={onExitComplete}>
          <Frame
            direction={direction}
            key={piece.tokenId}
            script={piece.script}
            tokenData={{ hash: piece.hash, tokenId: piece.tokenId }}
            scriptInfo={piece.scriptInfo}
            viewInfo={viewInfo}
            projectDetails={piece.projectDetails}
          />
        </AnimatePresence>
      ) : <Loading />}
      <div css={styles.hint(hovered === BACK && index > 0, 'left')}>←</div>
      <div css={styles.hint(hovered === FORWARD && index < data.length - 1, 'right')}>→</div>
      <div css={styles.hint(hovered === INFO && !viewInfo, 'corner')}>i</div>
    </div>
  )
};

export default Gallery;
