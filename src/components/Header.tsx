"use client";

import { useState } from "react";
import Image from "next/image";

interface HeaderProps {
  onOpenBooking: (serviceId?: string) => void;
}

export default function Header({ onOpenBooking }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-container">
        <a href="#" className="header-logo">
          <div className="header-logo-img">
            <Image
              src="/logo.jpeg"
              alt="SerenityFlow Logo"
              fill
              sizes="40px"
              style={{ objectFit: "cover" }}
            />
          </div>
          <span className="header-title">SerenityFlow</span>
        </a>

        <nav className={`header-nav ${mobileMenuOpen ? "open" : ""}`}>
          <a href="#" onClick={() => setMobileMenuOpen(false)}>Início</a>
          <a href="#sobre" onClick={() => setMobileMenuOpen(false)}>Sobre</a>
          <a href="#servicos" onClick={() => setMobileMenuOpen(false)}>Serviços</a>
          <a href="#depoimentos" onClick={() => setMobileMenuOpen(false)}>Depoimentos</a>
          <a href="#precos" onClick={() => setMobileMenuOpen(false)}>Tabela de Preços</a>
          <a href="#agendar" onClick={() => setMobileMenuOpen(false)}>Agendar</a>
          <button
            className="nav-booking-btn"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenBooking();
            }}
            style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
          >
            <Image
              src="/whatsapp-icon.png"
              alt="WhatsApp"
              width={16}
              height={16}
            />
            Agendar no WhatsApp
          </button>
        </nav>

        <button
          className="mobile-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Abrir menu"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
      </div>
    </header>
  );
}
