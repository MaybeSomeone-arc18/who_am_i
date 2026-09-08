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

const NODES: NodeData[] = [
  // Primary Flow
  { id: "idea", label: "IDEA", type: "primary", x: 100, y: 350, description: "The raw signal. Usually scribbled on whatever is closest." },
  { id: "think", label: "THINK", type: "primary", x: 300, y: 320, description: "Connecting the dots. Building the knowledge graph." },
  { id: "plan", label: "PLAN", type: "primary", x: 550, y: 340, description: "Setting constraints. Defining the architecture." },
  { id: "build", label: "BUILD", type: "primary", x: 800, y: 310, description: "Writing the code. 32 failed attempts before 1 success." },
  { id: "publish", label: "PUBLISH", type: "primary", x: 1050, y: 360, description: "Shipping the raw form to production." },
  { id: "iterate", label: "ITERATE", type: "primary", x: 550, y: 650, description: "Doing it again, but better." },
  
  // Secondary Nodes / Tools
  { id: "obsidian", label: "OBSIDIAN", type: "secondary", x: 280, y: 480, description: "The local markdown vault." },
  { id: "excalidraw", label: "EXCALIDRAW", type: "secondary", x: 350, y: 150, description: "Spatial reasoning and messy boxes." },
  { id: "notion", label: "NOTION", type: "secondary", x: 500, y: 200, description: "Project management." },
  { id: "calendar", label: "CALENDAR", type: "secondary", x: 620, y: 180, description: "If it's not scheduled, it's not real." },
  { id: "github", label: "GITHUB", type: "secondary", x: 850, y: 160, description: "Version control. The permanent record." },
  { id: "feedback", label: "FEEDBACK", type: "secondary", x: 900, y: 550, description: "Learning why it broke." }
];

