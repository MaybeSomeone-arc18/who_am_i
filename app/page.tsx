import { HeroParallax } from "./components/HeroParallax";
import { WhoEditorial } from "./components/WhoEditorial";
import { WorkflowDiagram } from "./components/WorkflowDiagram";
import { CuratedJourney } from "./components/CuratedJourney";
import { SelectedSignals } from "./components/SelectedSignals";
import { ArchiveView } from "./components/ArchiveView";
import { FeedbackForm } from "./components/FeedbackForm";
import { getAllContent } from "../lib/content";
import { groupContentByYears } from "../lib/phases";

export default function Home() {
  const allContent = getAllContent();
  const groupedYears = groupContentByYears(allContent);

  return (
    <main id="main-content">
      {/* 01 ARRIVE */}
      <HeroParallax />

      {/* 02 WHO */}
      <WhoEditorial />

      {/* 03 JOURNEY */}
      <CuratedJourney data={groupedYears} />

      {/* 04 PROCESS */}
      <section id="process" className="scene" style={{ backgroundColor: "var(--color-bg-paper)" }}>
        <div className="container" style={{ paddingTop: "var(--space-3xl)" }}>
          <div className="font-mono meta-text" style={{ color: "var(--color-oxide-base)", marginBottom: "var(--space-lg)" }}>
            03 // HOW IT HAPPENS
          </div>
        </div>
        {/* Dominant Visual Object: Full-Screen Blueprint Diagram */}
        <WorkflowDiagram />
      </section>

      {/* 05 SELECTED SIGNALS */}
      <SelectedSignals allItems={allContent} />

      {/* 06 EVERYTHING (Gateway to Archive) */}
      <ArchiveView items={allContent} />

      {/* 07 CONNECT */}
      <FeedbackForm type="general" />
    </main>
  );
}
