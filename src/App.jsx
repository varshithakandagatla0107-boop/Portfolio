import { SkipLink } from './components/layout/SkipLink';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Experience } from './components/sections/Experience';
import { Achievements } from './components/sections/Achievements';
import { Education } from './components/sections/Education';
import { LanguagesInterests } from './components/sections/LanguagesInterests';
import { Contact } from './components/sections/Contact';

/**
 * Root single-page portfolio application for Kandagatla Varshitha.
 */
export default function App() {
  return (
    <>
      <SkipLink />
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Education />
        <LanguagesInterests />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
