"use client";

import { useEffect, useRef, useState } from "react";

type NodeData = {
  id: string;
  label: string;
  x: number;
  y: number;
  description: string;
};

const NODES: NodeData[] = [
  { id: "idea", label: "IDEA", x: 50, y: 150, description: "The raw signal. Usually scribbled on whatever is closest." },
  { id: "think", label: "THINK", x: 200, y: 150, description: "Connecting the dots. Building the knowledge graph." },
  { id: "obsidian", label: "OBSIDIAN", x: 200, y: 250, description: "The local markdown vault. Where ideas sediment." },
  { id: "excalidraw", label: "EXCALIDRAW", x: 350, y: 150, description: "Spatial reasoning. Moving boxes until the architecture makes sense." },
  { id: "plan", label: "PLAN", x: 500, y: 150, description: "Setting the constraints. Breaking the architecture into tasks." },
  { id: "notion", label: "NOTION/CALENDAR", x: 500, y: 250, description: "If it's not scheduled, it's not real." },
  { id: "build", label: "BUILD", x: 650, y: 150, description: "Writing the code. The 32 failed attempts before the 1 success." },
  { id: "github", label: "GITHUB", x: 650, y: 50, description: "Version control. The permanent record." },
  { id: "publish", label: "PUBLISH", x: 800, y: 150, description: "Shipping it." },
  { id: "feedback", label: "FEEDBACK", x: 800, y: 250, description: "Learning why it broke." },
  { id: "iterate", label: "ITERATE", x: 400, y: 350, description: "Doing it again, but better." }
];

export function WorkflowDiagram() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeNode, setActiveNode] = useState<NodeData | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} style={{ width: "100%", position: "relative" }}>
      {/* Tooltip Overlay */}
      <div 
        style={{
          minHeight: "80px",
          marginBottom: "var(--space-md)",
          padding: "var(--space-sm)",
          border: "var(--border-hairline)",
          backgroundColor: "var(--color-bg-stone)",
          opacity: activeNode ? 1 : 0,
          transition: "opacity var(--transition-fast)",
        }}
      >
        {activeNode ? (
          <>
            <div className="font-mono meta-text" style={{ color: "var(--color-oxide-base)", marginBottom: "var(--space-3xs)" }}>
              {activeNode.id.toUpperCase()}
            </div>
            <div className="font-sans" style={{ fontSize: "1.125rem" }}>
              {activeNode.description}
            </div>
          </>
        ) : (
          <div className="font-mono meta-text" style={{ opacity: 0.5 }}>
            Hover a node to inspect...
          </div>
        )}
      </div>

      {/* SVG Diagram */}
      <div style={{ width: "100%", overflowX: "auto", borderTop: "var(--border-hairline)", borderBottom: "var(--border-hairline)", padding: "var(--space-lg) 0" }}>
        <svg 
          viewBox="0 0 900 400" 
          style={{ width: "100%", minWidth: "800px", height: "auto" }}
          role="img"
          aria-label="Workflow diagram showing the idea to execution loop"
        >
          {/* Main timeline path */}
          <path 
            className={`workflow-path ${isVisible ? "draw" : ""}`} 
            d="M 50 150 L 200 150 L 350 150 L 500 150 L 650 150 L 800 150" 
          />
          
          {/* Branch paths */}
          <path className={`workflow-path ${isVisible ? "draw" : ""}`} d="M 200 150 L 200 250" style={{ transitionDelay: "0.2s" }} />
          <path className={`workflow-path ${isVisible ? "draw" : ""}`} d="M 500 150 L 500 250" style={{ transitionDelay: "0.4s" }} />
          <path className={`workflow-path ${isVisible ? "draw" : ""}`} d="M 650 150 L 650 50" style={{ transitionDelay: "0.6s" }} />
          <path className={`workflow-path ${isVisible ? "draw" : ""}`} d="M 800 150 L 800 250" style={{ transitionDelay: "0.8s" }} />
          
          {/* Feedback loop path */}
          <path 
            className={`workflow-path ${isVisible ? "draw" : ""}`} 
            d="M 800 250 L 800 350 L 400 350 L 200 150" 
            strokeDasharray="4 4"
            style={{ transitionDelay: "1s" }}
          />

          {/* Nodes */}
          {NODES.map((node, i) => (
            <g 
              key={node.id} 
              className={`workflow-node ${activeNode?.id === node.id ? "active" : ""}`}
              onMouseEnter={() => setActiveNode(node)}
              onMouseLeave={() => setActiveNode(null)}
              style={{ opacity: isVisible ? 1 : 0, transition: `opacity 0.5s ease ${i * 0.1}s` }}
            >
              <rect x={node.x - 4} y={node.y - 4} width="8" height="8" />
              <text x={node.x} y={node.y - 12} textAnchor="middle">
                {node.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
