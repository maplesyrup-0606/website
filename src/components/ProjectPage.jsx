import { useEffect } from 'react';
import { PROFILE } from '../data/content';
import Tags from './Tags';
import ThemeToggle from './ThemeToggle';
import styles from './ProjectPage.module.css';

// The page behind a project card: what it is, what's interesting about it, and screenshots.
export default function ProjectPage({ project }) {
  useEffect(() => {
    document.title = project ? `${project.name} · ${PROFILE.name}` : `Not found · ${PROFILE.name}`;
  }, [project]);

  return (
    <div className={styles.page}>
      <header className={styles.top}>
        <a href="/#projects" className={styles.back} data-pixel-nav="">
          <span aria-hidden="true">← </span>
          {PROFILE.name}
        </a>
        <ThemeToggle />
      </header>

      {project ? <Body project={project} /> : <NotFound />}
    </div>
  );
}

function Body({ project }) {
  const { name, role, logo, desc, motivation, about = [], highlights = [], stack, link, site, screenshots = [] } = project;

  return (
    <main className={styles.main}>
      <p className={styles.role}>{role}</p>
      <div className={styles.titleRow}>
        {logo && <img src={logo} alt="" className={styles.logo} width="64" height="64" />}
        <h1 className={styles.name}>{name}</h1>
      </div>
      <p className={styles.lead}>{desc}</p>
      <div className={styles.meta}>
        <Tags items={stack} />
        <div className={styles.links}>
          {site && (
            <a href={site} target="_blank" rel="noreferrer" className={styles.source}>
              {new URL(site).hostname}
              <span aria-hidden="true"> ↗</span>
            </a>
          )}
          {link && (
            <a href={link} target="_blank" rel="noreferrer" className={styles.source}>
              View on GitHub<span aria-hidden="true"> ↗</span>
            </a>
          )}
        </div>
      </div>

      {screenshots.length > 0 && (
        <section className={styles.shots} aria-label="Screenshots">
          {screenshots.map((s) => (
            <figure key={s.src} className={styles.shot}>
              <img src={s.src} alt={s.alt} loading="lazy" />
              {s.caption && <figcaption>{s.caption}</figcaption>}
            </figure>
          ))}
        </section>
      )}

      {motivation && (
        <section className={styles.block} aria-labelledby="why-title">
          <h2 id="why-title" className={styles.heading}>Why I built it</h2>
          <p className={styles.para}>{motivation}</p>
        </section>
      )}

      {about.length > 0 && (
        <section className={styles.block} aria-labelledby="about-title">
          <h2 id="about-title" className={styles.heading}>About</h2>
          {about.map((para) => (
            <p key={para} className={styles.para}>{para}</p>
          ))}
        </section>
      )}

      {highlights.length > 0 && (
        <section className={styles.block} aria-labelledby="highlights-title">
          <h2 id="highlights-title" className={styles.heading}>Highlights</h2>
          <ul className={styles.list}>
            {highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}

function NotFound() {
  return (
    <main className={styles.main}>
      <h1 className={styles.name}>Project not found</h1>
      <p className={styles.lead}>
        That project doesn't have a page. <a href="/#projects" className={styles.source}>See all projects</a>.
      </p>
    </main>
  );
}
