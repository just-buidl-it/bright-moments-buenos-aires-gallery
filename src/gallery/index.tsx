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

  useEffect(() => {
    if (zone === 1) {
      // set direction first so exit animation is in the right direction
      setDirection('backward');
      setTimeout(() => setIndex(max([index - 1, 0]) as number), 5);
    } else if (zone == 2) {
      setDirection('forward');
      setTimeout(() => setIndex(min([index + 1, 10]) as number), 5);
    }
    if (zone == 0) {
      // details
      setViewInfo(true);
    } else {
      setViewInfo(false);
    }
  }, [zone])

  const { data, isError, isLoading } = useCollection();
  const { requestFullScreen, fullscreen } = useFullScreen(ref);
  console.log(data)
  useHotspots(conditions, setZone, ref);
  // fullscreen && 
  // console.log({ viewInfo, index })
  // console.log(data[index].projectDetails)
  // if ( seenWelcome && !isMobile && !isSmall) {
    return (
      <div
        ref={ref}
        css={styles.container} onClick={requestFullScreen}
      >
        {/* {!isLoading && !isError ? */}
          {/* // <AnimatePresence initial={false} mode="wait"> */}
            <Frame
              direction={direction}
              key={data[0].tokenId}
              script={data[0].script}
              tokenData={{ hash: data[0].hash, tokenId: data[0].tokenId }} 
              scriptInfo={data[0].scriptInfo} 
              viewInfo={viewInfo} 
              projectDetails={data[0].projectDetails} 
            />
          {/* // </AnimatePresence> : <Loading />} */}
      </div>
    )
  // }
  // return <Welcome />
};

// better mouse movements
// blocking mouse movements?
// context
export default Gallery;
