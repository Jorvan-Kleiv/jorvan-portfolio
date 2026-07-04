import { useRef } from "react";
import type { CSSProperties } from "react";
import { useGoogleFonts, useInView } from "./google-font";
import { Reveal } from "./about";

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  initials: string;
  targetRotate: number;
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote: "« Jorvan a su traduire notre vision en un site web à la fois moderne et fonctionnel. Un travail sérieux, livré avec soin. »",
    name: "Prince Leudjeu",
    role: "CEO, Alkebulan Technology",
    initials: "PL",
    targetRotate: -3,
  },
  {
    quote: "« Un développeur rigoureux et à l'écoute, qui va jusqu'au bout des détails. Toujours agréable de travailler avec lui. »",
    name: "Brice Tachom",
    role: "Collaborateur",
    initials: "BT",
    targetRotate: 2,
  },
  {
    quote: "« Jorvan combine sens du détail et rigueur technique. Le résultat final est toujours à la hauteur des attentes. »",
    name: "Awky__",
    role: "Collaborateur",
    initials: "A",
    targetRotate: -1.5,
  },
];

interface TestimonialCardProps extends Testimonial {
  delay: number;
}

function TestimonialCard({ quote, name, role, initials, targetRotate, delay }: TestimonialCardProps) {
  const [ref, inView] = useInView(0.2);
  const randomStart = useRef<{ x: number; rotate: number }  | any >({
    x: Math.random() * 60 - 30,
    rotate: targetRotate + (Math.random() * 14 - 7),
  });

  const cssVars = {
    "--start-x": `${randomStart.current.x}px`,
    "--start-rotate": `${randomStart.current.rotate}deg`,
    "--target-rotate": `${targetRotate}deg`,
    "--delay": `${delay}ms`,
  } as CSSProperties;

  return (
    <div ref={ref} className={`testimonial-card ${inView ? "shown" : ""}`} style={cssVars}>
      <p className="testimonial-quote">{quote}</p>
      <div className="testimonial-footer">
        <div className="testimonial-avatar">{initials}</div>
        <div>
          <p className="testimonial-name">{name}</p>
          <p className="testimonial-role">{role}</p>
        </div>
      </div>
    </div>
  );
}

export function Temoignages() {
  useGoogleFonts();
  return (
    <section id="temoignages" className="temoignages-section">
      <Reveal className="temoignages-container">
        <span className="eyebrow">Témoignages</span>
        <h2 className="section-title-xl">Ce qu'on dit de mon travail</h2>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.name} {...t} delay={i * 120} />
          ))}
        </div>
      </Reveal>
    </section>
  );
}