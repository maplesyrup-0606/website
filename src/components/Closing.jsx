import { PROFILE } from '../data/content';
import styles from './Closing.module.css';

export default function Closing() {
  const { resume, cv } = PROFILE.documents;
  return (
    <div className={styles.closing}>
      <p className={styles.line}>Want the full picture?</p>
      <p className={styles.sub}>
        The <a href={resume.href} target="_blank" rel="noreferrer">resume</a> has the engineering detail, and
        the <a href={cv.href} target="_blank" rel="noreferrer">academic CV</a> has the research. Or just say hi.
      </p>
      <a href={`mailto:${PROFILE.email}`} className={styles.email}>
        {PROFILE.email}
        <span aria-hidden="true"> →</span>
      </a>
    </div>
  );
}
