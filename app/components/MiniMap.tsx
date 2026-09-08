"use client";

import { useEffect, useState } from "react";

const scenes = [
  { id: "arrive", label: "01 ARRIVE" },
  { id: "who", label: "02 WHO" },
  { id: "journey", label: "03 JOURNEY" },
  { id: "process", label: "04 PROCESS" },
  { id: "write", label: "05 WRITE" },
  { id: "create", label: "06 CREATE" },
  { id: "everything", label: "07 EVERYTHING" },
  { id: "connect", label: "08 CONNECT" },
];

export function MiniMap() {
  const [activeId, setActiveId] = useState(scenes[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    scenes.forEach((scene) => {
      const element = document.getElementById(scene.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="nav-minimap" aria-label="Global Navigation">
      {scenes.map((scene) => (
        <div 
          key={scene.id} 
          className="nav-dot-container" 
          style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "flex-end", height: "24px" }}
        >
          <div 
            className="nav-label font-mono meta-text"
          >
            {scene.label}
          </div>
          <button
            onClick={() => scrollTo(scene.id)}
            className={`nav-dot ${activeId === scene.id ? "active" : ""}`}
            aria-label={`Scroll to ${scene.label}`}
            aria-current={activeId === scene.id ? "step" : undefined}
            style={{ border: "none", padding: 0 }}
          />
        </div>
      ))}
    </nav>
  );
}
