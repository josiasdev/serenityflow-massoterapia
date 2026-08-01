import Image from "next/image";

interface ServiceItem {
  id: string;
  title: string;
  badge?: string;
  description: string;
  price: string;
  imageSrc: string;
}

const servicesData: ServiceItem[] = [
  {
    id: "relaxante",
    title: "Massagem Relaxante Completa",
    badge: "Mais Pedida ★",
    description:
      "Técnica com movimentos suaves e contínuos, que reduz tensões musculares e alivia o cansaço físico e mental. Proporciona relaxamento profundo, melhora a circulação e traz bem-estar.",
    price: "R$ 120",
    imageSrc: "/massagem_relaxante.jpeg",
  },
  {
    id: "ventosaterapia",
    title: "Relaxante + Ventosaterapia",
    badge: "Alívio Profundo",
    description:
      "Combina o relaxamento da massagem com a técnica de ventosas. Potencializa os resultados: alivia dores profundas, melhora a circulação e elimina toxinas.",
    price: "R$ 90",
    imageSrc: "/relaxante_ventosaterapia.jpeg",
  },
  {
    id: "drenagem",
    title: "Drenagem Linfática Abdômen",
    badge: "Redução de Inchaço",
    description:
      "Técnica com movimentos leves e precisos. Ajuda a eliminar excesso de líquidos e toxinas, reduzindo o inchaço. Melhora a circulação e auxilia o organismo.",
    price: "R$ 100",
    imageSrc: "/drenagem_linfatica.jpeg",
  },
  {
    id: "estetica",
    title: "Massagem Estética – Abdômen",
    badge: "Modeladora",
    description:
      "Manobras firmes voltadas para resultados estéticos. Estimula a circulação local, combate a celulite e melhora a textura da pele, reduzindo medidas.",
    price: "R$ 110",
    imageSrc: "/estetica.jpeg",
  },
  {
    id: "liberacao",
    title: "Liberação Miofascial + Ventosas",
    badge: "Recuperação Muscular",
    description:
      "Focada na fáscia (tecido que envolve os músculos). Auxilia na redução da tensão e dor, melhora a mobilidade articular e acelera a recuperação.",
    price: "R$ 100",
    imageSrc: "/liberacao_miofascial.jpeg",
  },
  {
    id: "pedras-quentes",
    title: "Massagem com Pedras Quentes",
    badge: "Experiência Premium",
    description:
      "Técnica relaxante que utiliza pedras aquecidas aplicadas sobre o corpo para ajudar a aliviar tensões musculares, promovendo um relaxamento profundo.",
    price: "R$ 110",
    imageSrc: "/pedras_quentes.jpeg",
  },
];

interface ServicesProps {
  onOpenBooking: (serviceTitle?: string) => void;
}

export default function Services({ onOpenBooking }: ServicesProps) {
  return (
    <section className="services" id="servicos">
      <div className="container">
        <h2 className="section-title fade-in-scroll">Nossos Serviços</h2>
        <p className="section-subtitle fade-in-scroll">
          Escolha a técnica ideal para o seu momento de cuidar do corpo e da mente
        </p>
        <div className="gold-line center fade-in-scroll"></div>

        <div className="services-grid">
          {servicesData.map((service) => (
            <div key={service.id} className="service-card fade-in-scroll">
              <div className="card-image">
                {service.badge && (
                  <span className="card-badge">{service.badge}</span>
                )}
                <Image
                  src={service.imageSrc}
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="card-content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="card-footer">
                  <span className="price">{service.price}</span>
                  <button
                    className="card-book-btn"
                    onClick={() => onOpenBooking(service.title)}
                  >
                    Agendar este
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
