"use client";

import { useEffect, useState, useRef } from "react";

export function WhoEditorial() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate progress from 0 (top of viewport) to 1 (bottom of viewport)
      // When rect.top is at windowHeight, progress is 0. 
      // When rect.bottom is at 0, progress is 1.
      const totalDistance = windowHeight + rect.height;
      const currentDistance = windowHeight - rect.top;
      
      const rawProgress = currentDistance / totalDistance;
      const clampedProgress = Math.min(Math.max(rawProgress, 0), 1);
      
      setScrollProgress(clampedProgress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial calc
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div ref={containerRef} className="container grid-12" style={{ height: "100%" }}>
      {/* LEFT: Copy / Statement */}
      <div 
        style={{ 
          gridColumn: "1 / 8", 
          position: "relative", 
          zIndex: 2, 
          display: "flex", 
          flexDirection: "column", 
          justifyContent: "center",
          paddingLeft: "4vw",
          transform: `translateY(${(scrollProgress - 0.5) * -50}px)`,
          willChange: "transform",
          transition: "transform 0.1s ease-out"
        }}
      >
        <h2 
          className="font-serif" 
          style={{ 
            fontSize: "clamp(2.5rem, 5vw, 4.5rem)", 
            lineHeight: 1.05, 
            margin: 0,
            letterSpacing: "-0.02em",
            color: "var(--color-bg-ink)"
          }}
        >
          I like figuring out<br/>
          how things work.<br/>
          <span style={{ color: "var(--color-bg-graphite)" }}>Then I build them.</span><br/>
          Then I usually wonder<br/>
          if they could work better.
        </h2>
        
        <div style={{ marginTop: "var(--space-xl)", maxWidth: "400px", position: "relative" }}>
          <p className="body-text" style={{ margin: 0, color: "var(--color-bg-graphite)" }}>
            Mostly, I build software that connects good design with solid architecture. I operate as a system engineer, looking at the entire pipeline from the raw idea to the final deployed interface.
          </p>

          {/* Annotation Reveal */}
          <div 
            style={{ 
              position: "absolute", 
              top: "100%", 
              left: "-20px",
              marginTop: "var(--space-md)",
              opacity: scrollProgress > 0.4 ? 1 : 0,
              transform: `translateY(${scrollProgress > 0.4 ? 0 : 20}px) rotate(-3deg)`,
              transition: "opacity 0.8s ease, transform 0.8s ease",
              fontFamily: "var(--font-newsreader), serif",
              fontStyle: "italic",
              fontSize: "1.1rem",
              color: "var(--color-oxide-base)"
            }}
          >
            * Building the tools I want to use.
            <svg width="40" height="40" viewBox="0 0 100 100" style={{ position: "absolute", top: "-30px", right: "-30px", overflow: "visible" }}>
              <path d="M 10 90 Q 50 20 90 10" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M 80 5 L 90 10 L 85 20" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </div>

      {/* RIGHT: Dominant Visual */}
      <div 
        style={{ 
          gridColumn: "7 / 13", 
          position: "relative", 
          height: "85vh",
          display: "flex",
          alignItems: "center",
          transform: `translateY(${(scrollProgress - 0.5) * 80}px)`,
          willChange: "transform",
          transition: "transform 0.1s ease-out"
        }}
      >
        <div style={{ width: "100%", height: "100%", position: "relative" }}>
          <img 
            src="/who_bg.jpg" 
            alt="Ink and paper texture" 
            style={{ 
              width: "100%", 
              height: "100%", 
              objectFit: "cover", 
              objectPosition: "center", 
              border: "var(--border-hairline)" 
            }} 
          />
          
          {/* Image Metadata Annotation */}
          <div 
            style={{ 
              position: "absolute", 
              bottom: "-15px", 
              right: "-15px", 
              backgroundColor: "var(--color-bg-paper)", 
              padding: "var(--space-3xs) var(--space-2xs)", 
              border: "var(--border-hairline)",
              transform: `translateX(${scrollProgress > 0.4 ? 0 : 10}px)`,
              opacity: scrollProgress > 0.4 ? 1 : 0,
              transition: "all 0.6s ease-out 0.2s"
            }}
          >
            <span className="font-mono meta-text" style={{ fontSize: "0.65rem" }}>
              FIG. 1 / RAW FORM
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
