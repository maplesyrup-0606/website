import { PROJECTS } from '../data/content';
import Tags from './Tags';
import styles from './Projects.module.css';

export default function Projects() {
  return (
    <div className={styles.grid}>
      {PROJECTS.map((p) => (
        <a key={p.name} href={p.link} target="_blank" rel="noreferrer" className={styles.card}>
          <div className={styles.cardHead}>
            <h3 className={styles.name}>{p.name}</h3>
            <span className={styles.arrow} aria-hidden="true">↗</span>
          </div>
          <p className={styles.meta}>{p.role}</p>
          <p className={styles.desc}>{p.desc}</p>
          <Tags items={p.stack} />
        </a>
      ))}
    </div>
  );
}
