import { useEffect, useState } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';
import 'yet-another-react-lightbox/styles.css';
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
  const [open, setOpen] = useState(-1);
  const { name, role, logo, desc, motivation, about = [], highlights = [], stack, link, site, device, screenshots = [] } = project;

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
        <section className={`${styles.shots} ${device === 'phone' ? styles.phones : ''}`} aria-label="Screenshots">
          {screenshots.map((s, i) => (
            <figure key={s.src} className={styles.shot}>
              <button type="button" className={styles.zoom} onClick={() => setOpen(i)} aria-label={`Enlarge: ${s.alt}`}>
                <img src={s.src} alt={s.alt} loading="lazy" />
              </button>
              {s.caption && (
                <figcaption>
                  {s.caption} <span className={styles.hint}>Click to enlarge.</span>
                </figcaption>
              )}
            </figure>
          ))}
          <Lightbox
            open={open >= 0}
            index={Math.max(open, 0)}
            close={() => setOpen(-1)}
            slides={screenshots.map((s) => ({ src: s.src, alt: s.alt }))}
            plugins={[Zoom]}
            zoom={{ maxZoomPixelRatio: 2, scrollToZoom: true }}
            carousel={{ finite: true }}
            render={screenshots.length < 2 ? { buttonPrev: () => null, buttonNext: () => null } : undefined}
          />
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
