import { css } from '@emotion/react'

const styles = {
  container: css`
    height: 100%;
    width: 100%;
    position: absolute;
    top: 0;
    left: 0;
  `,
  art: css`
    height: 100%;
    width: 100%;
  `,
  iframe: (height: number, width: number) => css`
    height: ${height}px;
    width: ${width}px;
    border: none;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    /* let the gallery see mouse movement over the art */
    pointer-events: none;
  `,
};

export default styles;
