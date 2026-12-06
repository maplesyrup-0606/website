import { PROJECTS } from '../data/content';
import Tags from './Tags';
import styles from './Projects.module.css';

// Projects with a slug open their own page; the rest link straight out.
export default function Projects() {
  return (
    <div className={styles.grid}>
      {PROJECTS.map((p) => {
        const internal = Boolean(p.slug);
        return (
          <a
            key={p.name}
            href={internal ? `/projects/${p.slug}/` : p.link}
            {...(internal ? { 'data-pixel-nav': '' } : { target: '_blank', rel: 'noreferrer' })}
            className={styles.card}
          >
            <div className={styles.cardHead}>
              <h3 className={styles.name}>{p.name}</h3>
              <span className={`${styles.arrow} ${internal ? styles.inward : ''}`} aria-hidden="true">
                {internal ? '→' : '↗'}
              </span>
            </div>
            <p className={styles.meta}>{p.role}</p>
            <p className={styles.desc}>{p.desc}</p>
            <Tags items={p.stack} />
          </a>
        );
      })}
    </div>
  );
}
