import React, { useRef, useEffect, useState } from 'react';
import { useGalleryContext } from '../../context';
import styles from './styles'

const Welcome = () => {
  const ref = useRef(null);
  const [fadeOut, setFadeOut] = useState(false)
  const [setSeenWelcome, isMobile, isSmall] = useGalleryContext(['setSeenWelcome', 'isMobile', 'isSmall']);

  useEffect(() => {
    setTimeout(() => {
      setFadeOut(true);
    }, 5000)
    setTimeout(() => {
      setSeenWelcome()
    }, 5001)
  }, [])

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
    <div ref={ref} css={styles.container}>
      <div css={styles.fadeOut(fadeOut)}>
        <h1 css={styles.text}>Welcome</h1>
        <p css={styles.text}>This gallery is designed for you to take your time.</p>
        <p css={styles.text}>It contains 10 pieces from the Bright Moments Buenos Aires Collection.</p>
        <p css={styles.text}>Each one is a unique work of art algorithmically generated on Saturday November 4, 2023  and stored on the Ethereum block chain.</p>
        <p css={styles.text}>Please enjoy navigating the gallery and discovering my Bright Moment Buenos Aires collection</p>
      </div>
    </div>
  )
}

export default Welcome;
