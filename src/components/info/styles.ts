import { css } from '@emotion/react'

const styles = {
  /* right half of the screen; long descriptions scroll */
  container: css`
    box-sizing: border-box;
    display: flex;
    width: 50%;
    height: 100%;
    padding: 50px;
    position: absolute;
    right: 0;
    top: 0;
    overflow-y: auto;
  `,
  text: css`
    /* auto margins center short text without cutting off the top of long text */
    margin: auto;
    max-width: 60ch;
    text-align: center;
    color: #fff;
    font-family: 'Fragment Mono', monospace;
    font-size: 14px;
    line-height: 1.4;
    white-space: pre-line;
    overflow-wrap: anywhere;
  `
}

export default styles;
