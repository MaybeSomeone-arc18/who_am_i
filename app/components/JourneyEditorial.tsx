"use client";

import { useEffect, useState, useRef } from "react";

const journeyYears = [
  {
    year: "2022",
    roles: [
      { title: "CREATIVE ARTS", subtitle: "PHOTOGRAPHY & DESIGN" }
    ],
    description: "Actively involved in film-making, video editing, and visual design. Building an eye for composition."
  },
  {
    year: "2023",
    roles: [
      { title: "KALVIUM COMMUNITY", subtitle: "MEMBER" }
    ],
    description: "Engaging with the tech community, building the early foundations of software development."
  },
  {
    year: "2024",
    roles: [
      { title: "FADA CLUB", subtitle: "CO-FOUNDER" },
      { title: "AZURE DEVELOPER COMMUNITY", subtitle: "UI/UX LEAD" }
    ],
    description: "Leading design initiatives, fostering developer communities, and learning to manage technical teams."
  },
  {
    year: "2025",
    roles: [
      { title: "SDG OLYMPIAD", subtitle: "PARTICIPANT" },
      { title: "FAC-CHECK.AI", subtitle: "CREATOR" }
    ],
    description: "Transitioning toward applied AI and competitive building. Focused on real-world problem solving."
  },
  {
    year: "2026",
    roles: [
      { title: "COMPUTER SCIENCE", subtitle: "THE HARD PIVOT" },
      { title: "SAARTHEYE-AI", subtitle: "ARCHITECT" }
    ],
    description: "Stopped all visual arts to focus 100% on software engineering. Building on-device AI companions and publishing technical architecture."
  }
];

export function JourneyEditorial() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollData, setScrollData] = useState<{ [key: number]: number }>({});

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const sections = containerRef.current.querySelectorAll('.journey-section');
      const windowHeight = window.innerHeight;
      
      const newScrollData: { [key: number]: number } = {};
      
      sections.forEach((sec, index) => {
        const rect = sec.getBoundingClientRect();
        // Progress within the section (0 when top enters viewport, 1 when bottom leaves top of viewport)
        // Since section is 200vh and sticky is 100vh:
        // rect.top = 0 means sticky is active.
        const progress = Math.min(Math.max(-rect.top / (rect.height - windowHeight), 0), 1);
        newScrollData[index] = progress;
      });
      
      setScrollData(newScrollData);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div ref={containerRef} style={{ width: "100%", position: "relative" }}>
      {/* Background Architectural Element that scales/moves globally across the whole journey */}
      <div 
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 0,
          overflow: "hidden",
          pointerEvents: "none"
        }}
      >
        <div style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}>
          {/* Subtle moving architectural block */}
          <div 
            style={{
              width: "40vw",
              height: "60vh",
              backgroundColor: "var(--color-bg-stone)",
              border: "var(--border-hairline-faded)",
              transform: `translateY(${((scrollData[2] || 0) - 0.5) * 100}px) scale(${1 + (scrollData[4] || 0) * 0.2}) rotate(${(scrollData[0] || 0) * 5}deg)`,
              transition: "transform 0.1s linear",
              opacity: 0.3
            }}
          />
        </div>
      </div>

      {journeyYears.map((yearData, index) => {
        const progress = scrollData[index] || 0;
        
        // When progress approaches 1, the element is about to be covered by the next one.
        // We apply a "compression" scale and fade effect.
        const scale = 1 - (progress * 0.05); // slight shrink
        const opacity = progress > 0.8 ? 1 - ((progress - 0.8) * 5) : 1; // fade out at the very end
        const translateY = progress * 50; // slight push down while scrolling

        return (
          <div 
            key={yearData.year} 
            className="journey-section"
            style={{ 
              height: "200vh", 
              position: "relative",
              zIndex: index + 1 
            }}
          >
            <div 
              style={{
                position: "sticky",
                top: 0,
                height: "100vh",
                width: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
                transform: `scale(${scale}) translateY(${translateY}px)`,
                opacity: opacity,
                willChange: "transform, opacity",
                backgroundColor: "var(--color-bg-paper)" // Solid background prevents seeing previous years directly, creating the pushing effect
              }}
            >
              {/* Massive Background Year */}
              <h2 
                className="font-serif monumental-text"
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  fontSize: "clamp(12rem, 35vw, 45rem)",
                  margin: 0,
                  color: "var(--color-bg-ink)",
                  opacity: 0.03,
                  pointerEvents: "none",
                  whiteSpace: "nowrap",
                  letterSpacing: "-0.05em",
                  zIndex: 0
                }}
              >
                {yearData.year}
              </h2>

              {/* Foreground Content */}
              <div style={{ position: "relative", zIndex: 1, textAlign: "center", padding: "var(--space-md)", maxWidth: "800px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-xl)" }}>
                  {yearData.roles.map((role, rIndex) => (
                    <div key={rIndex} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                      <h3 
                        className="font-serif" 
                        style={{ 
                          fontSize: "clamp(2rem, 5vw, 4rem)", 
                          margin: 0, 
                          lineHeight: 1,
                          letterSpacing: "-0.02em",
                          color: "var(--color-bg-ink)"
                        }}
                      >
                        {role.title}
                      </h3>
                      <span 
                        className="font-mono meta-text" 
                        style={{ 
                          marginTop: "var(--space-xs)",
                          color: "var(--color-ultra-flash)", // Using ultramarine visual language
                          fontSize: "0.85rem",
                          letterSpacing: "0.1em"
                        }}
                      >
                        {role.subtitle}
                      </span>
                    </div>
                  ))}
                </div>

                <div 
                  style={{ 
                    marginTop: "var(--space-2xl)", 
                    maxWidth: "400px", 
                    marginLeft: "auto", 
                    marginRight: "auto" 
                  }}
                >
                  <p 
                    className="body-text" 
                    style={{ 
                      margin: 0, 
                      color: "var(--color-bg-graphite)", 
                      fontSize: "1.1rem",
                      lineHeight: 1.5,
                      opacity: 0.8
                    }}
                  >
                    {yearData.description}
                  </p>
                </div>
              </div>

            </div>
          </div>
        );
      })}
    </div>
  );
}
