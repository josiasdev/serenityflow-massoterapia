import Image from "next/image";

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section className="hero">
      <div className="hero-content fade-in">
        <div className="location-badge">
          📍 Atendimento Exclusivo a Domicílio em Aracoiaba, Ceará
        </div>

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
          Permita-se relaxar. Alívio de tensões, drenagem linfática e massagens terapêuticas no conforto do seu lar com <strong>Rayssa Batista</strong>.
        </p>

        <div className="hero-buttons">
          <button className="cta-button primary" onClick={onOpenBooking}>
            🗓️ Agendar no WhatsApp
          </button>
          <a href="#servicos" className="cta-button secondary">
            Conhecer Serviços
          </a>
        </div>

        <div className="hero-features">
          <div className="feature-pill">✨ Atendimento Personalizado</div>
          <div className="feature-pill">🏡 Conforto da sua Casa</div>
          <div className="feature-pill">💳 Pix, Dinheiro & Cartão (InfinitePay)</div>
        </div>
      </div>
    </section>
  );
}
