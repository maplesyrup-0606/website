import styles from './Rich.module.css';

// Renders text with ==highlighted== spans, mirroring \hl{} in the CV.
export default function Rich({ text }) {
  const parts = text.split(/==(.+?)==/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className={styles.hl}>{part}</strong>
    ) : (
      part
    ),
  );
}
