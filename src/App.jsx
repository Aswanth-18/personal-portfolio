import { AuroraBackground } from './components/effects/AuroraBackground';
import { DualOrbitCursor } from './components/effects/DualOrbitCursor';
import { GrainOverlay } from './components/effects/GrainOverlay';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { Services } from './sections/Services';
import { Skills } from './sections/Skills';

/**
 * ASWANTH — Personal Portfolio (Phase 3: Complete UI)
 * Single-page editorial composition with preserved global theme, aurora,
 * grain overlay, and Dual Orbit custom cursor.
 */
function App() {
  return (
    <div className="relative isolate min-h-screen overflow-x-clip">
      {/* Global atmospheric & cursor layers */}
      <AuroraBackground />
      <GrainOverlay />
      <DualOrbitCursor />

      {/* Floating liquid glass navigation */}
      <Navbar />

      {/* Continuous single-page portfolio sections */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Services />
        <Projects />
        <Skills />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
