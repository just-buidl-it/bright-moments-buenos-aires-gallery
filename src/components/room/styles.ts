import { css, keyframes } from '@emotion/react'

export const DEPTH_COUNT = 7;
const DEPTH_TIME = 10;
const DEPTH_DELAY = 1.8;

const appear = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`

const recede = keyframes`
  0% { transform: scale(1); opacity: 0; }
  12% { opacity: 0.8; }
  25% { transform: scale(0.473); }
  50% { transform: scale(0.224); }
  75% { transform: scale(0.106); opacity: 0.5; }
  100% { transform: scale(0.05); opacity: 0; }
`

const styles = {
  room: css`
    position: absolute;
    inset: 0;
    pointer-events: none;
  `,
  onWall: css`
    position: absolute;
    inset: 0;
    display: flex;
    justify-content: center;
    align-items: center;
  `,
  frame: css`
    box-sizing: border-box;
    position: relative;
    border: 2px solid white;
  `,
  depths: css`
    position: absolute;
    inset: 0;
    animation: ${appear} 1.2s ease-in-out ${DEPTH_DELAY}s both;
  `,
  depth: (index: number) => css`
    box-sizing: border-box;
    position: absolute;
    inset: 0;
    border: 2px solid white;
    animation: ${recede} ${DEPTH_TIME}s linear ${(-index * DEPTH_TIME) / DEPTH_COUNT}s infinite;
  `,
  seam: css`
    width: 1px;
    height: 200%;
    flex-shrink: 0;
    background: rgba(255, 255, 255, 0.35);
  `,
}

export default styles;