export function WorkflowDiagram() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate scroll progress through the component
      const totalDistance = windowHeight + rect.height;
      const currentDistance = windowHeight - rect.top;
      
      const rawProgress = currentDistance / totalDistance;
      const clampedProgress = Math.min(Math.max(rawProgress, 0), 1);
      
      setScrollProgress(clampedProgress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Determine active stage based on scroll progress
  // 0.0 - 0.2: IDEA -> THINK
  // 0.2 - 0.4: THINK -> PLAN
  // 0.4 - 0.6: PLAN -> BUILD
  // 0.6 - 0.8: BUILD -> PUBLISH
  // 0.8 - 1.0: PUBLISH -> ITERATE -> THINK
  let activePrimaryNode = "idea";
  if (scrollProgress > 0.15) activePrimaryNode = "think";
  if (scrollProgress > 0.35) activePrimaryNode = "plan";
  if (scrollProgress > 0.55) activePrimaryNode = "build";
  if (scrollProgress > 0.75) activePrimaryNode = "publish";
  if (scrollProgress > 0.90) activePrimaryNode = "iterate";

  return (
    <div 
      ref={containerRef} 
      style={{ 
        width: "100%", 
        minHeight: "120vh", 
        position: "relative", 
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "var(--space-xl) 0"
      }}
    >
      <div 
        style={{ 
          width: "90%", 
          maxWidth: "1400px", 
          height: "80vh", 
          position: "sticky",
          top: "10vh",
          border: "var(--border-hairline)",
          backgroundColor: "var(--color-bg-paper)",
          boxShadow: "var(--shadow-offset)",
          overflow: "hidden"
        }}
      >
        <svg 
          viewBox="0 0 1200 800" 
          style={{ width: "100%", height: "100%" }}
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--color-bg-ink)" opacity="0.7" />
            </marker>
            <marker id="arrow-oxide" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--color-oxide-base)" />
            </marker>
          </defs>

          {/* Grid Background to feel like a blueprint */}
          <pattern id="blueprint-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--color-bg-ink)" strokeWidth="0.5" opacity="0.1" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#blueprint-grid)" />

          {/* Paths */}
          <g fill="none" strokeWidth="2" strokeDasharray="3000" strokeDashoffset={3000 * (1 - scrollProgress)} style={{ transition: "stroke-dashoffset 0.1s linear" }}>
            {/* Primary Main Line */}
            <path d="M 120 350 Q 200 320 280 320" stroke="var(--color-oxide-base)" markerEnd="url(#arrow-oxide)" />
            <path d="M 330 320 C 400 310, 480 360, 530 340" stroke="var(--color-oxide-base)" markerEnd="url(#arrow-oxide)" />
            <path d="M 580 340 Q 680 290 780 310" stroke="var(--color-oxide-base)" markerEnd="url(#arrow-oxide)" />
            <path d="M 830 310 C 900 330, 980 340, 1030 360" stroke="var(--color-oxide-base)" markerEnd="url(#arrow-oxide)" />
            
            {/* Feedback / Iterate Loop */}
            <path d="M 1030 380 C 1000 500, 950 550, 910 550" stroke="var(--color-oxide-base)" strokeDasharray="8 8" markerEnd="url(#arrow-oxide)" />
            <path d="M 870 550 C 750 550, 650 650, 580 650" stroke="var(--color-oxide-base)" strokeDasharray="8 8" markerEnd="url(#arrow-oxide)" />
            <path d="M 520 650 C 400 650, 300 450, 300 340" stroke="var(--color-oxide-base)" strokeDasharray="8 8" markerEnd="url(#arrow-oxide)" />
            
            {/* Secondary Connections */}
            <g stroke="var(--color-bg-ink)" opacity="0.3" strokeDasharray="4 4" markerEnd="url(#arrow)">
              <path d="M 290 460 Q 300 400 300 340" />
              <path d="M 340 170 Q 310 240 310 300" />
              <path d="M 510 220 Q 530 280 540 320" />
              <path d="M 610 200 Q 580 270 560 320" />
              <path d="M 840 180 Q 810 240 810 290" />
            </g>
          </g>

          {/* Nodes Rendering */}
          {NODES.map((node) => {
            const isActive = activePrimaryNode === node.id;
            const isPrimary = node.type === "primary";
            
            return (
              <g 
                key={node.id} 
                transform={`translate(${node.x}, ${node.y})`}
                style={{ 
                  transition: "all 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
                  opacity: (isPrimary || scrollProgress > 0.1) ? (isActive ? 1 : (isPrimary ? 0.7 : 0.4)) : 0,
                  transform: `translate(${node.x}px, ${node.y}px) scale(${isActive ? 1.1 : 1})`
                }}
              >
                {isPrimary ? (
                  <>
                    <rect 
                      x="-40" 
                      y="-25" 
                      width="80" 
                      height="50" 
                      fill="var(--color-bg-paper)" 
                      stroke={isActive ? "var(--color-oxide-base)" : "var(--color-bg-ink)"} 
                      strokeWidth={isActive ? "3" : "1.5"}
                      rx="4"
                      style={{ filter: isActive ? "drop-shadow(4px 4px 0px var(--color-oxide-faded))" : "none" }}
                    />
                    <text 
                      x="0" 
                      y="5" 
                      textAnchor="middle" 
                      className="font-serif" 
                      style={{ fontSize: "16px", fontWeight: isActive ? "bold" : "normal", fill: isActive ? "var(--color-oxide-base)" : "var(--color-bg-ink)" }}
                    >
                      {node.label}
                    </text>
                  </>
                ) : (
                  <>
                    {/* Hand-drawn style boxes for secondary nodes */}
                    <path 
                      d={`M -40 -15 Q 0 -18 40 -15 Q 43 0 40 15 Q 0 18 -40 15 Q -43 0 -40 -15`} 
                      fill="transparent" 
                      stroke="var(--color-bg-ink)" 
                      strokeWidth="1" 
                    />
                    <text 
                      x="0" 
                      y="4" 
                      textAnchor="middle" 
                      className="font-mono meta-text" 
                      style={{ fontSize: "10px", fill: "var(--color-bg-ink)" }}
                    >
                      {node.label}
                    </text>
                  </>
                )}

                {/* Annotation Text */}
                {(isActive || !isPrimary) && (
                  <text 
                    x={isPrimary ? 0 : 50} 
                    y={isPrimary ? 45 : 4} 
                    textAnchor={isPrimary ? "middle" : "start"} 
                    className="font-serif body-text" 
                    style={{ 
                      fontSize: "12px", 
                      fontStyle: "italic", 
                      fill: "var(--color-bg-graphite)",
                      opacity: isActive ? 1 : 0.6
                    }}
                  >
                    {node.description}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
