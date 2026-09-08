"use client";

import { useState } from "react";
import { ContentItem } from "../../lib/content";

function ArchiveTable({ items, onClose }: { items: ContentItem[], onClose: () => void }) {
  // Sort items chronologically
  const sorted = [...items].sort((a, b) => (b.date || "").localeCompare(a.date || ""));

  return (
    <div style={{
      position: "fixed",
      top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: "var(--color-bg-ink)",
      color: "var(--color-bg-paper)",
      zIndex: 9999,
      overflowY: "auto",
      padding: "var(--space-2xl) var(--space-md)",
      animation: "fadeIn 0.3s ease-out forwards"
    }}>
      <div className="container">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "var(--space-2xl)", borderBottom: "1px solid var(--color-oxide-base)", paddingBottom: "var(--space-md)" }}>
          <h2 className="font-sans monumental-text" style={{ fontSize: "4rem", margin: 0, color: "var(--color-bg-paper)" }}>Archive</h2>
          <button 
            onClick={onClose}
            className="font-mono meta-text"
            style={{ background: "none", border: "none", color: "var(--color-bg-paper)", cursor: "pointer", fontSize: "1.2rem" }}
          >
            [ CLOSE ]
          </button>
        </div>

        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
            <thead>
              <tr className="font-mono meta-text" style={{ borderBottom: "1px solid var(--color-oxide-base)", color: "var(--color-oxide-base)" }}>
                <th style={{ padding: "var(--space-sm) 0", fontWeight: "normal" }}>Date</th>
                <th style={{ padding: "var(--space-sm) var(--space-md)", fontWeight: "normal" }}>Title</th>
                <th style={{ padding: "var(--space-sm) var(--space-md)", fontWeight: "normal", display: "none" }}>Category</th>
                <th style={{ padding: "var(--space-sm) 0", fontWeight: "normal", textAlign: "right" }}>Link</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map(item => (
                <tr key={item.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.1)", transition: "background-color 0.2s" }}>
                  <td className="font-mono meta-text" style={{ padding: "var(--space-md) 0", color: "var(--color-oxide-base)" }}>
                    {item.date}
                  </td>
                  <td style={{ padding: "var(--space-md)" }}>
                    <div className="font-sans" style={{ fontSize: "1.2rem" }}>{item.title}</div>
                    <div className="font-mono meta-text" style={{ color: "var(--color-oxide-base)", marginTop: "4px" }}>
                      {item.type} {(item.tags || []).length > 0 && `// ${(item.tags || []).join(', ')}`}
                    </div>
                  </td>
                  <td className="font-mono meta-text" style={{ padding: "var(--space-md)", display: "none" }}>
                    {item.category}
                  </td>
                  <td className="font-mono meta-text" style={{ padding: "var(--space-md) 0", textAlign: "right" }}>
                    {item.externalUrl ? (
                      <a href={item.externalUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-bg-paper)", textDecoration: "none" }}>[↗]</a>
                    ) : (
                      <span style={{ color: "var(--color-oxide-base)" }}>-</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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

export function ArchiveView({ items }: { items: ContentItem[] }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="archive" className="scene" style={{ backgroundColor: "var(--color-bg-paper)" }}>
      <div className="container" style={{ textAlign: "center" }}>
        
        {/* Gateway UI Block */}
        <div 
          onClick={() => setIsOpen(true)}
          style={{ 
            padding: "15vh 0", 
            cursor: "pointer", 
            borderTop: "var(--border-hairline)",
            borderBottom: "var(--border-hairline)",
            transition: "opacity 0.2s"
          }}
          onMouseEnter={(e) => e.currentTarget.style.opacity = "0.6"}
          onMouseLeave={(e) => e.currentTarget.style.opacity = "1"}
        >
          <div className="font-mono meta-text" style={{ color: "var(--color-oxide-base)", marginBottom: "var(--space-md)" }}>
            THE COMPLETE RECORD
          </div>
          <h2 className="font-serif monumental-text" style={{ fontSize: "clamp(3rem, 8vw, 6rem)", margin: "0" }}>
            [ OPEN ARCHIVE ]
          </h2>
        </div>

      </div>

      {isOpen && <ArchiveTable items={items} onClose={() => setIsOpen(false)} />}
    </section>
  );
}
