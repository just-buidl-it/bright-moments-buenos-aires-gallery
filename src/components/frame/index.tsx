import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import Info from '../info';
import useWindowSize from '../../hooks/useWindowSize';
import { getDimensions, getInfoScale } from './helpers';
import buildTemplate from './templates';
import styles from './styles';

const Frame = ({ scriptInfo, script, tokenData, direction, viewInfo, projectDetails }) => {
  const windowSize = useWindowSize();
  const { height, width } = useMemo(() => getDimensions(windowSize, scriptInfo?.aspectRatio), [windowSize, scriptInfo?.aspectRatio])
  const isBackward = direction === 'backward';
  return (
    <motion.div
      css={styles.container}
      initial={{ x: isBackward ? '-150%' : '150%', y: '-50%' }}
      animate={{ x: '-50%', y: '-50%' }}
      exit={{ x: isBackward ? '150%' : '-150%', y: '-50%' }}
      transition={{ duration: 1.2, ease: 'easeInOut' }}
    >
      <motion.div
        css={styles.art}
        initial={false}
        animate={viewInfo ? { x: '-25%', scale: getInfoScale(windowSize.width, width) } : { x: '0%', scale: 1 }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
      >
        <iframe
          id="art-frame"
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
