import { useCallback, useEffect, useRef, useState } from "react";

const NAV_ITEMS = [
  { num: "01", label: "À propos", href: "#about" },
  { num: "02", label: "Compétences", href: "#aptitudes" },
  { num: "03", label: "Projets", href: "#projets" },
  { num: "04", label: "Témoignages", href: "#temoignages" },
  { num: "05", label: "Contact", href: "#contact" },
];
 
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLDivElement | null>(null);
 
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const toggleMenu = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setMenuOpen((v) => !v);
  }, []);
 
  useEffect(() => {
    function onDocClick(e: MouseEvent | any) {
      if (menuOpen && navRef.current && !navRef.current.contains(e.target)) {
        closeMenu();
      }
    }
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [menuOpen, closeMenu]);
 
  return (
    <header className="nav-header">
      <nav ref={navRef} className={`nav-pill ${menuOpen ? "open" : ""}`}>
        <div className="nav-pill-inner">
          <div className="nav-topbar">
            <a href="#hero" className="nav-logo">Jorvan</a>
            <button onClick={toggleMenu} aria-label="Ouvrir le menu" className="nav-burger">
              <span className="nav-bar nav-bar-1" />
              <span className="nav-bar nav-bar-2" />
            </button>
          </div>
 
          <div className="nav-menu">
            <ul className="nav-list">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} onClick={closeMenu} className="nav-item">
                    <span className="nav-item-num">{item.num}</span>
                    <span className="menu-link">
                      <span className="line">{item.label}</span>
                      <span className="line-copy">{item.label}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
 
            <div className="nav-footer-block">
              <div className="nav-hairline-light" />
              <div className="nav-contact-row">
                <p>Douala, Cameroun</p>
                <a href="mailto:jorvandjoumpro@gmail.com">jorvandjoumpro@gmail.com</a>
                <div className="nav-contact-links">
                  <a href="https://github.com/Jorvan-Kleiv" target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}