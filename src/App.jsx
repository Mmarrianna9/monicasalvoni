import React, { useState } from "react";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import StylesGrid from "./components/sections/StylesGrid";
import Testimonials from "./components/sections/Testimonials";
import WhatsAppFloat from "./components/ui/WhatsAppFloat";
import ModalBooking from "./components/ui/ModalBooking";

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState(
    "Lezione di prova in classe (Treviso)"
  );

  const handleOpenBooking = (option) => {
    if (typeof option === "string") {
      setSelectedOption(option);
    }
    setIsModalOpen(true);
  };

  const handleCloseBooking = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-white text-[#133C37] font-sans selection:bg-[#0F8B8D]/20 selection:text-[#133C37] relative">
      {/* 1. Header Sticky con Menu Mobile e CTA */}
      <Navbar onOpenBooking={() => handleOpenBooking()} />

      {/* 2. Main Content */}
      <main>
        {/* Hero Section Mobile-First */}
        <Hero onOpenBooking={() => handleOpenBooking()} />

        {/* Chi sono & Il mio percorso */}
        <About />

        {/* Come funzionano le lezioni & Modalità */}
        <StylesGrid onOpenBooking={handleOpenBooking} />

        {/* Testimonianze degli allievi */}
        <Testimonials />

        {/* Sezione Prima Prova Gratuita (senza date fisse, sempre valida) */}
        <section id="contatti" className="max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="bg-gradient-to-br from-[#F4F9F8] via-white to-[#E6F5F0] rounded-3xl p-7 sm:p-12 border-2 border-[#0F8B8D]/20 text-center space-y-6 sm:space-y-8 shadow-sm">
            <span className="inline-block bg-[#0F8B8D] text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-xs">
              Prima Prova Gratuita
            </span>

            <div className="space-y-3">
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#133C37]">
                Comincia proprio da qui
              </h2>
              <p className="text-sm sm:text-base text-[#133C37]/80 max-w-xl mx-auto leading-relaxed">
                Non devi essere già capace o flessibile. Prenota la tua prima lezione conoscitiva in sala a Treviso, individuale oppure online.
              </p>
            </div>

            {/* Riepilogo Modalità */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 max-w-md mx-auto border border-[#0F8B8D]/15 shadow-xs space-y-2">
              <span className="block font-serif text-lg sm:text-xl font-semibold text-[#0F8B8D]">
                Lezioni Individuali • In Classe • Online
              </span>
              <span className="block text-sm text-[#133C37]/75">
                Percorsi adattati al tuo livello e ai tuoi tempi
              </span>
            </div>

            <div className="pt-2 space-y-4">
              <p className="text-xs sm:text-sm font-medium text-[#133C37]/85">
                📍 Via San Lazzaro, Treviso • 📞 Monica{" "}
                <a href="tel:+393318307423" className="underline text-[#0F8B8D] font-semibold">
                  331 8307423
                </a>
              </p>
              <div>
                <button
                  type="button"
                  onClick={() => handleOpenBooking()}
                  className="bg-[#0F8B8D] hover:bg-[#0B6E70] text-white font-semibold px-8 py-3.5 rounded-full transition-all shadow-md hover:shadow-lg text-sm sm:text-base cursor-pointer"
                >
                  Prenota il tuo posto
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 3. Footer con extra padding per non coprire il bottone fisso */}
      <Footer />

      {/* 4. Bottone WhatsApp Fisso in basso a destra */}
      <WhatsAppFloat />

      {/* 5. Modale di Prenotazione */}
      <ModalBooking
        isOpen={isModalOpen}
        onClose={handleCloseBooking}
        defaultDate={selectedOption}
      />
    </div>
  );
}