import styles from './Rich.module.css';

// Renders text with ==highlighted== spans, mirroring \hl{} in the CV, and
// [link text](https://...) links.
const TOKEN = /==(.+?)==|\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;

export default function Rich({ text }) {
  const out = [];
  let last = 0;
  for (const m of text.matchAll(TOKEN)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(
      m[1] !== undefined ? (
        <strong key={m.index} className={styles.hl}>{m[1]}</strong>
      ) : (
        <a key={m.index} href={m[3]} target="_blank" rel="noreferrer" className={styles.link}>
          {m[2]}
        </a>
      ),
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}
