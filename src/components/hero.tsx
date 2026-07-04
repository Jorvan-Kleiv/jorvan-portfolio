import { useEffect, useState } from "react";
import { useGoogleFonts } from "./google-font";

const MARQUEE_ITEMS: string[] = ["Frontend", "Backend", "DevOps", "UI / UX Design"];
 
function MarqueeGroup() {
  return (
    <span className="marquee-group">
      {MARQUEE_ITEMS.map((item) => (
        <span key={item} className="marquee-item">
          <span className="marquee-word">{item}</span>
          <span className="marquee-star">✦</span>
        </span>
      ))}
    </span>
  );
}
 
export function HeroSection() {
  useGoogleFonts();
  const [loaded, setLoaded] = useState(false);
 
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 200);
    return () => clearTimeout(t);
  }, []);
  const shown = loaded ? "shown" : "";
  return (
    <section id="hero" className="hero-section selection">
      <div className="hero-inner">
        <div className={`fade fade-1 hero-eyebrow ${shown}`}>
          <span className="hero-eyebrow-dot" />
          <span className="hero-eyebrow-text">Disponible pour de nouveaux projets</span>
        </div>
 
        <h1 className="hero-title">
          <span className="hero-line-wrap">
            <span className={`hero-line hero-line-1 ${shown}`}>Jorvan Djoum,<span className="hero-line-2">développeur web</span></span>
          </span>
          <span className="hero-line-wrap">
            <span className={`hero-line hero-line-3 ${shown}`}>&amp; web designer.</span>
          </span>
        </h1>
        <p className={`fade fade-2 hero-sub ${shown}`}>
          Je conçois des interfaces claires et je développe des applications complètes, du
          frontend au backend, avec le souci du détail à chaque étape.
        </p>
        <div className={`fade fade-2 hero-cta-row ${shown}`}>
          <a href="#projets" className="nav-cta btn-solid">Voir mes projets</a>
          <a href="#contact" className="nav-cta cta-outline btn-outline">Me contacter</a>
        </div>
      </div>
      <div className={`fade fade-3 hero-marquee-wrap ${shown}`}>
        <div className="marquee-track">
          <MarqueeGroup />
          <MarqueeGroup />
        </div>
      </div>
    </section>
  );
}