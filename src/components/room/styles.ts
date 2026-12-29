import { css, keyframes } from '@emotion/react'

const breathe = keyframes`
  from { opacity: 1; }
  to { opacity: 0.35; }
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
  frame: (isFacing: boolean) => css`
    box-sizing: border-box;
    border: 2px solid white;
    animation: ${isFacing ? css`${breathe} 1.6s ease-in-out infinite alternate` : 'none'};
  `,
  /* where two panels of the wall meet */
  seam: css`
    width: 1px;
    height: 200%;
    flex-shrink: 0;
    background: rgba(255, 255, 255, 0.35);
  `,
}

export default styles;
