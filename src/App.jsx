import Sidebar from './components/Sidebar';
import Section from './components/Section';
import Hero from './components/Hero';
import About from './components/About';
import Entry from './components/Entry';
import Projects from './components/Projects';
import Recognition from './components/Recognition';
import Closing from './components/Closing';
import { useActiveSection } from './hooks/useActiveSection';
import { EXPERIENCE, PROFILE, RESEARCH, SECTIONS } from './data/content';
import styles from './App.module.css';

const SECTION_IDS = SECTIONS.map((s) => s.id);
const { resume, cv } = PROFILE.documents;

export default function App() {
  const active = useActiveSection(SECTION_IDS);

  return (
    <div id="top" className={styles.page}>
      <a href="#main" className={styles.skip}>
        Skip to content
      </a>

      <Sidebar active={active} />

      <main id="main" className={styles.main}>
        <Hero />

        <Section id="about" title="About">
          <About />
        </Section>

        <Section id="experience" title="Experience" more={{ href: resume.href, text: 'Full detail in the resume' }}>
          {EXPERIENCE.map((e) => (
            <Entry key={e.team} {...e} />
          ))}
        </Section>

        <Section id="research" title="Research" more={{ href: cv.href, text: 'Methods and results in the CV' }}>
          {RESEARCH.map((r) => (
            <Entry key={r.title} {...r} />
          ))}
        </Section>

        <Section id="projects" title="Projects">
          <Projects />
        </Section>

        <Section id="recognition" title="Recognition">
          <Recognition />
        </Section>

        <Closing />

        <footer className={styles.footer}>
          <p>
            {PROFILE.name} · {PROFILE.location}
          </p>
          <p>Set in Crimson Pro and Cabin. Built with React and Vite.</p>
        </footer>
      </main>
    </div>
  );
}
