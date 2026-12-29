import { css } from '@emotion/react'

const styles = {
  container: css`
    position: absolute;
    inset: 0;
    pointer-events: none;
  `,
  box: css`
    box-sizing: border-box;
    height: 500px;
    width: 250px;
    border: 2px solid white;
    position: absolute;
    top: calc(50% - 250px);
    left: calc(50% - 125px);
  `,
}

export default styles;
