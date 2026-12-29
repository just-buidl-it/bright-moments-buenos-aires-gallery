import React from 'react';
import { motion } from 'framer-motion';
import { useGalleryContext } from '../../context';
import styles from './styles'

interface Props {
  onEnter: () => void,
  isLeaving: boolean,
  fadeOut: number, // seconds
}

const Welcome = ({ onEnter, isLeaving, fadeOut }: Props) => {
  const [seenWelcome] = useGalleryContext(['seenWelcome']);
  const [isMobile, isSmall] = useGalleryContext(['isMobile', 'isSmall']);

  if (isMobile || isSmall) {
    return <div css={styles.container}>
      {isMobile ? <>
        <h1 css={styles.text}>Looks like you are on your phone</h1>
        <p css={styles.text}>Come back when you have access to a larger screen.</p>
      </> :
        <>
          <h1 css={styles.text}>Your screen is too small</h1>
          <p css={styles.text}>You got a big screen?</p>
        </>}
    </div>
  }

  return (
    <motion.div
      css={styles.container}
      initial={{ opacity: 0 }}
      animate={{ opacity: isLeaving ? 0 : 1 }}
      // when coming back, wait for the window to finish leaving full screen
      transition={isLeaving
        ? { duration: fadeOut, ease: 'easeInOut' }
        : { duration: 1.2, delay: seenWelcome ? 0.5 : 0, ease: 'easeInOut' }}
    >
      {seenWelcome ? (
        <>
          <h1 css={styles.text}>The gallery is intended to be appreciated without distractions</h1>
        </>
      ) : (
        <>
          <h1 css={styles.text}>Welcome</h1>
          <p css={styles.text}>This gallery is designed for you to take your time.</p>
          <p css={styles.text}>It contains 10 pieces from the Bright Moments Buenos Aires Collection and a CryptoPatagonian.</p>
          <p css={styles.text}>Each one is a unique work of art algorithmically generated on Saturday November 4, 2023  and stored on the Ethereum block chain.</p>
          <p css={styles.text}>Please enjoy navigating the gallery and discovering my Bright Moment Buenos Aires collection</p>
        </>
      )}
      <button type="button" autoFocus css={styles.button} onClick={onEnter}>
        {seenWelcome ? 'Return to full screen' : 'Enter full screen'}
      </button>
      <p css={styles.controls}>
        Rest your mouse anywhere along the edge of the screen to turn to that part of the room, or use the arrow keys.{'\n'}
        Click a piece, or press i, to read about it.
      </p>
    </motion.div>
  )
}

export default Welcome;
