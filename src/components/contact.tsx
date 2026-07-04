import { useState } from "react";
import type { ChangeEvent } from "react";
import { useGoogleFonts } from "./google-font";
import { Reveal } from "./about";

const WHATSAPP_NUMBER = "237683246957";

function buildWhatsAppLink(name: string, email: string, message: string): string {
  const text = [
    "Nouveau message depuis le portfolio :",
    `Nom : ${name}`,
    `Email : ${email}`,
    "",
    message,
  ].join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function Contact() {
  useGoogleFonts();
  const [sent, setSent] = useState(false);

  function handleSubmit(e: ChangeEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");

    const url = buildWhatsAppLink(name, email, message);
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
    form.reset();
    setTimeout(() => setSent(false), 4000);
  }

  return (
    <section id="contact" className="contact-section">
      <Reveal className="contact-container">
        <span className="eyebrow">Contact</span>
        <h2 className="section-title">Parlons de votre projet</h2>
        <form onSubmit={handleSubmit} className="contact-form">
          <div className="contact-row">
            <div className="field-underline">
              <label className="field-label">Nom</label>
              <input type="text" name="name" required className="field-input" />
            </div>
            <div className="field-underline">
              <label className="field-label">Email</label>
              <input type="email" name="email" required className="field-input" />
            </div>
          </div>
          <div className="field-underline">
            <label className="field-label">Message</label>
            <textarea rows={4} name="message" required className="field-input field-textarea" />
          </div>
          <div>
            <button type="submit" className="nav-cta btn-pill">
              {sent ? "Ouverture de WhatsApp ✓" : "Envoyer via WhatsApp"}
            </button>
            {sent && (
              <p className="contact-note">
                Une fenêtre WhatsApp s'est ouverte avec ton message pré-rempli — il ne reste plus
                qu'à cliquer sur "Envoyer" là-bas.
              </p>
            )}
          </div>
        </form>
      </Reveal>
    </section>
  );
}