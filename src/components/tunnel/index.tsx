import React from 'react';
import { motion, MotionValue, useTransform } from 'framer-motion';
import styles from './styles';

const COUNT = 8;
const NEAREST = 1.8; // scale of a box as it reaches the viewer
const FARTHEST = 0.05;

const boxes = Array.from(Array(COUNT).keys());

const Box = ({ offset, travel }: { offset: number, travel: MotionValue<number> }) => {
  const depth = useTransform(travel, (t) => (((t + offset) % 1) + 1) % 1);
  const scale = useTransform(depth, (d) => NEAREST * (FARTHEST / NEAREST) ** d);
  const opacity = useTransform(depth, (d) => Math.sin(Math.PI * d));
  return <motion.div css={styles.box} style={{ scale, opacity }} />
}

const Tunnel = ({ travel }: { travel: MotionValue<number> }) => {
  const opacity = useTransform(travel, [0, 0.5], [0, 1]);
  return (
    <motion.div css={styles.container} style={{ opacity }}>
      {boxes.map((key) => <Box key={key} offset={key / COUNT} travel={travel} />)}
    </motion.div>
  )
}

export default Tunnel;
