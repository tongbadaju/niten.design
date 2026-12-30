import { Routes, Route, Navigate } from 'react-router-dom';
import { ScrollProvider } from './context/ScrollProvider';
import { useFullPageScroll } from './hooks/useFullPageScroll';
import { Navigation } from './components/Navigation';
import { ScrollIndicator } from './components/ScrollIndicator';
import { SectionWrapper } from './components/ui/SectionWrapper';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Services } from './components/sections/Services';
import { Portfolio } from './components/sections/Portfolio';
import { Contact } from './components/sections/Contact';
import { ArchivePage } from './pages/ArchivePage';

function HomeView() {
  useFullPageScroll();

  return (
    <div
      className="fixed inset-0 w-full h-full overflow-hidden bg-paper text-ink"
      style={{ touchAction: 'pan-y' }}
    >
      <div aria-hidden="true" className="paper-grain" />

      <Navigation />
      <ScrollIndicator />

      <main className="relative w-full h-full">
        <SectionWrapper index={0} id="hero" surfaceClass="bg-paper text-ink">
          <Hero />
        </SectionWrapper>

        <SectionWrapper index={1} id="about" surfaceClass="bg-charcoal text-bone">
          <About />
        </SectionWrapper>

        <SectionWrapper index={2} id="services" surfaceClass="bg-paper text-ink">
          <Services />
        </SectionWrapper>

        <SectionWrapper index={3} id="portfolio" surfaceClass="bg-gallery-dark text-bone">
          <Portfolio />
        </SectionWrapper>

        <SectionWrapper index={4} id="contact" surfaceClass="bg-vermilion text-bone">
          <Contact />
        </SectionWrapper>
      </main>
    </div>
  );
}

function App() {
  return (
    <ScrollProvider>
      <Routes>
        <Route path="/" element={<HomeView />} />
        <Route path="/archive" element={<ArchivePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </ScrollProvider>
  );
}

export default App;
