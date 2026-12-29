import React from 'react';
import { AnimatePresence, motion, MotionValue, useTransform } from 'framer-motion';
import { angleBetween, wallOpacity, wallTransform } from '../../config/room';
import { getDimensions } from '../frame/helpers';
import styles, { DEPTH_COUNT } from './styles';

interface OnWallProps {
  angle: number,
  yaw: MotionValue<number>,
  windowWidth: number,
  children: React.ReactNode,
}

const OnWall = ({ angle, yaw, windowWidth, children }: OnWallProps) => {
  const transform = useTransform(yaw, (y) => wallTransform(angleBetween(y, angle), windowWidth));
  const opacity = useTransform(yaw, (y) => wallOpacity(angleBetween(y, angle)));
  const visibility = useTransform(opacity, (o) => (o > 0 ? 'visible' : 'hidden'));
  return <motion.div css={styles.onWall} style={{ transform, opacity, visibility }}>{children}</motion.div>
}

const Depths = () => (
  <motion.div
    css={styles.depths}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1, transition: { delay: 1.8, duration: 1.2 } }}
    exit={{ opacity: 0, transition: { duration: 0.4 } }}
  >
    {Array.from({ length: DEPTH_COUNT }, (_, index) => <div key={index} css={styles.depth(index)} />)}
  </motion.div>
)

interface Props {
  aspectRatios: (string | number | undefined)[],
  waitingFor?: number,
  yaw: MotionValue<number>,
  opacity: MotionValue<number>,
  windowSize: { height: number, width: number },
}

const Room = ({ aspectRatios, waitingFor, yaw, opacity, windowSize }: Props) => {
  const step = 360 / aspectRatios.length;
  return (
    <motion.div css={styles.room} style={{ opacity }}>
      {aspectRatios.map((aspectRatio, index) => {
        const { height, width } = getDimensions(windowSize, aspectRatio);
        return (
          <React.Fragment key={index}>
            <OnWall angle={index * step} yaw={yaw} windowWidth={windowSize.width}>
              <div css={styles.frame} style={{ height, width }}>
                <AnimatePresence>
                  {index === waitingFor ? <Depths /> : null}
                </AnimatePresence>
              </div>
            </OnWall>
            <OnWall angle={(index + 0.5) * step} yaw={yaw} windowWidth={windowSize.width}>
              <div css={styles.seam} />
            </OnWall>
          </React.Fragment>
        )
      })}
    </motion.div>
  )
}

export default Room;
