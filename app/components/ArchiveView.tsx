"use client";

import { useState, useEffect } from "react";
import type { ContentItem } from "../../lib/content";
import { FeedbackForm } from "./FeedbackForm";

type FilterType = "All" | "Build" | "Community" | "Design" | "Writing" | "Content" | "Experiments";

const FILTERS: FilterType[] = ["All", "Build", "Community", "Design", "Writing", "Content", "Experiments"];

export function ArchiveView({ initialData }: { initialData: ContentItem[] }) {
  const [filter, setFilter] = useState<FilterType>("All");
  const [activeItem, setActiveItem] = useState<ContentItem | null>(null);
  const [activeFeedbackType, setActiveFeedbackType] = useState<"bug" | "idea" | "collaborate" | null>(null);
  const categories = ["All", ...Array.from(new Set(initialData.map(item => item.category)))];

  // Close drawer on Esc key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && activeItem) {
        setActiveItem(null);
        setActiveFeedbackType(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeItem]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (activeItem) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeItem]);

  // Handle ESC to close
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveItem(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  const filteredData = initialData.filter((item) => {
    if (filter === "All") return true;
    if (filter === "Build" && (item.type === "Project" || item.type === "Repo")) return true;
    if (filter === "Writing" && (item.type === "Article" || item.type === "Essay")) return true;
    if (filter === "Community" && item.type === "Event") return true;
    if (filter === "Experiments" && item.type === "Experiment") return true;
    return false;
  });

  const getCardClass = (type: string) => {
    switch (type.toLowerCase()) {
      case "project": return "item-project";
      case "repo": return "item-repo";
      case "article": return "item-article";
      case "essay": return "item-essay";
      case "experiment": return "item-experiment";
      case "event": return "item-event";
      case "milestone": return "item-milestone";
      default: return "";
    }
  };

  return (
    <div>
      <div className="archive-filters">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? "active" : ""}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="archive-grid">
        {filteredData.map((item) => (
          <div
            key={item.id}
            className={`archive-card ${getCardClass(item.type)}`}
            onClick={() => setActiveItem(item)}
          >
            {item.type === "Article" ? (
              <>
                <h3 className="font-sans" style={{ fontSize: "1.25rem", margin: 0 }}>{item.title}</h3>
                <span className="font-mono meta-text">{item.date}</span>
              </>
            ) : item.type === "Essay" ? (
              <>
                <h3 className="font-serif section-text" style={{ fontSize: "2rem" }}>{item.title}</h3>
                <p className="body-text" style={{ color: "var(--color-bg-graphite)" }}>{item.shortDescription}</p>
                <span className="font-mono meta-text">{item.date}</span>
              </>
            ) : item.type === "Repo" ? (
              <>
                <h3 className="font-mono" style={{ fontSize: "1rem", margin: 0 }}>{item.title}</h3>
                <p style={{ margin: "var(--space-2xs) 0", opacity: 0.8 }}>{item.shortDescription}</p>
                <div style={{ marginTop: "auto" }}>
                  {item.tags.slice(0, 2).map((t) => <span key={t} style={{ marginRight: "8px", opacity: 0.6 }}>#{t}</span>)}
                </div>
              </>
            ) : (
              <>
                <div>
                  <span className="font-mono meta-text" style={{ display: "block", marginBottom: "var(--space-2xs)" }}>
                    {item.type.toUpperCase()} {"//"} {item.date || "ONGOING"}
                  </span>
                  <h3 className="font-serif" style={{ fontSize: "1.5rem", marginTop: 0 }}>{item.title}</h3>
                </div>
                <p className="body-text" style={{ color: "var(--color-bg-graphite)", margin: "var(--space-sm) 0 0 0" }}>
                  {item.shortDescription}
                </p>
              </>
            )}
          </div>
        ))}
      </div>

      {/* Deep State Drawer Overlay */}
      <div className={`deep-drawer ${activeItem ? "open" : ""}`}>
        <button className="drawer-close" aria-label="Close details drawer" onClick={() => { setActiveItem(null); setActiveFeedbackType(null); }}>×</button>
        
        {activeItem && (
          <div className="drawer-content">
            <span className="font-mono meta-text" style={{ color: "var(--color-oxide-base)" }}>
              {activeItem.type.toUpperCase()} {"//"} {activeItem.date}
            </span>
            <h2 className="font-serif monumental-text" style={{ fontSize: "clamp(3rem, 6vw, 5rem)", margin: "var(--space-sm) 0" }}>
              {activeItem.title}
            </h2>
            
            <div style={{ display: "flex", gap: "var(--space-xs)", flexWrap: "wrap", marginBottom: "var(--space-lg)" }}>
              {activeItem.tags.map(tag => (
                <span key={tag} className="font-mono meta-text" style={{ border: "var(--border-hairline)", padding: "2px 8px" }}>
                  {tag}
                </span>
              ))}
            </div>

            <p className="body-text" style={{ fontSize: "1.25rem" }}>
              {activeItem.description}
            </p>

            {activeItem.externalUrl && (
              <div style={{ marginTop: "var(--space-lg)" }}>
                <a 
                  href={activeItem.externalUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="font-mono meta-text"
                  style={{ display: "inline-block", borderBottom: "1px solid var(--color-oxide-base)" }}
                >
                  VIEW EXTERNAL SOURCE ↗
                </a>
              </div>
            )}

            {/* Contextual Feedback Layer for Projects */}
            {activeItem.type === "Project" && (
              <div style={{ marginTop: "var(--space-xl)", borderTop: "var(--border-hairline)", paddingTop: "var(--space-md)" }}>
                <h3 className="font-sans" style={{ fontSize: "1.25rem", marginBottom: "var(--space-sm)" }}>Signal</h3>
                
                {!activeFeedbackType ? (
                  <div style={{ display: "flex", gap: "var(--space-sm)", flexWrap: "wrap" }}>
                    <button className="filter-btn" style={{ borderBottom: "1px solid var(--color-bg-ink)" }} onClick={() => setActiveFeedbackType("bug")}>FOUND A BUG?</button>
                    <button className="filter-btn" style={{ borderBottom: "1px solid var(--color-bg-ink)" }} onClick={() => setActiveFeedbackType("idea")}>HAVE AN IDEA?</button>
                    <button className="filter-btn" style={{ borderBottom: "1px solid var(--color-bg-ink)" }} onClick={() => setActiveFeedbackType("collaborate")}>WANT TO COLLABORATE?</button>
                  </div>
                ) : (
                  <FeedbackForm 
                    type={activeFeedbackType} 
                    projectId={activeItem.id} 
                    onCancel={() => setActiveFeedbackType(null)} 
                    onSuccess={() => setActiveFeedbackType(null)}
                  />
                )}
              </div>
            )}
            
            {activeItem.relatedItems && activeItem.relatedItems.length > 0 && (
              <div style={{ marginTop: "var(--space-xl)", borderTop: "var(--border-hairline)", paddingTop: "var(--space-md)" }}>
                <h3 className="font-sans" style={{ fontSize: "1.25rem", marginBottom: "var(--space-sm)" }}>Related Context</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-xs)" }}>
                  {activeItem.relatedItems.map(relId => (
                    <span key={relId} className="font-mono meta-text" style={{ color: "var(--color-bg-graphite)" }}>
                      {/* For V1, just showing the ID, in V2 this would be a full card */}
                      ↳ {relId}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
