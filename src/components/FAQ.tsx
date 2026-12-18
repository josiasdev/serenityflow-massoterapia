"use client";

import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: "Onde acontecem os atendimentos em Aracoiaba?",
    answer:
      "Os atendimentos são realizados de forma totalmente presencial na R. Juvenal Galeno, S/N - Aracoiaba, CE. Você pode conferir a localização exata pelo link do Google Maps no site.",
  },
  {
    question: "Quais são as formas de pagamento aceitas?",
    answer:
      "Aceitamos Dinheiro em espécie, Pix e Cartões de Crédito ou Débito (via maquininha InfinitePay - aceitamos todas as principais bandeiras). Obs: Pagamentos no cartão possuem acréscimo das taxas/juros da maquininha.",
  },
  {
    question: "Preciso levar algum material para a sessão?",
    answer:
      "Não! Todos os óleos, cremes e insumos necessários para o atendimento são fornecidos no local com total higiene e conforto.",
  },
  {
    question: "Qual é a duração média das sessões de massagem?",
    answer:
      "A duração das sessões varia de 40 a 50 minutos. Para as massagens completas, a duração é de 1 hora e 30 minutos.",
  },
  {
    question: "Como faço para agendar meu horário?",
    answer:
      "Basta clicar nos botões 'Agendar no WhatsApp' espalhados pela página ou escolher o serviço desejado no formulário. Você será redirecionado para o WhatsApp de Rayssa Batista para confirmar o dia e horário!",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq-section fade-in-scroll" id="faq">
      <div className="container">
        <h2 className="section-title">Perguntas Frequentes (FAQ)</h2>
        <p className="section-subtitle">
          Tire suas dúvidas sobre o atendimento a domicílio e agendamentos
        </p>
        <div className="gold-line center"></div>

        <div className="faq-container">
          {faqData.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`faq-item ${isOpen ? "open" : ""}`}
                onClick={() => toggleFAQ(idx)}
              >
                <div className="faq-question">
                  <h3>{item.question}</h3>
                  <span className="faq-icon">{isOpen ? "−" : "+"}</span>
                </div>
                {isOpen && (
                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
