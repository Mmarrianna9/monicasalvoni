import React from "react";

const WHATSAPP_NUMBER = "393318307423";
const DEFAULT_MSG =
  "Ciao Monica! Vorrei informazioni sulla PRIMA PROVA GRATUITA di Facciamo Yoga Insieme (Via San Lazzaro, Treviso).";

export default function WhatsAppFloat({ message = DEFAULT_MSG }) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Scrivi a Monica su WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 group flex items-center gap-2.5 bg-sage hover:bg-sage-dark text-sand px-4 py-3 sm:px-5 sm:py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 border border-sand/30"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sand/15 text-sand shrink-0">
        {/* Icona messaggio / chat pulita in SVG */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4 sm:h-5 sm:w-5"
          aria-hidden="true"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      </span>

      <span className="font-sans text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
}