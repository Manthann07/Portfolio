import React, { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { PORTFOLIO, ProjectItem } from './data/portfolio';
import { FloatingDock } from './components/FloatingDock';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Process } from './components/Process';
import { HighlightsDark } from './components/HighlightsDark';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { FaqCredentials } from './components/FaqCredentials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ResumeInfoModal } from './components/ResumeInfoModal';

export const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const handleOpenProjectById = useCallback((projectId: string) => {
    const found = PORTFOLIO.projects.find((p) => p.id === projectId);
    if (found) setSelectedProject(found);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh min-w-0 overflow-x-clip bg-[#FFFFFF] text-[#1C1C1E]">
        <main>
          <Hero onOpenResumeInfo={() => setResumeModalOpen(true)} />
          <About />
          <Projects onSelectProject={setSelectedProject} />
          <Process />
          <HighlightsDark />
          <Experience onOpenProjectById={handleOpenProjectById} />
          <Skills />
          <FaqCredentials />
          <Contact />
        </main>

        <Footer onOpenResumeInfo={() => setResumeModalOpen(true)} />
        <FloatingDock />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
        <ResumeInfoModal
          open={resumeModalOpen}
          onClose={() => setResumeModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
};

export default App;
