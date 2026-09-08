import { MiniMap } from "./components/MiniMap";
import { ArchiveView } from "./components/ArchiveView";
import { WorkflowDiagram } from "./components/WorkflowDiagram";
import { HeroParallax } from "./components/HeroParallax";
import { WhoEditorial } from "./components/WhoEditorial";
import { JourneyEditorial } from "./components/JourneyEditorial";
import { CreateFilmWall } from "./components/CreateFilmWall";
import { FeedbackForm } from "./components/FeedbackForm";
import { getAllContent } from "../lib/content";
import writingData from "../content/writing.json";

export default function Home() {
  const allContent = getAllContent();

  return (
    <main id="main-content">
      <MiniMap />
      
      {/* 01 ARRIVE */}
      <section id="arrive" className="scene" style={{ minHeight: "100vh", padding: 0, position: "relative", overflow: "hidden" }}>
        <HeroParallax />
      </section>

      {/* 02 WHO */}
      <section id="who" className="scene" style={{ minHeight: "100vh", padding: 0, position: "relative", overflow: "hidden" }}>
        <WhoEditorial />
      </section>

      {/* 03 JOURNEY */}
      <section id="journey" className="scene" style={{ padding: 0, position: "relative", overflow: "hidden" }}>
        <JourneyEditorial />
      </section>

      {/* 04 PROCESS */}
      <section id="process" className="scene" style={{ padding: 0, position: "relative" }}>
        <WorkflowDiagram />
      </section>

      {/* 05 WRITE */}
      <section id="write" className="scene container hairline-top" style={{ paddingTop: "var(--space-2xl)", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        {/* Dominant Visual Object: The Structural Title & Grid */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "var(--space-xl)", borderBottom: "var(--border-hairline-oxide)", paddingBottom: "var(--space-sm)" }}>
          <h2 className="font-serif monumental-text" style={{ fontSize: "clamp(5rem, 12vw, 10rem)", lineHeight: 0.75, margin: 0, letterSpacing: "-0.04em", color: "var(--color-bg-ink)" }}>
            WRITE
          </h2>
          <div className="font-mono meta-text" style={{ textAlign: "right", color: "var(--color-oxide-base)" }}>
            [05] <br/> THOUGHTS
          </div>
        </div>
        
        <div className="write-layout" style={{ flexGrow: 1 }}>
          {/* Medium Column */}
          <div className="write-column">
            <h3 className="font-mono meta-text" style={{ marginBottom: "var(--space-md)", borderBottom: "var(--border-hairline)", paddingBottom: "var(--space-2xs)" }}>MEDIUM // PERSONAL</h3>
            {writingData.filter(w => w.source === "medium").map(item => (
              <a key={item.id} href={item.externalUrl || "#"} target="_blank" rel="noopener noreferrer" className="write-item" style={{ borderBottom: "var(--border-hairline-faded)", paddingBottom: "var(--space-md)", marginBottom: "var(--space-md)" }}>
                <span className="write-label" style={{ marginBottom: "var(--space-2xs)" }}>MEDIUM</span>
                <h4 className="font-serif section-text" style={{ fontSize: "2.5rem", margin: "0 0 var(--space-xs) 0", lineHeight: 1.1 }}>{item.title}</h4>
                <p className="body-text" style={{ color: "var(--color-bg-graphite)", margin: "0 0 var(--space-xs) 0", fontSize: "1.1rem" }}>{item.shortDescription}</p>
                <span className="font-mono meta-text">{item.date}</span>
              </a>
            ))}
          </div>
          
          <div className="write-divider" />
          
          {/* DEV.to Column */}
          <div className="write-column">
            <h3 className="font-mono meta-text" style={{ marginBottom: "var(--space-md)", borderBottom: "var(--border-hairline)", paddingBottom: "var(--space-2xs)" }}>DEV.TO // TECHNICAL</h3>
            {writingData.filter(w => w.source === "dev.to").map(item => (
              <a key={item.id} href={item.externalUrl || "#"} target="_blank" rel="noopener noreferrer" className="write-item" style={{ borderBottom: "var(--border-hairline-faded)", paddingBottom: "var(--space-md)", marginBottom: "var(--space-md)" }}>
                <span className="write-label" style={{ marginBottom: "var(--space-2xs)" }}>DEV</span>
                <h4 className="font-sans section-text" style={{ fontSize: "1.75rem", margin: "0 0 var(--space-xs) 0", lineHeight: 1.2 }}>{item.title}</h4>
                <p className="font-mono meta-text" style={{ color: "var(--color-bg-graphite)", margin: "0 0 var(--space-xs) 0", fontSize: "0.95rem" }}>{item.shortDescription}</p>
                <span className="font-mono meta-text">{item.date}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 06 CREATE */}
      {/* Dominant Visual Object: Full-bleed Film Strip */}
      <section id="create" className="scene hairline-top" style={{ paddingTop: "var(--space-2xl)", minHeight: "100vh", position: "relative" }}>
        <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "var(--space-xl)", paddingBottom: "var(--space-sm)" }}>
          <h2 className="font-serif monumental-text" style={{ fontSize: "clamp(5rem, 12vw, 10rem)", lineHeight: 0.75, margin: 0, letterSpacing: "-0.04em", color: "var(--color-bg-ink)" }}>
            CREATE
          </h2>
          <div className="font-mono meta-text" style={{ textAlign: "right" }}>
            [06] <br/> EXPERIMENTS
          </div>
        </div>
        <CreateFilmWall />
      </section>

      {/* 07 EVERYTHING */}
      {/* Dominant Visual Object: Dense Archive Table */}
      <section id="everything" className="scene container hairline-top" style={{ paddingTop: "var(--space-2xl)", minHeight: "100vh" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "var(--space-xl)", paddingBottom: "var(--space-sm)", borderBottom: "var(--border-hairline)" }}>
          <h2 className="font-serif monumental-text" style={{ fontSize: "clamp(5rem, 12vw, 10rem)", lineHeight: 0.75, margin: 0, letterSpacing: "-0.04em", color: "var(--color-bg-ink)" }}>
            ARCHIVE
          </h2>
          <div className="font-mono meta-text" style={{ textAlign: "right" }}>
            [07] <br/> LOG
          </div>
        </div>
        <div style={{ width: "100%" }}>
          <ArchiveView initialData={allContent} />
        </div>
      </section>

      {/* 08 CONNECT */}
      {/* Dominant Visual Object: The Form as Interface */}
      <section id="connect" className="scene container hairline-top" style={{ minHeight: "100vh", paddingTop: "var(--space-2xl)", paddingBottom: "var(--space-3xl)" }}>
        <div className="grid-12">
          <div style={{ gridColumn: "3 / 11", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ marginBottom: "var(--space-xl)" }}>
              <span className="font-mono meta-text" style={{ display: "block", marginBottom: "var(--space-sm)" }}>[08] // SIGNAL</span>
              <h2 className="font-serif monumental-text" style={{ fontSize: "clamp(4rem, 10vw, 8rem)", margin: 0, lineHeight: 0.8, letterSpacing: "-0.04em" }}>
                INITIATE
              </h2>
            </div>
            
            <div style={{ display: "flex", gap: "var(--space-xl)", alignItems: "flex-start", flexWrap: "wrap" }}>
              <div style={{ flex: "1 1 300px" }}>
                <p className="body-text" style={{ color: "var(--color-bg-graphite)", fontSize: "1.5rem", lineHeight: 1.4, margin: "0 0 var(--space-xl) 0" }}>
                  Found a bug?<br/>Have an idea?<br/>Want to build together?
                </p>
                <div className="font-mono meta-text" style={{ color: "var(--color-oxide-base)" }}>
                  ↓ ESTABLISH CONNECTION
                </div>
              </div>
              
              <div style={{ flex: "2 1 400px", borderLeft: "var(--border-hairline)", paddingLeft: "var(--space-xl)" }}>
                <FeedbackForm type="general" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer spacer to allow scrolling past the last scene */}
      <div style={{ height: "50vh" }} />
    </main>
  );
}
