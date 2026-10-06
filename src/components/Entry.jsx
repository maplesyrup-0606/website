import Tags from './Tags';
import styles from './Entry.module.css';

// One story-sized row: when, what, and why it mattered.
export default function Entry({ dates, question, title, org, team, summary, link, stack }) {
  const heading = (
    <>
      {title}
      {link && (
        <span className={styles.arrow} aria-hidden="true">
          ↗
        </span>
      )}
    </>
  );

  return (
    <article className={styles.entry}>
      <p className={styles.dates}>{dates}</p>
      <div className={styles.body}>
        {question && <p className={styles.question}>{question}</p>}
        <h3 className={styles.title}>
          {link ? (
            <a href={link} target="_blank" rel="noreferrer" className={styles.link}>
              {heading}
            </a>
          ) : (
            heading
          )}
        </h3>
        <p className={styles.org}>
          {org}
          {team && <span className={styles.team}> · {team}</span>}
        </p>
        <p className={styles.summary}>{summary}</p>
        <Tags items={stack} />
      </div>
    </article>
  );
}
