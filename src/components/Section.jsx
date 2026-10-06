import styles from './Section.module.css';

// Section heading over a fading rule, with an optional pointer to the full detail.
export default function Section({ id, title, more, children }) {
  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className={styles.title}>
        {title}
      </h2>
      {children}
      {more && (
        <a href={more.href} target="_blank" rel="noreferrer" className={styles.more}>
          {more.text}
          <span aria-hidden="true"> ↗</span>
        </a>
      )}
    </section>
  );
}
