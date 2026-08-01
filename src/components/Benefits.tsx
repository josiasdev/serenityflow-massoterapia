export default function Benefits() {
  const benefitsList = [
    {
      icon: "🏡",
      title: "No Conforto do Seu Lar",
      description:
        "Sem necessidade de enfrentar trânsito ou deslocamento pós-sessão. Desfrute do relaxamento profundo no seu próprio ambiente.",
    },
    {
      icon: "🧴",
      title: "Produtos de Alta Qualidade",
      description:
        "Utilização de óleos vegetais puros, cremes hipoalergênicos e insumos selecionados para nutrição e segurança da sua pele.",
    },
    {
      icon: "🎯",
      title: "Atendimento Personalizado",
      description:
        "Cada sessão é adaptada para focar nas suas áreas de maior tensão, aliviando dores musculares e o estresse do dia a dia.",
    },
    {
      icon: "⏰",
      title: "Horários Flexíveis",
      description:
        "Agendamentos práticos e adaptáveis para os turnos da manhã, tarde ou noite em Aracoiaba e região.",
    },
  ];

  return (
    <section className="benefits-section fade-in-scroll" id="diferenciais">
      <div className="container">
        <h2 className="section-title">Por que escolher a SerenityFlow?</h2>
        <p className="section-subtitle">
          Diferenciais pensados para transformar seu momento de cuidado em uma experiência única
        </p>
        <div className="gold-line center"></div>

        <div className="benefits-grid">
          {benefitsList.map((item, idx) => (
            <div key={idx} className="benefit-card">
              <div className="benefit-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
