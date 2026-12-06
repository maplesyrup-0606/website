import { useEffect, useState } from 'react';
import PixelTransition from './reactbits/PixelTransition';
import styles from './PageTransition.module.css';

// Full-screen pixel dissolve between pages, using React Bits' PixelTransition.
// Links marked with data-pixel-nav dissolve the page into background-coloured
// pixels before navigating; the next page starts covered and pixels in.

const STEP = 0.4; // seconds for each half: covering, then clearing
const KEY = 'pixel-nav';

function arrivedViaTransition() {
  try {
    const flag = sessionStorage.getItem(KEY) === '1';
    sessionStorage.removeItem(KEY);
    return flag;
  } catch {
    return false;
  }
}

// Read once at load, outside React, so StrictMode's double render can't consume it twice.
const ARRIVING = arrivedViaTransition();
const REDUCED = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

export default function PageTransition() {
  // `covered` drives PixelTransition: true shows the solid page colour, false shows the page.
  const [shown, setShown] = useState(ARRIVING);
  const [covered, setCovered] = useState(ARRIVING);
  const [leavingTo, setLeavingTo] = useState(null);

  // Arriving: start covered, then pixel the new page in and remove the overlay.
  useEffect(() => {
    if (!ARRIVING) return undefined;
    const raf = requestAnimationFrame(() => setCovered(false));
    const done = setTimeout(() => setShown(false), STEP * 2000 + 100);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(done);
    };
  }, []);

  // Leaving: intercept plain left-clicks on marked links.
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest?.('a[data-pixel-nav]');
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (REDUCED) return;
      e.preventDefault();
      setShown(true);
      setCovered(false);
      setLeavingTo(a.href);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  // Once the overlay is mounted, cover the page, then navigate when it's fully covered.
  useEffect(() => {
    if (!leavingTo) return undefined;
    const raf = requestAnimationFrame(() => setCovered(true));
    const go = setTimeout(() => {
      try {
        sessionStorage.setItem(KEY, '1');
      } catch {
        // No storage: the next page just appears without the reveal.
      }
      window.location.href = leavingTo;
    }, STEP * 1000 + 50);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(go);
    };
  }, [leavingTo]);

  // Coming back with the browser's Back button restores this page from cache,
  // still covered; clear the overlay.
  useEffect(() => {
    const onShow = (e) => {
      if (!e.persisted) return;
      setLeavingTo(null);
      setCovered(false);
      setShown(false);
    };
    window.addEventListener('pageshow', onShow);
    return () => window.removeEventListener('pageshow', onShow);
  }, []);

  if (!shown) return null;

  return (
    <div className={styles.overlay} inert aria-hidden="true">
      <PixelTransition
        className={styles.pixels}
        aspectRatio=""
        firstContent={null}
        secondContent={<div className={styles.fill} />}
        active={covered}
        trigger="click"
        gridSize={28}
        pixelColor="var(--paper)"
        pattern="ripple"
        randomness={0.35}
        pixelAnimation="grow"
        animationStepDuration={STEP}
      />
    </div>
  );
}
