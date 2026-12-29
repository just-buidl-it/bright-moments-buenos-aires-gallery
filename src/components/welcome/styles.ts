import { css } from '@emotion/react'

const text = css`
  text-align: center;
  color: #fff;
  font-family: 'Fragment Mono', monospace;
`

const styles = {
  container: css`
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    padding: 24px;
    background-color: #000;
  `,
  text,
  button: css`
    margin: 32px 0;
    padding: 14px 28px;
    border: 1px solid #fff;
    background: none;
    color: #fff;
    font-family: 'Fragment Mono', monospace;
    font-size: 16px;
    cursor: pointer;
    &:hover, &:focus-visible {
      background: #fff;
      color: #000;
      outline: none;
    }
  `,
  controls: css`
    ${text}
    font-size: 13px;
    line-height: 1.6;
    color: #aaa;
    white-space: pre-line;
  `,
}

export default styles;
