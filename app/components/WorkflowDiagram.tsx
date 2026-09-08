"use client";

import { useEffect, useRef, useState } from "react";

type NodeData = {
  id: string;
  label: string;
  type: "primary" | "secondary";
  x: number;
  y: number;
  description: string;
};

// We will use a fixed coordinate system that is very tall.
// viewBox: "0 0 1200 3000"
const NODES: NodeData[] = [
  // Primary Flow
  { id: "idea", label: "IDEA", type: "primary", x: 600, y: 300, description: "The raw signal. Usually scribbled on whatever is closest." },
  { id: "think", label: "THINK", type: "primary", x: 600, y: 700, description: "Connecting the dots. Building the knowledge graph." },
  { id: "plan", label: "PLAN", type: "primary", x: 600, y: 1100, description: "Setting constraints. Defining the architecture." },
  { id: "build", label: "BUILD", type: "primary", x: 600, y: 1500, description: "Writing the code. 32 failed attempts before 1 success." },
  { id: "publish", label: "PUBLISH", type: "primary", x: 600, y: 1900, description: "Shipping the raw form to production." },
  { id: "iterate", label: "ITERATE", type: "primary", x: 600, y: 2300, description: "Doing it again, but better." },
  
  // Secondary Nodes / Tools
  { id: "obsidian", label: "OBSIDIAN", type: "secondary", x: 300, y: 650, description: "The local markdown vault." },
  { id: "excalidraw", label: "EXCALIDRAW", type: "secondary", x: 900, y: 750, description: "Spatial reasoning and messy boxes." },
  { id: "notion", label: "NOTION", type: "secondary", x: 300, y: 1050, description: "Project management." },
  { id: "calendar", label: "CALENDAR", type: "secondary", x: 900, y: 1150, description: "If it's not scheduled, it's not real." },
  { id: "github", label: "GITHUB", type: "secondary", x: 900, y: 1500, description: "Version control. The permanent record." },
  { id: "feedback", label: "FEEDBACK", type: "secondary", x: 900, y: 2100, description: "Learning why it broke." }
];

