import AtlasRail from './components/AtlasRail';
import Contact from './components/Contact';
import Education from './components/Education';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Work from './components/Work';
import { useTheme } from './lib/hooks';
import { LangContext, useLangState } from './lib/i18n';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const i18n = useLangState();

  return (
    <LangContext value={i18n}>
      <a className="skip-link" href="#main">
        {i18n.t.skip}
      </a>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <div className="atlas-shell">
        <AtlasRail />
        <main id="main" className="atlas-main">
          <Hero />
          <Work />
          <Experience />
          <Skills />
          <Education />
          <Contact />
        </main>
      </div>
      <Footer />
    </LangContext>
  );
}
