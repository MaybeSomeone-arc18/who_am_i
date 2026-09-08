"use client";

import { useState } from "react";
import { YearGroup } from "../../lib/phases";
import { ContentItem } from "../../lib/content";

function MilestoneItem({ item }: { item: ContentItem }) {
  return (
    <div style={{
      marginBottom: "20vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center"
    }}>
      <div className="font-mono meta-text" style={{ color: "var(--color-oxide-base)", marginBottom: "var(--space-md)" }}>
        {item.date} {"//"} {item.type.toUpperCase()}
      </div>
      <h3 className="font-serif monumental-text" style={{ fontSize: "clamp(3rem, 8vw, 6rem)", margin: "0 0 var(--space-md) 0", lineHeight: 0.9 }}>
        {item.title}
      </h3>
      <p className="body-text" style={{ maxWidth: "600px", fontSize: "1.2rem", color: "var(--color-bg-graphite)" }}>
        {item.description}
      </p>
    </div>
  );
}

function DeepDrawer({ year, items, onClose }: { year: string, items: ContentItem[], onClose: () => void }) {
  return (
    <div style={{
      position: "fixed",
      top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: "var(--color-bg-paper)",
      zIndex: 9999,
      overflowY: "auto",
      padding: "var(--space-2xl) var(--space-md)",
      animation: "fadeIn 0.3s ease-out forwards"
    }}>
      <div className="container">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "var(--space-2xl)", borderBottom: "var(--border-hairline)", paddingBottom: "var(--space-md)" }}>
          <h2 className="font-sans monumental-text" style={{ fontSize: "4rem", margin: 0 }}>{year} Archive</h2>
          <button 
            onClick={onClose}
            className="font-mono meta-text"
            style={{ background: "none", border: "none", color: "var(--color-ink)", cursor: "pointer", fontSize: "1.2rem" }}
          >
            [ CLOSE ]
          </button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-xl)" }}>
          {items.map(item => (
            <div key={item.id} style={{ display: "grid", gridTemplateColumns: "1fr 3fr", gap: "var(--space-md)", paddingBottom: "var(--space-lg)", borderBottom: "1px dashed var(--color-oxide-faded)" }}>
              <div className="font-mono meta-text" style={{ color: "var(--color-oxide-base)" }}>
                {item.date} <br/>
                {item.category.toUpperCase()} / {item.type.toUpperCase()}
              </div>
              <div>
                <h4 className="font-sans" style={{ fontSize: "1.5rem", margin: "0 0 var(--space-xs) 0" }}>{item.title}</h4>
                <p className="body-text" style={{ margin: 0, color: "var(--color-bg-graphite)" }}>{item.description}</p>
                {item.tools && item.tools.length > 0 && (
                  <div style={{ marginTop: "var(--space-sm)", display: "flex", gap: "var(--space-xs)", flexWrap: "wrap" }}>
                    {item.tools.map((t: string) => (
                      <span key={t} className="font-mono meta-text" style={{ border: "1px solid var(--color-oxide-faded)", padding: "2px 6px", fontSize: "0.8rem" }}>{t}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />
    </div>
  );
}

export function CuratedJourney({ data }: { data: YearGroup[] }) {
  const [activeYear, setActiveYear] = useState<YearGroup | null>(null);

  return (
    <section id="journey" className="scene" style={{ paddingTop: "var(--space-3xl)", paddingBottom: "var(--space-3xl)", position: "relative" }}>
      
      {/* Central Thread */}
      <div style={{
        position: "absolute",
        left: "50%",
        top: 0,
        bottom: 0,
        width: "1px",
        backgroundColor: "var(--color-oxide-faded)",
        transform: "translateX(-50%)",
        zIndex: -1
      }} />

      {data.map((group) => {
        // Only show Canon Journey milestones on main scroll
        const curatedItems = group.items.filter(i => i.category === "Journey" && i.featured);
        if (curatedItems.length === 0) return null;

        return (
          <div key={group.id} className="chronicle-phase" style={{ position: "relative", marginBottom: "15vh" }}>
            
            {/* Interactive Year Header */}
            <div 
              style={{ textAlign: "center", marginBottom: "15vh", padding: "var(--space-xl) 0", cursor: "pointer", transition: "opacity 0.2s" }}
              onClick={() => setActiveYear(group)}
              onMouseEnter={(e) => e.currentTarget.style.opacity = "0.7"}
              onMouseLeave={(e) => e.currentTarget.style.opacity = "1"}
              title="Click to explore full year"
            >
              <h2 className="font-sans monumental-text" style={{ fontSize: "clamp(6rem, 15vw, 12rem)", margin: 0, letterSpacing: "-0.04em", color: "var(--color-bg-ink)", opacity: 0.1 }}>
                {group.year}
              </h2>
              <div className="font-mono meta-text" style={{ marginTop: "-2rem", color: "var(--color-bg-ink)" }}>[ EXPLORE {group.year} ]</div>
            </div>

            {/* Curated Items */}
            <div className="container" style={{ position: "relative" }}>
              {curatedItems.map((item) => (
                <MilestoneItem key={item.id} item={item} />
              ))}
            </div>
          </div>
        );
      })}

      {activeYear && (
        <DeepDrawer year={activeYear.year} items={activeYear.items} onClose={() => setActiveYear(null)} />
      )}
    </section>
  );
}
