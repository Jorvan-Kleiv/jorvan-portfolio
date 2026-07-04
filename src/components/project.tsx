import { useGoogleFonts } from "./google-font";
import { Reveal } from "./about";
import alkebulanImg from "../assets/alkebulan.png";
import ecomImg from "../assets/ecom.png";

interface Project {
  title: string;
  tag: string;
  href: string;
  /** Chemin vers l'image (ex: "/projects/alkebulan.jpg" si placée dans /public/projects/) */
  image: string;
}

const PROJECTS: Project[] = [
  {
    title: "Alkebulan Technology",
    tag: "Site vitrine — voir le site ↗",
    href: "https://alkebulan-technology.tech/",
    image: alkebulanImg,
  },
  {
    title: "Mini E-commerce — Panier",
    tag: "Gestion de panier ↗",
    href: "https://myshopping-chart.vercel.app/",
    image: ecomImg,
  },
];

export function Projets() {
  useGoogleFonts();
  return (
    <section id="projets" className="projets-section">
      <Reveal className="projets-container">
        <span className="eyebrow">Travaux</span>
        <h2 className="section-title-lg">Projets réalisés</h2>

        <div className="projets-grid">
          {PROJECTS.map((p) => (
            <a
              key={p.title}
              href={p.href}
              target={p.href.startsWith("http") ? "_blank" : undefined}
              rel={p.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="project-card"
            >
              <div className="project-thumb">
                <img src={p.image} alt={p.title} />
              </div>
              <div className="project-scrim" />
              <div className="project-caption">
                <h3 className="project-title">{p.title}</h3>
                <p className="project-tag">{p.tag}</p>
              </div>
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}