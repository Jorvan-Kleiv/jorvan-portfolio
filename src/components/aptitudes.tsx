import { useEffect, useRef } from "react";
 
interface Aptitude {
  num: string;
  title: string;
  desc: string;
}
 
const APTITUDES: Aptitude[] = [
  { num: "01", title: "Frontend", desc: "Interfaces réactives et soignées avec Vue.js, Nuxt 4, React et Tailwind CSS, pensées pour l'expérience utilisateur." },
  { num: "02", title: "Backend", desc: "Architectures robustes en Java / Spring Boot, Laravel et .NET, sécurité, bases de données et API REST." },
  { num: "03", title: "DevOps", desc: "Conteneurisation et déploiement avec Docker et Kubernetes, bases Linux solides pour livrer sereinement." },
  { num: "04", title: "UI / UX Design", desc: "Conception d'interfaces claires et cohérentes, du wireframe à l'interface finale, centrées sur l'usage." },
];
function useRevealOnScroll() {
  const containerRef = useRef<HTMLElement>(null);
 
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const els = root.querySelectorAll<HTMLElement>(".reveal-up");
 
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -10% 0px" }
    );
 
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
 
  return containerRef;
}
 
export function Aptitudes() {
  const containerRef = useRevealOnScroll();
 
  return (
    <section id="aptitudes" ref={containerRef} className="aptitudes-section">
      <div className="aptitudes-container">
        <p className="reveal-up aptitudes-eyebrow">02 — Aptitudes</p>
        <h2 className="reveal-up aptitudes-title">Ce que je fais</h2>
 
        <div className="hairline" />
 
        {APTITUDES.map((apt) => (
          <div key={apt.num}>
            <div className="apt-row reveal-up">
              <div className="apt-left">
                <span className="apt-num">{apt.num}</span>
                <h3 className="apt-title">{apt.title}</h3>
              </div>
              <p className="apt-desc">{apt.desc}</p>
              <span className="apt-arrow" aria-hidden="true">→</span>
            </div>
            <div className="hairline" />
          </div>
        ))}
      </div>
    </section>
  );
}
 