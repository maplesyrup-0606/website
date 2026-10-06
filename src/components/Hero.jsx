import { HERO } from '../data/content';
import Rich from './Rich';
import GestaltField from './GestaltField';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <div className={styles.hero}>
      <p className={styles.statement}>
        <Rich text={HERO.statement} />
      </p>
      <p className={styles.now}>
        <span className={styles.pulse} aria-hidden="true" />
        <span className={styles.nowLabel}>Now</span>
        {HERO.now}
      </p>
      <GestaltField />
    </div>
  );
}
