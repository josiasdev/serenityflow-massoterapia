"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Benefits from "@/components/Benefits";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import PriceTable from "@/components/PriceTable";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import FadeInObserver from "@/components/FadeInObserver";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const BookingModal = dynamic(() => import("@/components/BookingModal"), {
  ssr: false,
});

export default function PageClientWrapper() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>();

  const handleOpenBooking = (serviceTitle?: string) => {
    setSelectedService(serviceTitle);
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
  };

  return (
    <main>
      <FadeInObserver />
      <Header onOpenBooking={() => handleOpenBooking()} />
      <Hero onOpenBooking={() => handleOpenBooking()} />
      <About />
      <Benefits />
      <Services onOpenBooking={(title) => handleOpenBooking(title)} />
      <Testimonials />
      <PriceTable onOpenBooking={(title) => handleOpenBooking(title)} />
      <FAQ />
      <Footer onOpenBooking={() => handleOpenBooking()} />
      <FloatingWhatsApp onOpenBooking={() => handleOpenBooking()} />

      <BookingModal
        isOpen={isBookingOpen}
        onClose={handleCloseBooking}
        selectedServiceTitle={selectedService}
      />
    </main>
  );
}
