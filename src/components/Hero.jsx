import { HERO } from '../data/content';
import Rich from './Rich';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <div className={styles.hero}>
      <p className={styles.statement}>
        <Rich text={HERO.statement} />
      </p>
    </div>
  );
}
