import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useIsPresent } from 'framer-motion';
import Info from '../info';
import useWindowSize from '../../hooks/useWindowSize';
import { getDimensions, getInfoScale } from './helpers';
import buildTemplate from './templates';
import { ART_IN, ART_OUT } from '../../config/transitions';
import { ART_READY } from '../../config/artReady';
import styles from './styles';

const READY_TIMEOUT = 45000;

const Frame = ({ scriptInfo, script, tokenData, viewInfo, projectDetails, onReady, onShown }) => {
  const isPresent = useIsPresent();
  const iframe = useRef<HTMLIFrameElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (isLoaded) return undefined;
    const ready = () => {
      setIsLoaded(true);
      onReady();
    }
    const onMessage = (e: MessageEvent) => {
      if (e.data === ART_READY && e.source === iframe.current?.contentWindow) ready();
    }
    const timeout = setTimeout(ready, READY_TIMEOUT);
    window.addEventListener('message', onMessage);
    return () => {
      clearTimeout(timeout);
      window.removeEventListener('message', onMessage);
    }
  }, [isLoaded])

  const windowSize = useWindowSize();
  const { height, width } = useMemo(() => getDimensions(windowSize, scriptInfo?.aspectRatio), [windowSize, scriptInfo?.aspectRatio])
  return (
    <motion.div
      css={styles.container}
      initial={{ scale: 0.05, opacity: 0 }}
      animate={isLoaded ? { scale: 1, opacity: 1, transition: ART_IN } : undefined}
      exit={{ scale: 0.05, opacity: 0, transition: ART_OUT }}
      onAnimationComplete={() => {
        if (isLoaded && isPresent) onShown();
      }}
    >
      <motion.div
        css={styles.art}
        initial={false}
        animate={viewInfo ? { x: '-25%', scale: getInfoScale(windowSize.width, width) } : { x: '0%', scale: 1 }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
      >
        <iframe
          ref={iframe}
          id="art-frame"
          title="Artwork"
          sandbox="allow-scripts"
          // restart the art when its size changes, as not every script handles resizing
          key={`${tokenData.tokenId}-${Math.round(width)}x${Math.round(height)}`}
          srcDoc={scriptInfo?.type && script ? buildTemplate(scriptInfo.type, tokenData, script) : ''}
          css={styles.iframe(height, width)}
        />
      </motion.div>
      {viewInfo ? <Info key={`${tokenData.tokenId}-info`} data={projectDetails} /> : null}
    </motion.div>
  )
}

export default Frame;
