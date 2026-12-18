import Image from "next/image";

export default function About() {
  return (
    <section className="about" id="sobre">
      <div className="container fade-in-scroll">
        <div className="about-grid">
          <div className="about-image-wrapper">
            <Image
              src="/foto_perfil_rayssa.jpeg"
              alt="Rayssa Batista"
              width={500}
              height={500}
              sizes="(max-width: 768px) 280px, 360px"
              priority
              className="about-image"
              style={{ objectFit: "cover" }}
            />
          </div>
          <div className="about-text">
            <h2>Sobre Mim</h2>
            <div className="gold-line left"></div>
            <p className="about-name">Rayssa Batista</p>
            <p>
              Rayssa Batista, 18 anos, é massoterapeuta profissional e
              especialista em massagens relaxantes e terapêuticas. Com técnica
              apurada e cuidado em cada atendimento, proporciona alívio das
              tensões, bem-estar profundo e uma experiência única de relaxamento
              e renovação para cada cliente.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
