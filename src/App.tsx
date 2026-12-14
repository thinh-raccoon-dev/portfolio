import { useCallback, useEffect, useRef, useState } from 'react';
import type { ProjectItem, ServiceIntentId } from './types/portfolio';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { SmoothScroll } from './components/layout/SmoothScroll';
import { RaccoonTailProgress } from './components/layout/RaccoonTailProgress';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { KineticMarquee } from './components/sections/KineticMarquee';
import { AboutJourney } from './components/sections/AboutJourney';
import { ProjectsShowcase } from './components/sections/ProjectsShowcase';
import { SkillsWorkbench } from './components/sections/SkillsWorkbench';
import { ServicesWorkflow } from './components/sections/ServicesWorkflow';
import { ContactLaunchpad } from './components/sections/ContactLaunchpad';
import { ProjectModal } from './components/ui/ProjectModal';
import { SignatureCurtain } from './components/ui/SignatureCurtain';
import { Toast } from './components/ui/Toast';

const SECTION_IDS = ['top', 'about', 'services', 'projects', 'skills', 'contact'] as const;

function PortfolioShell() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [contactIntent, setContactIntent] = useState<ServiceIntentId>('landing');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string | undefined>(undefined);
  const [introReady, setIntroReady] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  const handleRevealStart = useCallback(() => {
    setIntroReady(true);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(
            visible[0].target.id === 'top' ? undefined : visible[0].target.id
          );
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleBookService = useCallback((intent: ServiceIntentId) => {
    setContactIntent(intent);
    const target = document.getElementById('contact');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleCloseProject = useCallback(() => {
    setActiveProject(null);
  }, []);

  return (
    <SmoothScroll>
      <SignatureCurtain onRevealStart={handleRevealStart} />
      <RaccoonTailProgress />
      <Navbar activeSection={activeSection} />
      <main style={{ overflowX: 'clip' }}>
        <Hero introReady={introReady} />
        <KineticMarquee onSelectProject={setActiveProject} />
        <AboutJourney />
        <ServicesWorkflow onBookService={handleBookService} />
        <ProjectsShowcase onSelectProject={setActiveProject} />
        <SkillsWorkbench onSelectProject={setActiveProject} />
        <ContactLaunchpad
          selectedIntent={contactIntent}
          onIntentChange={setContactIntent}
          onNotify={showToast}
        />
      </main>
      <Footer />
      <ProjectModal
        project={activeProject}
        onClose={handleCloseProject}
      />
      <Toast message={toastMessage} />
    </SmoothScroll>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <PortfolioShell />
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
