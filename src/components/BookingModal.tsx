"use client";

import { useState, useEffect } from "react";

export interface ServiceOption {
  title: string;
  price: string;
}

export const servicesList: ServiceOption[] = [
  { title: "Massagem Relaxante Completa", price: "R$ 120" },
  { title: "Relaxante + Ventosaterapia", price: "R$ 90" },
  { title: "Drenagem Linfática Abdômen", price: "R$ 100" },
  { title: "Drenagem Linfática Completa", price: "R$ 130" },
  { title: "Massagem Estética – Abdômen", price: "R$ 110" },
  { title: "Liberação Miofascial + Ventosas", price: "R$ 100" },
  { title: "Massagem com Pedras Quentes", price: "R$ 110" },
];

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedServiceTitle?: string;
}

export default function BookingModal({
  isOpen,
  onClose,
  selectedServiceTitle,
}: BookingModalProps) {
  const [name, setName] = useState("");
  const [service, setService] = useState(selectedServiceTitle || servicesList[0].title);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("Manhã (08h - 12h)");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (selectedServiceTitle) {
      setService(selectedServiceTitle);
    }
  }, [selectedServiceTitle]);

  if (!isOpen) return null;

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();

    const matchedService = servicesList.find((s) => s.title === service);
    const servicePrice = matchedService ? ` (${matchedService.price})` : "";

    let message = `✨ *Agendamento - SerenityFlow Massoterapia* ✨\n\n`;
    message += `👤 *Nome:* ${name || "Cliente"}\n`;
    message += `💆‍♀️ *Serviço:* ${service}${servicePrice}\n`;
    if (date) {
      const [year, month, day] = date.split("-");
      message += `📅 *Data Desejada:* ${day}/${month}/${year}\n`;
    }
    message += `⏰ *Turno/Horário:* ${time}\n`;
    if (address) {
      message += `📍 *Endereço/Bairro:* ${address}\n`;
    }
    if (notes) {
      message += `📝 *Observações:* ${notes}\n`;
    }
    message += `\nOlá Rayssa, gostaria de verificar a disponibilidade para este agendamento! 😊`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/5585986731750?text=${encodedMessage}`;

    window.open(whatsappUrl, "_blank");
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-content fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label="Fechar">
          &times;
        </button>

        <div className="modal-header">
          <h2>Agendar Atendimento</h2>
          <p>Preencha os dados abaixo para enviar seu pedido de agendamento diretamente no WhatsApp de <strong>Rayssa Batista</strong>.</p>
        </div>

        <form onSubmit={handleSendWhatsApp} className="booking-form">
          <div className="form-group">
            <label htmlFor="name">Seu Nome *</label>
            <input
              type="text"
              id="name"
              required
              placeholder="Digite seu nome completo"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="service">Serviço Desejado *</label>
            <select
              id="service"
              value={service}
              onChange={(e) => setService(e.target.value)}
            >
              {servicesList.map((item) => (
                <option key={item.title} value={item.title}>
                  {item.title} ({item.price})
                </option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="date">Data Preferencial</label>
              <input
                type="date"
                id="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="time">Turno / Horário</label>
              <select
                id="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              >
                <option value="Manhã (08h - 12h)">Manhã (08h - 12h)</option>
                <option value="Tarde (13h - 18h)">Tarde (13h - 18h)</option>
                <option value="Noite (18h - 20h)">Noite (18h - 20h)</option>
                <option value="A combinar">A combinar</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="address">Bairro / Endereço (Atendimento a Domicílio)</label>
            <input
              type="text"
              id="address"
              placeholder="Ex: Centro, Aracoiaba - CE"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="notes">Observações ou Dúvidas</label>
            <textarea
              id="notes"
              rows={3}
              placeholder="Ex: Tenho dores na lombar / Quero tirar uma dúvida..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            ></textarea>
          </div>

          <button type="submit" className="submit-booking-btn">
            📲 Confirmar e Enviar no WhatsApp
          </button>
        </form>
      </div>
    </div>
  );
}
