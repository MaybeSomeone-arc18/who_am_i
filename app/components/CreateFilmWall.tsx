"use client";

import { useRef, useEffect } from "react";
import creativeData from "../../content/creative.json";

export function CreateFilmWall() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Subtle horizontal scroll parallax/velocity effect
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let isScrolling: ReturnType<typeof setTimeout>;
    
    const handleScroll = () => {
      // Add a subtle class when actively scrolling horizontally
      container.classList.add("is-scrolling");
      
      window.clearTimeout(isScrolling);
      isScrolling = setTimeout(() => {
        container.classList.remove("is-scrolling");
      }, 150);
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div 
      className="create-film-wall-wrapper" 
      style={{ 
        width: "100%", 
        paddingBottom: "var(--space-3xl)" 
      }}
    >
      <div 
        ref={scrollContainerRef}
        className="film-wall-scroll-container"
        style={{
          display: "flex",
          gap: "var(--space-2xl)",
          overflowX: "auto",
          padding: "0 var(--space-xl)",
          paddingRight: "10vw", // Allow scroll past last item
          scrollSnapType: "x mandatory",
          WebkitOverflowScrolling: "touch",
          scrollbarWidth: "none", // Firefox
          msOverflowStyle: "none" // IE/Edge
        }}
      >
        <style dangerouslySetInnerHTML={{__html: `
          .film-wall-scroll-container::-webkit-scrollbar {
            display: none;
          }
          .film-wall-item {
            transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s ease;
            scroll-snap-align: center;
          }
          .is-scrolling .film-wall-item {
            transform: scale(0.98);
            opacity: 0.9;
          }
        `}} />

        {creativeData.map((item, index) => {
          // Create varied scales and aspect ratios artificially based on index
          let height = "60vh";
          let width = "40vw";
          let minWidth = "400px";

          // Occasional full-bleed/massive image
          if (index === 2) {
            height = "80vh";
            width = "80vw";
            minWidth = "800px";
          } else if (index % 2 !== 0) {
            height = "50vh";
            width = "30vw";
            minWidth = "300px";
          }

          return (
            <div 
              key={item.id} 
              className="film-wall-item"
              style={{ 
                flex: `0 0 ${width}`, 
                minWidth,
                height,
                display: "flex",
                flexDirection: "column",
                position: "relative"
              }}
            >
              {/* Honest Placeholder Frame */}
              <div 
                style={{ 
                  flexGrow: 1, 
                  border: "1px dashed var(--color-bg-ink)",
                  opacity: 0.4,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "var(--color-bg-paper)",
                  position: "relative",
                  overflow: "hidden"
                }}
              >
                {/* Visual placeholder noise/grid */}
                <div style={{
                  position: "absolute",
                  inset: 0,
                  opacity: 0.05,
                  backgroundImage: "radial-gradient(var(--color-bg-ink) 1px, transparent 0)",
                  backgroundSize: "20px 20px"
                }} />

                <div className="font-mono meta-text" style={{ textAlign: "center", zIndex: 1 }}>
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" style={{ marginBottom: "var(--space-sm)", margin: "0 auto" }}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18M3 21h18M3 21L21 3" />
                  </svg>
                  <div style={{ letterSpacing: "0.1em", marginBottom: "var(--space-3xs)" }}>MEDIA_UNAVAILABLE</div>
                  <div style={{ fontSize: "0.65rem", opacity: 0.6 }}>LOCAL_SOURCE_NOT_FOUND</div>
                </div>

                <div 
                  className="font-mono" 
                  style={{ 
                    position: "absolute", 
                    bottom: "var(--space-sm)", 
                    left: "var(--space-sm)", 
                    fontSize: "0.6rem", 
                    opacity: 0.5,
                    textTransform: "uppercase"
                  }}
                >
                  FORMAT: {item.format} <br/>
                  TOOL: {item.tool}
                </div>
              </div>

              {/* Quiet Labels */}
              <div style={{ marginTop: "var(--space-md)", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <h3 className="font-serif section-text" style={{ fontSize: "1.5rem", margin: "0 0 var(--space-3xs) 0", letterSpacing: "-0.01em" }}>
                    {item.title}
                  </h3>
                  <p className="body-text" style={{ margin: 0, color: "var(--color-bg-graphite)", fontSize: "0.95rem" }}>
                    {item.description}
                  </p>
                </div>
                <div className="font-mono meta-text" style={{ fontSize: "0.7rem", color: "var(--color-oxide-base)", textAlign: "right" }}>
                  [{item.type.toUpperCase()}]
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
