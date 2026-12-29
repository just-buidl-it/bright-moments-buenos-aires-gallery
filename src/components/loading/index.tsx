import React from 'react';
import { motion } from "framer-motion"
import styles from './styles';

const portals = Array.from(Array(8).keys());

const Loading = ({ className }: { className?: string | undefined }) => (
  <motion.div
    css={styles.container}
    initial="hidden"
    animate="show"
  >
    {portals.map((key) => (
      <motion.div
        key={key}
        css={styles.rectangle}
        initial={{ opacity: 0, scale: 1 }}
        animate={{ opacity: 1, scale: 0.1 }}
        transition={{ duration: 15, repeat: Infinity, repeatType: 'loop', repeatDelay: 1.55, delay: 2 * key }}
      />

    ))}
  </motion.div>
)

export default Loading;
