import Image from "next/image";

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section className="hero">
      <div className="hero-content fade-in">
        <a
          href="https://maps.app.goo.gl/jhre7KrGbmn5Qp6X8"
          target="_blank"
          rel="noopener noreferrer"
          className="location-badge"
        >
          📍 R. Juvenal Galeno, S/N - Aracoiaba, CE
        </a>

        <div className="logo-container">
          <Image
            src="/logo.jpeg"
            alt="SerenityFlow Logo"
            fill
            sizes="180px"
            style={{ objectFit: "cover" }}
            priority
          />
        </div>

        <h1>SerenityFlow</h1>
        <p className="subtitle">Massoterapia & Bem-Estar</p>
        <p className="hero-description">
          Permita-se relaxar. Alívio de tensões, drenagem linfática e massagens terapêuticas em um ambiente acolhedor com <strong>Rayssa Batista</strong>.
        </p>

        <div className="hero-buttons">
          <button
            className="cta-button primary"
            onClick={onOpenBooking}
            style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}
          >
            <Image
              src="/whatsapp-icon.png"
              alt="WhatsApp"
              width={18}
              height={18}
            />
            Agendar no WhatsApp
          </button>
          <a href="#servicos" className="cta-button secondary">
            Conhecer Serviços
          </a>
        </div>

        <div className="hero-features">
          <div className="feature-pill">✨ Atendimento Personalizado</div>
          <div className="feature-pill">💳 Pix, Dinheiro & Cartão (InfinitePay)</div>
        </div>
      </div>
    </section>
  );
}
