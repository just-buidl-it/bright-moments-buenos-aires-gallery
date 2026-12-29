import { css } from '@emotion/react'

const styles = {
  container: css`
    position: absolute;
    height: 100vh;
    width: 100vw;
  `,
  rectangle: css`
    height: 500px;
    width: 250px;
    border: 2px solid white;
    position: absolute;
    top: calc(50vh - 250px);
    left: calc(50vw - 125px);
  `
}

export default styles;
