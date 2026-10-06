import styles from './Tags.module.css';

export default function Tags({ items }) {
  if (!items?.length) return null;
  return (
    <ul className={styles.tags} aria-label="Tech stack">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}
