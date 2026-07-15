import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Chatbot from './components/Chatbot';
import IntroSequence from './components/IntroSequence';
import AmbientBackground from './components/AmbientBackground';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Contact from './sections/Contact';

function App() {
  const [introDone, setIntroDone] = useState(false);

  return (
    <>
      <AnimatePresence>
        {!introDone && <IntroSequence onFinish={() => setIntroDone(true)} />}
      </AnimatePresence>

      {introDone && (
        <>
          <AmbientBackground />
          <Navbar />
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
          <Chatbot />
        </>
      )}
    </>
  );
}

export default App;
