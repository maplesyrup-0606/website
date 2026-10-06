import { RECOGNITION } from '../data/content';
import styles from './Recognition.module.css';

export default function Recognition() {
  return (
    <ul className={styles.list}>
      {RECOGNITION.map((r) => (
        <li key={r.name} className={styles.item}>
          <span className={styles.year}>{r.year}</span>
          {r.name}
        </li>
      ))}
    </ul>
  );
}
