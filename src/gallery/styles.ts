import { css } from '@emotion/react'

const positions = {
  left: 'left: 24px; top: 50%;',
  right: 'right: 24px; top: 50%;',
  corner: 'right: 24px; bottom: 24px;',
}

const styles = {
  container: css`
    background-color: #000000;
    height: 100vh;
    width: 100vw;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    overflow: hidden;
  `,
  hint: (visible: boolean, position: keyof typeof positions) => css`
    position: absolute;
    ${positions[position]}
    width: 48px;
    height: 48px;
    line-height: 48px;
    ${position === 'corner' ? '' : 'margin-top: -24px;'}
    border-radius: 50%;
    text-align: center;
    font-family: 'Fragment Mono', monospace;
    font-size: 20px;
    color: #fff;
    background: rgba(0, 0, 0, 0.6);
    opacity: ${visible ? 1 : 0};
    transition: opacity 0.3s;
    pointer-events: none;
  `,
};

export default styles;
