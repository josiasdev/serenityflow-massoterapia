import Image from "next/image";

interface FooterProps {
  onOpenBooking: () => void;
}

export default function Footer({ onOpenBooking }: FooterProps) {
  return (
    <footer className="footer fade-in-scroll" id="contato">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-info">
            <h4>Formas de Pagamento</h4>
            <p>💵 Dinheiro em espécie</p>
            <p>❖ Transferência via Pix</p>
            <p>💳 Cartão de Crédito ou Débito (InfinitePay)</p>
            <p className="payment-note">* Pagamento no cartão possui acréscimo das taxas/juros da maquininha</p>
          </div>

          <div className="footer-info location-highlight">
            <h4>📍 Localização</h4>
            <p className="highlight-text">Atendimento Presencial</p>
            <p className="sub-location">
              <a
                href="https://maps.app.goo.gl/jhre7KrGbmn5Qp6X8"
                target="_blank"
                rel="noopener noreferrer"
              >
                R. Juvenal Galeno, S/N - Aracoiaba, CE (Ver no Maps)
              </a>
            </p>
          </div>

          <div className="footer-contact">
            <h4>Agendamentos & Contato</h4>
            <p style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Image
                src="/whatsapp-icon.png"
                alt="WhatsApp"
                width={18}
                height={18}
              />
              <strong>(85) 98673-1750</strong>
            </p>
            <p style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Image
                src="/instagram-icon.jpg"
                alt="Instagram"
                width={18}
                height={18}
                style={{ borderRadius: "50%" }}
              />
              <a
                href="https://www.instagram.com/serenityflow_/"
                target="_blank"
                rel="noopener noreferrer"
              >
                @serenityflow_
              </a>
            </p>
            <p className="professional-name">Rayssa Batista, Massoterapeuta</p>
            <button
              className="footer-cta"
              onClick={onOpenBooking}
              style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}
            >
              <Image
                src="/whatsapp-icon.png"
                alt="WhatsApp"
                width={18}
                height={18}
              />
              Agendar pelo WhatsApp
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; {new Date().getFullYear()} SerenityFlow Massoterapia por Rayssa Batista. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