export function WorkflowDiagram() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(1000);
  
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      
      // Calculate how far the top of the SVG is from the center of the viewport
      const centerY = window.innerHeight / 2;
      // rect.top is the position of the top of the container relative to the viewport.
      // So the absolute pixel Y coordinate inside the SVG that is currently at the center of the viewport is:
      // (centerY - rect.top) * scaleFactor
      
      // We need to know the rendered height of the container to map to the 3000px viewBox.
      const scaleFactor = 3000 / rect.height;
      const svgYAtCenter = (centerY - rect.top) * scaleFactor;
      
      setScrollY(svgYAtCenter);
      setViewportHeight(window.innerHeight * scaleFactor);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    }
  }, []);

  return (
    <div 
      ref={containerRef} 
      style={{ 
        width: "100%", 
        height: "350vh", // Makes it a long scrollable section natively
        position: "relative",
        backgroundColor: "var(--color-bg-paper)",
        overflow: "hidden",
        borderTop: "var(--border-hairline)",
        borderBottom: "var(--border-hairline)"
      }}
    >
      {/* Title that stays fixed while you scroll through the blueprint */}
      <div style={{ position: "sticky", top: "15vh", zIndex: 10, pointerEvents: "none", display: "flex", justifyContent: "center" }}>
         <div style={{ textAlign: "center", backgroundColor: "var(--color-bg-paper)", padding: "var(--space-md)", border: "var(--border-hairline)", boxShadow: "0 10px 30px rgba(0,0,0,0.02)" }}>
           <h2 className="font-serif section-text" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", margin: 0, letterSpacing: "-0.02em" }}>
             I turn an idea into something real<br/>through a messy but repeatable process.
           </h2>
         </div>
      </div>

      <svg 
        viewBox="0 0 1200 3000" 
        style={{ 
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "100%",
          minWidth: "1200px",
          height: "100%"
        }}
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--color-bg-ink)" opacity="0.4" />
          </marker>
          <marker id="arrow-oxide" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--color-oxide-base)" />
          </marker>
        </defs>

        {/* Blueprint Grid */}
        <pattern id="blueprint-grid-vertical" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--color-bg-ink)" strokeWidth="0.5" opacity="0.05" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#blueprint-grid-vertical)" />

        {/* Connecting Paths */}
        <g fill="none" strokeWidth="2">
          {/* Main vertical spine - draws progressively as you scroll */}
          <path 
            d="M 600 350 L 600 700 L 600 1100 L 600 1500 L 600 1900 L 600 2300" 
            stroke="var(--color-oxide-base)" 
            strokeDasharray="2000" 
            strokeDashoffset={Math.max(0, 2000 - (scrollY * 0.8))} 
            style={{ transition: "stroke-dashoffset 0.1s linear" }}
          />

          {/* Iterate Loop Back */}
          <path 
            d="M 600 2300 C 200 2300, 100 1500, 100 700 C 100 700, 600 700, 600 700" 
            stroke="var(--color-oxide-base)" 
            strokeDasharray="12 12" 
            opacity={scrollY > 2000 ? 1 : 0}
            style={{ transition: "opacity 1s ease" }}
            markerEnd="url(#arrow-oxide)"
          />

          {/* Secondary Connections */}
          <g stroke="var(--color-bg-ink)" opacity="0.3" strokeDasharray="4 4" markerEnd="url(#arrow)">
            <path d="M 400 650 Q 500 650 550 680" />
            <path d="M 800 750 Q 700 750 650 720" />
            <path d="M 400 1050 Q 500 1050 550 1080" />
            <path d="M 800 1150 Q 700 1150 650 1120" />
            <path d="M 800 1500 L 680 1500" />
            <path d="M 900 2050 Q 900 1900 680 1900" />
          </g>
        </g>

        {/* Nodes */}
        {NODES.map((node) => {
          // Calculate distance from center of viewport to node Y
          const distance = Math.abs(scrollY - node.y);
          // Highlight threshold: if node is within half a viewport height
          const threshold = viewportHeight * 0.4; 
          
          let state = "receding"; // past node
          if (scrollY < node.y - threshold) state = "emerging";
          if (distance < threshold) state = "active";

          const isPrimary = node.type === "primary";
          
          let scale = 1;
          let opacity = 1;
          let blur = 0;
          
          if (state === "active") {
            scale = 1.1;
            opacity = 1;
            blur = 0;
          } else if (state === "receding") {
            scale = 0.9;
            opacity = 0.3;
            blur = 2;
          } else if (state === "emerging") {
            scale = 0.8;
            opacity = 0.1;
            blur = 4;
          }

          return (
            <g 
              key={node.id} 
              transform={`translate(${node.x}, ${node.y})`}
              style={{ 
                transition: "all 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
                opacity: opacity,
                transform: `translate(${node.x}px, ${node.y}px) scale(${scale})`,
                filter: `blur(${blur}px)`
              }}
            >
              {isPrimary ? (
                <>
                  <rect 
                    x="-80" 
                    y="-40" 
                    width="160" 
                    height="80" 
                    fill="var(--color-bg-paper)" 
                    stroke={state === "active" ? "var(--color-oxide-base)" : "var(--color-bg-ink)"} 
                    strokeWidth={state === "active" ? "4" : "2"}
                    rx="4"
                    style={{ filter: state === "active" ? "drop-shadow(6px 6px 0px var(--color-oxide-faded))" : "none" }}
                  />
                  <text 
                    x="0" 
                    y="5" 
                    textAnchor="middle" 
                    className="font-serif" 
                    style={{ fontSize: "28px", fontWeight: state === "active" ? "bold" : "normal", fill: state === "active" ? "var(--color-oxide-base)" : "var(--color-bg-ink)" }}
                  >
                    {node.label}
                  </text>
                </>
              ) : (
                <>
                  <path 
                    d={`M -60 -25 Q 0 -30 60 -25 Q 65 0 60 25 Q 0 30 -60 25 Q -65 0 -60 -25`} 
                    fill="var(--color-bg-paper)" 
                    stroke="var(--color-bg-ink)" 
                    strokeWidth="1.5" 
                  />
                  <text 
                    x="0" 
                    y="6" 
                    textAnchor="middle" 
                    className="font-mono meta-text" 
                    style={{ fontSize: "16px", fill: "var(--color-bg-ink)" }}
                  >
                    {node.label}
                  </text>
                </>
              )}

              {/* Annotation Text */}
              <text 
                x={isPrimary ? 120 : 0} 
                y={isPrimary ? 0 : 50} 
                textAnchor={isPrimary ? "start" : "middle"} 
                className="font-serif body-text" 
                style={{ 
                  fontSize: "18px", 
                  fontStyle: "italic", 
                  fill: "var(--color-bg-graphite)"
                }}
              >
                {node.description}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
