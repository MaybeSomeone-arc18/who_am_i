import { ContentItem } from "../../lib/content";

function SignalCard({ item }: { item: ContentItem }) {
  const isWriting = item.category === "Writing";
  
  return (
    <a href={item.externalUrl || "#"} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", color: "inherit", display: "block", height: "100%" }}>
      <div style={{
        border: "var(--border-hairline)",
        padding: "var(--space-md)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "100%",
        backgroundColor: isWriting ? "var(--color-bg-paper)" : "var(--color-bg-ink)",
        color: isWriting ? "var(--color-ink)" : "var(--color-bg-paper)",
        transition: "transform 0.2s"
      }}>
        <div>
          <div className="font-mono meta-text" style={{ color: isWriting ? "var(--color-oxide-base)" : "var(--color-oxide-faded)", marginBottom: "var(--space-sm)" }}>
            {item.date} {"//"} {item.category.toUpperCase()}
          </div>
          <h4 className={isWriting ? "font-serif" : "font-sans"} style={{ fontSize: "1.5rem", margin: "0 0 var(--space-sm) 0" }}>
            {item.title}
          </h4>
          <p className="body-text" style={{ margin: 0, fontSize: "1rem", color: isWriting ? "var(--color-bg-graphite)" : "var(--color-oxide-faded)" }}>
            {item.shortDescription || item.description}
          </p>
        </div>
        <div className="font-mono meta-text" style={{ marginTop: "var(--space-md)", textDecoration: "underline" }}>
          [ READ MORE ]
        </div>
      </div>
    </a>
  );
}

export function SelectedSignals({ allItems }: { allItems: ContentItem[] }) {
  // Get top 2 writings and top 2 creative/projects to showcase as signals
  const writings = allItems.filter(i => i.category === "Writing").slice(0, 2);
  const others = allItems.filter(i => i.category === "Build" && i.featured).slice(0, 2);
  const signals = [...writings, ...others].sort((a, b) => (b.date || "").localeCompare(a.date || ""));

  return (
    <section id="selected-signals" className="scene" style={{ backgroundColor: "var(--color-bg-paper)" }}>
      <div className="container">
        
        {/* Dominant Visual Object: Asymmetrical Grid Header */}
        <div style={{ marginBottom: "var(--space-2xl)" }}>
          <h2 className="font-serif monumental-text" style={{ fontSize: "clamp(3rem, 8vw, 6rem)", margin: "0 0 var(--space-sm) 0", lineHeight: 0.9 }}>
            Selected<br/>Signals
          </h2>
          <div className="font-mono meta-text" style={{ color: "var(--color-oxide-base)" }}>
            RECENT WRITINGS & BUILDS
          </div>
        </div>

        {/* Dense Grid */}
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", 
          gap: "var(--space-md)" 
        }}>
          {signals.map(item => (
            <SignalCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
