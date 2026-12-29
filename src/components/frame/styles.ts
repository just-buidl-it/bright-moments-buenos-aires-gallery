import { css } from '@emotion/react'
// display: flex;
// border: none;
// position: absolute;
// top: 50%;
// left: 50%;
// transform: translate(-50%, -50%);
const styles = {
  container: (height: number, width: number) => css`
    height: 100%;
    width: 100%;
    position: absolute;
    top: 50%;
    left: 50%;
  `,
  iframe: (height: number, width: number) => css`
  height: ${height}px;
  width: ${width}px;
  display: flex;
  border: none;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  /* let the gallery see mouse movement over the art */
  pointer-events: none;
`,
  spinner: css`
    display: absolute;
  `
};

export default styles;