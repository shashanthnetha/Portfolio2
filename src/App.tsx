import React, { useState } from 'react';
import { useLenis } from './hooks/useLenis';
import { Loader } from './components/intro/Loader';
import { ProgressBar } from './components/shell/ProgressBar';
import { Nav } from './components/shell/Nav';
import { CinemaStage } from './components/cinematic/CinemaStage';
import { BioBlock } from './components/about/BioBlock';
import { SkillsConstellation } from './components/about/SkillsConstellation';
import { Timeline } from './components/about/Timeline';
import { Marquee } from './components/footer/Marquee';
import { Footer } from './components/footer/Footer';
import { ProjectModal } from './components/work/ProjectModal';
import type { Project } from './data/projects';

export const App: React.FC = () => {
  const { scrollTo } = useLenis();
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const handleNavigate = (targetId: string) => {
    if (targetId === 'intro') {
      scrollTo(0);
    } else if (targetId === 'work') {
      scrollTo(1100);
    } else if (targetId === 'about') {
      scrollTo(2000);
    } else if (targetId === 'projects') {
      scrollTo(3500);
    }
  };

  const handleScrollToTop = () => {
    scrollTo(0);
  };

  return (
    <div className="site-shell" style={{ position: 'relative', backgroundColor: '#0b1110' }}>
      {/* 1. Cyber-Editorial Loader */}
      <Loader />

      {/* 2. Film Grain Overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      {/* 3. Top Scroll Progress Bar */}
      <ProgressBar />

      {/* 4. Persistent Navigation Bar */}
      <Nav onNavigate={handleNavigate} />

      {/* 5. 7-Layer Parallax Cinema Stage + Atmosphere */}
      <main id="main-content">
        <CinemaStage
          onOpenProject={(project) => setActiveModalProject(project)}
          onNavigateSection={handleNavigate}
        />

        {/* 6. Extended Cinematic World (Matching Warm Aesthetic) */}
        <div className="extended-world">
          <BioBlock />
          <SkillsConstellation />
          <Timeline />
          <Marquee />
          <Footer onScrollToTop={handleScrollToTop} />
        </div>
      </main>

      {/* 7. Case Study Detail Modal */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </div>
  );
};

export default App;
