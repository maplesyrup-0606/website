import { ABOUT } from '../data/content';
import Rich from './Rich';
import styles from './About.module.css';

function PhotoGrid({ photos, shape }) {
  return (
    <ul className={`${styles.grid} ${styles[shape]}`}>
      {photos.map((p) => (
        <li key={p.src} className={styles.tile}>
          <img src={p.src} alt={p.alt} width="720" height="960" loading="lazy" />
          <span className={styles.caption}>{p.caption}</span>
        </li>
      ))}
    </ul>
  );
}

export default function About() {
  const { offClock } = ABOUT;
  return (
    <div className={styles.about}>
      <div className={styles.prose}>
        {ABOUT.paragraphs.map((p) => (
          <p key={p}>
            <Rich text={p} />
          </p>
        ))}
      </div>

      <div className={styles.offClock}>
        <h3 className={styles.offClockTitle}>Off the clock</h3>
        <p className={styles.offClockText}>{offClock.text}</p>
        <PhotoGrid photos={offClock.activities} shape="tall" />
        <PhotoGrid photos={offClock.cats} shape="square" />
        <p className={styles.footnote}>{offClock.footnote}</p>
      </div>
    </div>
  );
}
