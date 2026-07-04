import { useGoogleFonts } from "./google-font";

export function Footer() {
  useGoogleFonts();
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span className="footer-logo">Jorvan Djoum</span>
        <div className="footer-links">
          <a href="mailto:jorvandjoumpro@gmail.com">Email</a>
          <a target="_blank" rel="noopener noreferrer" href="https://linkedin.com/in/jorvandjoum">LinkedIn</a>
          <a target="_blank" rel="noopener noreferrer" href="https://github.com/Jorvan-Kleiv">GitHub</a>
        </div>
        <span className="footer-copy">&copy; 2026 - Tous droits réservés</span>
      </div>
    </footer>
  );
}