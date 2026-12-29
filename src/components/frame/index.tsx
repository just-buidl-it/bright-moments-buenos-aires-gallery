import React, { useEffect, useMemo, useRef } from 'react';
import { animate, motion, MotionValue, useMotionValue, useTransform } from 'framer-motion';
import { getDimensions, getInfoScale } from './helpers';
import buildTemplate from './templates';
import { angleBetween, ART_FADE_IN, artOpacity, wallTransform } from '../../config/room';
import { ART_READY } from '../../config/artReady';
import styles from './styles';

const READY_TIMEOUT = 45000;

interface Props {
  scriptInfo: { type: string, aspectRatio?: string | number },
  script: string,
  tokenData: { hash: string, tokenId: string },
  angle: number,
  yaw: MotionValue<number>,
  windowSize: { height: number, width: number },
  viewInfo: boolean,
  onReady: () => void,
}

const Frame = ({ scriptInfo, script, tokenData, angle, yaw, windowSize, viewInfo, onReady }: Props) => {
  const iframe = useRef<HTMLIFrameElement>(null);
  const latestOnReady = useRef(onReady);
  latestOnReady.current = onReady;
  const { height, width } = useMemo(() => getDimensions(windowSize, scriptInfo.aspectRatio), [windowSize, scriptInfo.aspectRatio])

  const loaded = useMotionValue(0);
  const transform = useTransform([yaw, loaded], ([y, l]: number[]) => (
    l > 0 ? wallTransform(angleBetween(y, angle), windowSize.width) : 'none'
  ));
  const opacity = useTransform([yaw, loaded], ([y, l]: number[]) => l * artOpacity(angleBetween(y, angle)));
  const visibility = useTransform([opacity, loaded], ([o, l]: number[]) => (o > 0 || l === 0 ? 'visible' : 'hidden'));

  useEffect(() => {
    let isReady = false;
    const ready = () => {
      if (isReady) return;
      isReady = true;
      animate(loaded, 1, ART_FADE_IN);
      latestOnReady.current();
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
  }, [loaded])

  return (
    <motion.div css={styles.container} style={{ transform, opacity, visibility }}>
      <motion.div
        css={styles.art}
        initial={false}
        animate={viewInfo ? { x: '-25%', scale: getInfoScale(windowSize.width, width) } : { x: '0%', scale: 1 }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
      >
        <iframe
          ref={iframe}
          id={`art-${tokenData.tokenId}`}
          title="Artwork"
          // the scripts come from the chain: keep them away from the gallery page, and let browsers
          // run them in their own process so slow ones don't freeze it
          sandbox="allow-scripts"
          // restart the art when its size changes, as not every script handles resizing
          key={`${Math.round(width)}x${Math.round(height)}`}
          srcDoc={buildTemplate(scriptInfo.type, tokenData, script)}
          css={styles.iframe(height, width)}
        />
      </motion.div>
    </motion.div>
  )
}

export default Frame;
