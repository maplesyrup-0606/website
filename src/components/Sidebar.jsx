import { PROFILE, SECTIONS } from '../data/content';
import ThemeToggle from './ThemeToggle';
import styles from './Sidebar.module.css';

export default function Sidebar({ active }) {
  return (
    <header className={styles.sidebar}>
      <div>
        <h1 className={styles.name}>
          <a href="#top">{PROFILE.name}</a>
        </h1>
        <p className={styles.role}>{PROFILE.role}</p>
        <p className={styles.tagline}>{PROFILE.tagline}</p>

        <nav className={styles.nav} aria-label="Sections">
          <ol>
            {SECTIONS.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className={active === s.id ? styles.navActive : undefined}
                  aria-current={active === s.id ? 'true' : undefined}
                >
                  <span className={styles.navIndex}>{String(i + 1).padStart(2, '0')}</span>
                  <span className={styles.navRule} aria-hidden="true" />
                  <span>{s.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      <div className={styles.foot}>
        <div className={styles.docs}>
          {Object.values(PROFILE.documents).map((d) => (
            <a key={d.href} href={d.href} className={styles.docLink} target="_blank" rel="noreferrer">
              {d.label}
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
        <ul className={styles.links}>
          {PROFILE.links.map((l) => (
            <li key={l.href}>
              <a href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                {l.label}
              </a>
            </li>
          ))}
          <li className={styles.toggleItem}>
            <ThemeToggle />
          </li>
        </ul>
      </div>
    </header>
  );
}
