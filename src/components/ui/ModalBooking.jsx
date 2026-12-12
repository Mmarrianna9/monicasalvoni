import React, { useState, useEffect } from "react";
import Button from "./Button";

const SLOTS = [
  "Martedì (09:30 - 10:45)",
  "Domenica (09:15 - 10:30)",
];

export default function ModalBooking({
  isOpen,
  onClose,
  defaultDate = "",
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (isOpen) setSelectedSlot(SLOTS.includes(defaultDate) ? defaultDate : "");
  }, [isOpen, defaultDate]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = [
      "Ciao Monica! Vorrei prenotare il mio posto per la PRIMA PROVA GRATUITA di Facciamo Yoga Insieme (Via San Lazzaro, Treviso).",
      `• Giorno e orario: ${selectedSlot}`,
      name.trim() ? `• Nome: ${name.trim()}` : null,
      phone.trim() ? `• Telefono: ${phone.trim()}` : null,
      notes.trim() ? `• Note: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappUrl = `https://wa.me/393318307423?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-ink/50 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-booking-title"
    >
      <div
        className="w-full sm:max-w-lg max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-sand border border-sand-dark shadow-2xl p-5 sm:p-8 space-y-5 sm:space-y-6 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <span className="inline-block bg-clay text-sand text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-md">
              Prima Prova Gratuita
            </span>
            <h3
              id="modal-booking-title"
              className="font-serif text-2xl sm:text-3xl font-semibold text-ink pt-1"
            >
              Prenota il tuo posto
            </h3>
            <p className="text-xs sm:text-sm text-ink/75">
              Facciamo Yoga Insieme • Via San Lazzaro, Treviso
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi finestra"
            className="w-9 h-9 rounded-full bg-sand-dark hover:bg-sage/20 text-ink flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="booking-slot"
              className="block text-sm font-medium text-ink mb-1.5"
            >
              Scegli il giorno e l’orario della prova
            </label>
            <select
              id="booking-slot"
              required
              value={selectedSlot}
              onChange={(e) => setSelectedSlot(e.target.value)}
              className="w-full rounded-xl bg-sand-dark/60 border border-sage/25 px-4 py-3 text-sm text-ink focus:outline-none focus:border-sage"
            >
              <option value="" disabled>Seleziona giorno e orario</option>
              {SLOTS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="booking-name"
                className="block text-sm font-medium text-ink mb-1.5"
              >
                Il tuo nome
              </label>
              <input
                id="booking-name"
                type="text"
                required
                placeholder="Es. Giulia"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl bg-sand-dark/60 border border-sage/25 px-4 py-3 text-sm text-ink focus:outline-none focus:border-sage"
              />
            </div>

            <div>
              <label
                htmlFor="booking-phone"
                className="block text-sm font-medium text-ink mb-1.5"
              >
                Telefono
              </label>
              <input
                id="booking-phone"
                type="tel"
                placeholder="Es. 333 1234567"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-xl bg-sand-dark/60 border border-sage/25 px-4 py-3 text-sm text-ink focus:outline-none focus:border-sage"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="booking-notes"
              className="block text-sm font-medium text-ink mb-1.5"
            >
              Note o livello di esperienza (opzionale)
            </label>
            <textarea
              id="booking-notes"
              rows="2"
              placeholder="Prima volta sullo yoga, rigidità cervicale, ecc."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-xl bg-sand-dark/60 border border-sage/25 px-4 py-2.5 text-sm text-ink focus:outline-none focus:border-sage resize-none"
            />
          </div>

          <div className="pt-2 flex flex-col-reverse sm:flex-row gap-3 sm:justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="w-full sm:w-auto"
            >
              Annulla
            </Button>
            <Button type="submit" variant="clay" className="w-full sm:w-auto">
              Invia richiesta su WhatsApp
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
