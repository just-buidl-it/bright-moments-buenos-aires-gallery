import React from 'react';
import { motion, MotionValue, useTransform } from 'framer-motion';
import { angleBetween, wallOpacity, wallTransform } from '../../config/room';
import { getDimensions } from '../frame/helpers';
import styles from './styles';

interface OnWallProps {
  angle: number,
  yaw: MotionValue<number>,
  windowWidth: number,
  children: React.ReactNode,
}

const OnWall = ({ angle, yaw, windowWidth, children }: OnWallProps) => {
  const transform = useTransform(yaw, (y) => wallTransform(angleBetween(y, angle), windowWidth));
  const opacity = useTransform(yaw, (y) => wallOpacity(angleBetween(y, angle)));
  // things behind the visitor would otherwise be drawn in front of them
  const visibility = useTransform(opacity, (o) => (o > 0 ? 'visible' : 'hidden'));
  return <motion.div css={styles.onWall} style={{ transform, opacity, visibility }}>{children}</motion.div>
}

interface Props {
  aspectRatios: (string | number | undefined)[],
  facing: number,
  yaw: MotionValue<number>,
  opacity: MotionValue<number>,
  windowSize: { height: number, width: number },
}

// The wall of the round room, with an empty frame in the shape of each piece.
// Shown while turning, and while waiting for art
const Room = ({ aspectRatios, facing, yaw, opacity, windowSize }: Props) => {
  const step = 360 / aspectRatios.length;
  return (
    <motion.div css={styles.room} style={{ opacity }}>
      {aspectRatios.map((aspectRatio, index) => {
        const { height, width } = getDimensions(windowSize, aspectRatio);
        return (
          <React.Fragment key={index}>
            <OnWall angle={index * step} yaw={yaw} windowWidth={windowSize.width}>
              <div css={styles.frame(index === facing)} style={{ height, width }} />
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
