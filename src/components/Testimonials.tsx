import Image from "next/image";

const testimonials = [
  {
    quote:
      "Obrigada por todo o cuidado! Amei a experiência e já estou me sentindo muito mais leve. Foi um alívio enorme para as dores da minha escoliose. Gratidão por proporcionar esse momento de cuidado e bem-estar!",
    name: "Cliente anônima",
    service: "Relaxante + Ventosaterapia",
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials fade-in-scroll" id="depoimentos">
      <div className="container">
        <h2 className="section-title">Depoimentos das Clientes</h2>
        <p className="section-subtitle">
          Veja o que dizem quem já viveu a experiência SerenityFlow
        </p>
        <div className="gold-line center"></div>

        <div className="testimonials-grid">
          <div className="testimonials-cards">
            {testimonials.map((item, idx) => (
              <div key={idx} className="testimonial-card">
                <div className="testimonial-stars">
                  {"★".repeat(item.stars)}
                </div>
                <p className="testimonial-quote">&ldquo;{item.quote}&rdquo;</p>
                <p className="testimonial-name">
                  {item.name}
                  {item.service && <span className="testimonial-service"> · {item.service}</span>}
                </p>
              </div>
            ))}
          </div>

          <div className="whatsapp-screenshot-wrapper">
            <div className="whatsapp-screenshot-frame">
              <div className="whatsapp-screenshot-header">
                <div className="whatsapp-screenshot-logo">💬</div>
                <span>Conversa no WhatsApp</span>
              </div>
              <Image
                src="/whatsapp_feedback.jpeg"
                alt="Depoimento de cliente enviado via WhatsApp"
                loading="eager"
                width={600}
                height={900}
                className="whatsapp-screenshot"
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}