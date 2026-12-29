import React from 'react';
import { HUES } from '../../config/room';
import styles from './styles';

interface Props {
  count: number,
  facing: number,
  pointedAt?: number,
  visible: boolean,
}

const Compass = ({ count, facing, pointedAt, visible }: Props) => (
  <div css={styles.compass(visible)}>
    {Array.from({ length: count }, (_, index) => {
      const angle = (index * 2 * Math.PI) / count;
      const x = Math.sin(angle);
      const y = -Math.cos(angle);
      const edge = Math.max(Math.abs(x), Math.abs(y));
      return (
        <div
          key={index}
          css={styles.glow(HUES[index % HUES.length], Math.abs(x) > Math.abs(y), index === facing, index === pointedAt)}
          style={{ left: `${50 + (x / edge) * 50}%`, top: `${50 + (y / edge) * 50}%` }}
        />
      )
    })}
  </div>
)

export default Compass;
