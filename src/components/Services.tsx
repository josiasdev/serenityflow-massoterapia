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
      "Técnica com movimentos suaves e contínuos, que reduz tensões musculares e alivia o cansaço físico e mental. Proporciona relaxamento profundo, melhora a circulação, alivia desconfortos da rotina e traz bem-estar, equilíbrio e tranquilidade.",
    price: "R$ 120",
    imageSrc: "/massagem_relaxante.jpeg",
  },
  {
    id: "ventosaterapia",
    title: "Relaxante + Ventosaterapia",
    badge: "Alívio Profundo",
    description:
      "Combina o relaxamento da massagem com a técnica de ventosas, que criam sucção controlada na pele. Potencializa os resultados: alivia dores profundas, melhora a circulação e elimina toxinas. Deixa o corpo revigorado, leve e muito mais solto.",
    price: "R$ 90",
    imageSrc: "/relaxante_ventosaterapia.jpeg",
  },
  {
    id: "drenagem",
    title: "Drenagem Linfática Abdômen",
    badge: "Redução de Inchaço",
    description:
      "Técnica com movimentos leves e precisos para estimular o sistema linfático. Ajuda a eliminar excesso de líquidos, toxinas e impurezas, reduzindo o inchaço. Melhora a circulação, fortalece a imunidade e auxilia no funcionamento de todo o organismo.",
    price: "R$ 100",
    imageSrc: "/drenagem_linfatica.jpeg",
  },
  {
    id: "drenagem-completa",
    title: "Drenagem Linfática Completa",
    badge: "Detox Corporal",
    description:
      "Drenagem corporal completa com manobras suaves e ritmadas. Estimula o sistema linfático em todo o corpo, desintoxica, reduz o inchaço e promove leveza imediata.",
    price: "R$ 130",
    imageSrc: "/drenagem_linfatica_completa.jpeg",
  },
  {
    id: "estetica",
    title: "Massagem Estética – Abdômen",
    badge: "Modeladora",
    description:
      "Massagem com manobras firmes e específicas, voltada para resultados estéticos. Estimula a circulação local, auxilia na redução de gordura, combate a celulite e melhora a textura da pele. Ajuda a reduzir medidas e deixa o abdômen saudável.",
    price: "R$ 110",
    imageSrc: "/estetica.jpeg",
  },
  {
    id: "liberacao",
    title: "Liberação Miofascial + Ventosas",
    badge: "Recuperação Muscular",
    description:
      "A liberação miofascial é uma técnica de massagem de pressão focada na fáscia — o tecido conjuntivo que envolve os músculos. Ela auxilia na redução da tensão e dor muscular, melhora a mobilidade articular e acelera a recuperação.",
    price: "R$ 100",
    imageSrc: "/liberacao_miofascial.jpeg",
  },
  {
    id: "pedras-quentes",
    title: "Massagem com Pedras Quentes",
    badge: "Experiência Premium",
    description:
      "É uma técnica relaxante que utiliza pedras aquecidas aplicadas sobre o corpo para ajudar a aliviar tensões musculares, promover sensação de bem-estar e proporcionar um momento de relaxamento profundo.",
    price: "R$ 110",
    imageSrc: "/pedras_quentes.jpeg",
  },
  {
    id: "limpeza-pele",
    title: "Limpeza de Pele",
    badge: "Cuidado Facial",
    description:
      "Um protocolo facial exclusivo, desenvolvido para promover equilíbrio, hidratação e revitalização da pele. Sem extração de cravos, prioriza o cuidado da barreira da pele, auxiliando no controle da oleosidade, conforto de peles ressecadas e manutenção do pH cutâneo.",
    price: "R$ 90",
    imageSrc: "/limpeza_pele.jpg",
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
