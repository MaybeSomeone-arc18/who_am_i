"use client";

import { useEffect, useState } from "react";

export function HeroParallax() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* BACKGROUND LAYER */}
      <div 
        style={{ 
          position: "absolute", 
          top: 0, 
          left: 0, 
          right: 0, 
          bottom: "-20vh", // Extra space for parallax scrolling
          zIndex: 0, // FIXED: changed from -1 to 0 so it stays above body background
          transform: `translateY(${scrollY * 0.3}px)`,
          willChange: "transform"
        }}
      >
        <img 
          src="/hero_bg.jpg" 
          alt="Architectural environment" 
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", filter: "brightness(0.75) grayscale(0.3) contrast(1.2)" }} 
        />
      </div>
      
      {/* FOREGROUND & MICRO LAYERS */}
      <div 
        style={{ 
          height: "100vh", 
          width: "100%", 
          padding: "var(--space-md)", 
          display: "flex", 
          flexDirection: "column", 
          justifyContent: "space-between", 
          zIndex: 10, // FIXED: keep above background
          position: "relative", 
          boxSizing: "border-box" 
        }}
      >
        {/* Top Micro Elements */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", width: "100%", mixBlendMode: "difference", color: "var(--color-bg-paper)" }}>
          <div className="font-mono meta-text" style={{ fontSize: "0.75rem", opacity: 0.8, letterSpacing: "0.05em" }}>
            LIVING ARCHIVE V1.0<br/>[S.K.]
          </div>
          <div className="font-mono meta-text" style={{ fontSize: "0.75rem", textAlign: "right", opacity: 0.8, letterSpacing: "0.05em" }}>
            AI / SOFTWARE / DESIGN / COMMUNITY / WRITING
          </div>
        </div>

        {/* Bottom Foreground Elements */}
        <div style={{ display: "flex", flexDirection: "column", mixBlendMode: "difference", color: "var(--color-bg-paper)" }}>
          <div style={{ alignSelf: "flex-end", maxWidth: "320px", marginBottom: "var(--space-md)", marginRight: "4vw" }}>
            <p className="font-serif body-text" style={{ margin: 0, fontSize: "1.25rem", lineHeight: 1.4, opacity: 0.9 }}>
              I like figuring out how things work. Then I build them.
            </p>
          </div>
          
          <h1 
            className="font-serif" 
            style={{ 
              margin: 0, 
              lineHeight: 0.8, // Slightly increased to prevent descender clipping 
              fontSize: "clamp(4rem, 14vw, 20rem)", // Slightly reduced max bound to prevent flex container blowout
              letterSpacing: "-0.04em",
              transform: `translateY(${scrollY * -0.1}px) translateX(-0.5vw)`,
              willChange: "transform"
            }}
          >
            SANSKAR<br />KHARYA
          </h1>
        </div>
      </div>
    </>
  );
}
