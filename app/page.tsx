import { MiniMap } from "./components/MiniMap";
import { ArchiveView } from "./components/ArchiveView";
import { WorkflowDiagram } from "./components/WorkflowDiagram";
import { HeroParallax } from "./components/HeroParallax";
import { WhoEditorial } from "./components/WhoEditorial";
import { JourneyEditorial } from "./components/JourneyEditorial";
import { FeedbackForm } from "./components/FeedbackForm";
import { getAllContent } from "../lib/content";
import profileData from "../content/profile.json";
import timelineData from "../content/timeline.json";
import writingData from "../content/writing.json";
import creativeData from "../content/creative.json";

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
      <section id="process" className="scene container hairline-top" style={{ paddingTop: "var(--space-lg)" }}>
        <div className="grid-12" style={{ marginBottom: "var(--space-lg)" }}>
          <div style={{ gridColumn: "3 / 11" }}>
            <h2 className="font-serif monumental-text" style={{ fontSize: "clamp(3rem, 6vw, 5rem)" }}>
              The Process
            </h2>
            <p className="body-text" style={{ color: "var(--color-bg-graphite)", maxWidth: "600px", marginTop: "var(--space-sm)" }}>
              I have a process, but the process is still human and exploratory. This is the loop of how ideas become actual things.
            </p>
          </div>
        </div>
        <WorkflowDiagram />
      </section>

      {/* 05 WRITE */}
      <section id="write" className="scene container hairline-top" style={{ paddingTop: "var(--space-lg)" }}>
        <div style={{ marginBottom: "var(--space-lg)" }}>
          <h2 className="font-serif monumental-text">Write</h2>
        </div>
        
        <div className="write-layout">
          {/* Medium Column */}
          <div className="write-column">
            <h3 className="font-mono meta-text" style={{ marginBottom: "var(--space-md)" }}>MEDIUM // PERSONAL</h3>
            {writingData.filter(w => w.source === "medium").map(item => (
              <a key={item.id} href={item.externalUrl || "#"} target="_blank" rel="noopener noreferrer" className="write-item">
                <span className="write-label">MEDIUM</span>
                <h4 className="font-serif section-text" style={{ fontSize: "2rem", margin: "var(--space-2xs) 0" }}>{item.title}</h4>
                <p className="body-text" style={{ color: "var(--color-bg-graphite)", margin: "0 0 var(--space-2xs) 0" }}>{item.shortDescription}</p>
                <span className="font-mono meta-text">{item.date}</span>
              </a>
            ))}
          </div>
          
          <div className="write-divider" />
          
          {/* DEV.to Column */}
          <div className="write-column">
            <h3 className="font-mono meta-text" style={{ marginBottom: "var(--space-md)" }}>DEV.TO // TECHNICAL</h3>
            {writingData.filter(w => w.source === "dev.to").map(item => (
              <a key={item.id} href={item.externalUrl || "#"} target="_blank" rel="noopener noreferrer" className="write-item">
                <span className="write-label">DEV</span>
                <h4 className="font-sans section-text" style={{ fontSize: "1.5rem", margin: "var(--space-2xs) 0" }}>{item.title}</h4>
                <p className="font-mono meta-text" style={{ color: "var(--color-bg-graphite)", margin: "0 0 var(--space-2xs) 0" }}>{item.shortDescription}</p>
                <span className="font-mono meta-text">{item.date}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 06 CREATE */}
      <section id="create" className="scene container hairline-top" style={{ paddingTop: "var(--space-lg)" }}>
        <div style={{ marginBottom: "var(--space-md)" }}>
          <h2 className="font-serif monumental-text">Create</h2>
        </div>
        <div className="film-strip">
          {creativeData.map(item => (
            <div key={item.id} className={`film-frame format-${item.format}`}>
              {/* V1 Placeholder blueprint frame */}
              <div style={{ position: "absolute", top: "var(--space-sm)", left: "var(--space-sm)" }}>
                <span className="font-mono meta-text" style={{ color: "inherit" }}>[{item.type}]</span>
              </div>
              <div style={{ position: "absolute", top: "var(--space-sm)", right: "var(--space-sm)" }}>
                <span className="font-mono meta-text" style={{ color: "inherit" }}>{item.tool}</span>
              </div>
              <div style={{ position: "absolute", bottom: "var(--space-sm)", right: "var(--space-sm)" }}>
                <span className="font-mono meta-text" style={{ color: "inherit" }}>{item.id.split("-").pop()}</span>
              </div>
              <div>
                <h3 className="font-serif film-title section-text" style={{ fontSize: "2rem", margin: "0 0 var(--space-2xs) 0" }}>
                  {item.title}
                </h3>
                <p className="body-text" style={{ margin: 0, opacity: 0.8 }}>
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 07 EVERYTHING */}
      <section id="everything" className="scene container hairline-top" style={{ paddingTop: "var(--space-lg)" }}>
        <div style={{ marginBottom: "var(--space-lg)" }}>
          <h2 className="font-serif monumental-text">Everything</h2>
        </div>
        <ArchiveView initialData={allContent} />
      </section>

      {/* 08 CONNECT */}
      <section id="connect" className="scene container hairline-top" style={{ minHeight: "80vh", padding: "var(--space-xl) 0" }}>
        <div className="grid-12">
          <div style={{ gridColumn: "4 / 10" }}>
            <h2 className="font-serif monumental-text" style={{ fontSize: "clamp(3rem, 6vw, 5rem)", marginBottom: "var(--space-md)" }}>
              Signal
            </h2>
            <p className="body-text" style={{ color: "var(--color-bg-graphite)", marginBottom: "var(--space-xl)" }}>
              Found a bug? Have an idea? Or just want to say hi.
            </p>
            <FeedbackForm type="general" />
          </div>
        </div>
      </section>

      {/* Footer spacer to allow scrolling past the last scene */}
      <div style={{ height: "50vh" }} />
    </main>
  );
}
