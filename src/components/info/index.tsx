import React from 'react';
import { motion } from "framer-motion"
import styles from './styles';

const Info = ({ data }) => (
  <motion.div
    css={styles.container}
    initial={{ scale: 0 }}
    animate={{ scale: 1 }}
    exit={{ scale: 0 }}
    transition={{ duration: 1.2 }}
  >
    <motion.h3 css={styles.text}>{data}</motion.h3>
  </motion.div>
)

export default Info
