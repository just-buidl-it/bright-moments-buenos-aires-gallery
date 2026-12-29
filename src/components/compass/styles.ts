import { css } from '@emotion/react'

const getOpacity = (isFacing: boolean, isPointedAt: boolean) => {
  if (isPointedAt) return 1;
  return isFacing ? 0.7 : 0.4;
}

const styles = {
  compass: (visible: boolean) => css`
    position: absolute;
    inset: 0;
    opacity: ${visible ? 1 : 0};
    transition: opacity 0.8s;
    pointer-events: none;
  `,
  glow: (hue: string, isOnSide: boolean, isFacing: boolean, isPointedAt: boolean) => css`
    position: absolute;
    width: ${isOnSide ? '9vw' : '24vw'};
    height: ${isOnSide ? '32vh' : '15vh'};
    background: radial-gradient(closest-side, ${hue}, ${hue}66 45%, transparent);
    opacity: ${getOpacity(isFacing, isPointedAt)};
    transform: translate(-50%, -50%) scale(${isPointedAt ? 1.4 : 1});
    transition: transform 0.5s ease-out, opacity 0.5s ease-out;
  `,
};

export default styles;
