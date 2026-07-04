import { useGoogleFonts, useInView } from "./google-font";
import type { ElementType, HTMLAttributes } from "react";
interface RevealProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
}
 
export function Reveal({ as: Tag = "div", className = "", children, ...rest }: RevealProps) {
  const [ref, inView] = useInView();
  const Component = Tag as ElementType<HTMLAttributes<HTMLElement> & { ref?: typeof ref }>;
 
  return (
    <Component ref={ref} className={`reveal-up ${inView ? "in-view" : ""} ${className}`} {...rest}>
      {children}
    </Component>
  );
}
 

export function About() {
    const TECH_BADGES: string[] = [
        "HTML5", "CSS3 / Tailwind", "JavaScript", "Vue.js", "Nuxt 4", "Laravel",
        "Spring Boot", ".NET", "Node.js", "MySQL", "Docker", "Git", "Linux",
    ];
  useGoogleFonts();
  return (
    <section id="about" className="about-section">
      <Reveal className="about-container">
        <span className="eyebrow">À propos</span>
        <h2 className="section-title">Qui suis-je</h2>
 
        <div className="about-card">
          <p className="about-text">
            Je m'appelle Jorvan Djoum, titulaire d'un Bac+3 en Génie Logiciel. Curieux et polyvalent,
            je conçois des interfaces soignées côté <strong>frontend</strong>, je construis des
            services fiables côté <strong>backend</strong>, et je m'intéresse également au{" "}
            <strong>devops</strong> pour livrer des applications complètes, du code à la mise en
            production.
          </p>
 
          <div className="badge-row">
            {TECH_BADGES.map((tech) => (
              <span key={tech} className="badge">{tech}</span>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}