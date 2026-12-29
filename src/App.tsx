import { useCallback, useState } from 'react';
import { BriefBuilder, type BriefDraftState } from './components/BriefBuilder';
import { Footer } from './components/Footer';
import { HeroCharacter } from './components/HeroCharacter';
import { Navigation } from './components/Navigation';
import { ProcessSection } from './components/ProcessSection';
import { StudioSection } from './components/StudioSection';
import { WorkDetailModal } from './components/WorkDetailModal';
import { WorksSection } from './components/WorksSection';
import type { HeroIntentPill } from './config/siteConfig';
import { briefBudgets, briefTimelines } from './data/briefOptions';
import type { StudioOpening } from './data/studio';
import type { WorkItem } from './data/works';

const initialDraft: BriefDraftState = {
  intent: 'project',
  senderName: '',
  organization: '',
  headline: '',
  timeline: briefTimelines[1],
  budget: briefBudgets[1],
  deliverables: ['Product Strategy & Scoping', 'Web App MVP (React / TypeScript)'],
  notes: '',
  referenceWork: '',
};

export function App() {
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
  const [briefDraft, setBriefDraft] = useState<BriefDraftState>(initialDraft);

  const scrollToSection = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleHeroIntent = useCallback(
    (pill: HeroIntentPill) => {
      if (pill.briefIntent) {
        setBriefDraft((prev) => ({
          ...prev,
          intent: pill.briefIntent!,
        }));
      }
      scrollToSection(pill.targetId);
    },
    [scrollToSection]
  );

  const handleStartSimilarBrief = useCallback(
    (work: WorkItem) => {
      setSelectedWork(null);
      setBriefDraft((prev) => ({
        ...prev,
        intent: 'project',
        headline: `${work.category} inspired by ${work.title}`,
        deliverables: [...work.suggestedBriefDeliverables],
        referenceWork: work.title,
      }));
      window.setTimeout(() => scrollToSection('brief'), 60);
    },
    [scrollToSection]
  );

  const handleSelectOpening = useCallback(
    (opening: StudioOpening) => {
      setBriefDraft((prev) => ({
        ...prev,
        intent: 'roster',
        headline: opening.role,
        budget: briefBudgets[3],
        referenceWork: '',
      }));
      scrollToSection('brief');
    },
    [scrollToSection]
  );

  const handleStartBriefFromProcess = useCallback(() => {
    setBriefDraft((prev) => ({
      ...prev,
      intent: 'project',
    }));
    scrollToSection('brief');
  }, [scrollToSection]);

  return (
    <>
      <Navigation onNavigateToBrief={() => scrollToSection('brief')} />

      <main>
        <HeroCharacter onSelectIntent={handleHeroIntent} />
        <WorksSection onInspectWork={setSelectedWork} />
        <StudioSection onSelectOpening={handleSelectOpening} />
        <ProcessSection onStartBriefFromProcess={handleStartBriefFromProcess} />
        <BriefBuilder draft={briefDraft} onChangeDraft={setBriefDraft} />
      </main>

      <Footer />

      <WorkDetailModal
        work={selectedWork}
        onClose={() => setSelectedWork(null)}
        onStartSimilarBrief={handleStartSimilarBrief}
      />
    </>
  );
}
