import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import Info from '../info';
import { getDimensions } from './helpers';
import buildTemplate from './templates';
import styles from './styles';

const INITIAL_DEFAULT = '150%';

const Frame = ({ scriptInfo, script, tokenData, direction, viewInfo, projectDetails }) => {
  let { height, width } = useMemo(() => getDimensions(scriptInfo?.aspectRatio, viewInfo), [scriptInfo?.aspectRatio, viewInfo])
  let initial = INITIAL_DEFAULT;
  let animateX = '-50%'
  let animateY = '-50%'
  let final = "-150%"
  let scale = 1;
  if (direction == 'backward') {
    initial = final
    final = "150%"
  }
  if (viewInfo) {
    scale = 0.75;
    if (height < width) {
      animateX = '-75%'
    } else {
      animateY = '-75%'
    }
  }
  console.log({ scriptInfo })
  return (
    <motion.div
      css={styles.container(height, width)}
      initial={{ x: initial, y: animateY }}
      animate={{ x: animateX, y: animateY, scale }}
      exit={{ x: final, y: animateY }}
      transition={{ duration: 3 }}
    >
      <iframe
        id="art-frame"
        key={tokenData}
        srcDoc={scriptInfo?.type && script ? buildTemplate(scriptInfo?.type, tokenData, script) : ''}
        css={styles.iframe(height, width)}

      />
      {viewInfo ? <Info key={`${tokenData.tokenId}-info`} data={projectDetails} />
        : null
      }
    </motion.div>
  )

}

export default Frame;
