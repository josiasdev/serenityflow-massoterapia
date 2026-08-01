"use client";

interface FloatingWhatsAppProps {
  onOpenBooking: () => void;
}

export default function FloatingWhatsApp({ onOpenBooking }: FloatingWhatsAppProps) {
  return (
    <div className="floating-whatsapp-container">
      <button
        className="floating-whatsapp-btn"
        onClick={onOpenBooking}
        title="Agendar atendimento no WhatsApp"
        aria-label="Agendar no WhatsApp"
      >
        <span className="whatsapp-icon">💬</span>
        <span className="whatsapp-text">Agendar (85) 98673-1750</span>
      </button>
    </div>
  );
}
