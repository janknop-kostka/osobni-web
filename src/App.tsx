import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactFooter } from './components/ContactFooter';
import { DocumentModal, type ModalState } from './components/DocumentModal';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsAndAiSection } from './components/SkillsAndAiSection';
import { TopNav } from './components/TopNav';
import { type ProjectCategory } from './data/portfolioData';

export default function App() {
  const [modal, setModal] = useState<ModalState>({ type: 'closed' });
  const [activeProjectFilter, setActiveProjectFilter] = useState<ProjectCategory>('risk');

  return (
    <div className="min-h-screen bg-canvas text-ink-950 flex flex-col">
      <TopNav onShowAllProjects={() => setActiveProjectFilter('all')} />

      <main className="flex-1 no-print">
        <HeroSection />

        <ProjectsSection
          activeFilter={activeProjectFilter}
          onFilterChange={setActiveProjectFilter}
          onSelectProjectPdf={(project) => setModal({ type: 'project', project })}
        />

        <SkillsAndAiSection />

        <AboutSection />
      </main>

      <ContactFooter />

      <DocumentModal modal={modal} onClose={() => setModal({ type: 'closed' })} />
    </div>
  );
}
