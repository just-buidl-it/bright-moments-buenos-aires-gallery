import { css } from '@emotion/react'

const styles = {
  container: css`
    display: flex;
    flex: 1;
    flex-direction: column;
    height: 100vh;
    background-color: #000;
    @keyframes fadeOut {
      0% {
        opacity: 1;
      }
      100% {
        opacity: 0;
      }
    }
    
    @-moz-keyframes fadeOut {
      0% {
        opacity: 1;
      }
      100% {
        opacity: 0;
      }
    }
    
    @-webkit-keyframes fadeOut {
      0% {
        opacity: 1;
      }
      100% {
        opacity: 0;
      }
    }
  `,
  fadeOut: (fadeOut: boolean) => css`
    animation: ${fadeOut && 'fadeOut ease 15s'};
    animation-fill-mode: forwards;
  `,
  text: css`
    text-align: center;
    color: #fff;
    font-family: 'Fragment Mono', monospace
  `
}

export default styles;
