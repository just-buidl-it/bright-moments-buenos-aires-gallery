import { css } from '@emotion/react'

const styles = {
  compass: (visible: boolean) => css`
    position: absolute;
    inset: 20px;
    opacity: ${visible ? 1 : 0};
    transition: opacity 0.5s;
    pointer-events: none;
  `,
  dot: (isFacing: boolean, isPointedAt: boolean) => css`
    box-sizing: border-box;
    position: absolute;
    width: 10px;
    height: 10px;
    margin: -5px;
    border: 1px solid #fff;
    border-radius: 50%;
    background: ${isFacing ? '#fff' : '#000'};
    opacity: ${isFacing || isPointedAt ? 1 : 0.5};
    transform: scale(${isPointedAt ? 1.8 : 1});
    transition: transform 0.2s, opacity 0.2s, background 0.6s;
  `,
};

export default styles;
