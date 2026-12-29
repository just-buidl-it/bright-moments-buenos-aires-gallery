import React, { useCallback, useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { debounce, min, max } from 'lodash';
import { Welcome, Loading, Frame, Info } from '../components'
import useHotspots from '../hooks/useHotspots'
import useFullScreen from '../hooks/useFullscreen';
import { useGalleryContext } from '../context';
import useCollection from '../hooks/useCollection';
import styles from './styles';

const sensitivityZone = 50;

const conditions = [
  // info
  ({ x, y }) => x > window.innerWidth - sensitivityZone && y > window.innerHeight - sensitivityZone,
  // back
  ({ x }) => x < sensitivityZone,
  // forward
  ({ x }) => x > window.innerWidth - sensitivityZone,
]

const Gallery: React.FC = () => {
  const ref = useRef(null)
  const [zone, setZone] = useState();
  const [viewInfo, setViewInfo] = useState(false);
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');
  const [seenWelcome, isMobile, isSmall] = useGalleryContext(['seenWelcome', 'isMobile', 'isSmall']);
  const [index, setIndex] = useState(0);
  const { data } = useCollection();
  const piece = data[index];
  const isReady = Boolean(piece.scriptInfo && piece.hash && piece.script);

  // AnimatePresence freezes if the piece changes again mid-exit, so ignore navigation until it finishes
  const isExiting = useRef(false);

  const navigate = (newDirection: 'forward' | 'backward') => {
    const nextIndex = newDirection === 'forward'
      ? min([index + 1, data.length - 1]) as number
      : max([index - 1, 0]) as number;
    if (isExiting.current || nextIndex === index) return;
    isExiting.current = isReady;
    // set direction first so exit animation is in the right direction
    setDirection(newDirection);
    setTimeout(() => setIndex(nextIndex), 5);
  }

  useEffect(() => {
    // the loading screen replaces the frame without an exit animation
    if (!isReady) isExiting.current = false;
  }, [isReady])

  useEffect(() => {
    if (zone === 1) {
      navigate('backward');
    } else if (zone == 2) {
      navigate('forward');
    }
    if (zone == 0) {
      // details
      setViewInfo(true);
    } else {
      setViewInfo(false);
    }
  }, [zone])

  const { requestFullScreen, fullscreen } = useFullScreen(ref);
  useHotspots(conditions, setZone, ref);
  // fullscreen && 
  // if ( seenWelcome && !isMobile && !isSmall) {
    return (
      <div
        ref={ref}
        css={styles.container} onClick={requestFullScreen}
      >
        {isReady ? (
          <AnimatePresence initial={false} mode="wait" onExitComplete={() => { isExiting.current = false; }}>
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
      </div>
    )
  // }
  // return <Welcome />
};

// better mouse movements
// blocking mouse movements?
// context
export default Gallery;
