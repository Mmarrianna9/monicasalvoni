import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../../assets/Logo.svg";

export default function Navbar({ onOpenBooking }) {
  const [open, setOpen] = useState(false);

 const links = [
  { label: "Chi Sono", href: "#chi-sono" },
  { label: "Il Mio Percorso", href: "#percorso" },
  { label: "Le Lezioni", href: "#lezioni" },
  { label: "Testimonianze", href: "#testimonianze" },
  { label: "Contatti", href: "#contatti" },
];

  const handleBookClick = () => {
    setOpen(false);
    if (onOpenBooking) onOpenBooking();
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#0F8B8D]/15">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 md:h-24 flex items-center justify-between">
        {/* Logo + Nome */}
        <a href="#" className="flex items-center gap-3 group min-w-0">
          <img
            src={logo}
            alt="Facciamo Yoga Insieme Logo"
            className="h-14 sm:h-16 md:h-20 w-auto object-contain shrink-0 transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col min-w-0">
            <span className="font-serif text-lg sm:text-xl md:text-2xl font-semibold text-[#133C37] leading-tight truncate">
              Facciamo Yoga Insieme
            </span>
            <span className="text-[11px] sm:text-xs md:text-sm font-medium text-[#0F8B8D] tracking-wide truncate">
              Un respiro alla volta • Treviso
            </span>
          </div>
        </a>

        {/* Menu Desktop */}
       <nav className="hidden lg:flex items-center gap-5 xl:gap-7 whitespace-nowrap">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#133C37]/80 hover:text-[#0F8B8D] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={handleBookClick}
            className="px-5 py-2.5 rounded-full bg-[#0F8B8D] hover:bg-[#0B6E70] text-white text-sm font-medium shadow-sm transition-all cursor-pointer"
          >
            Prenota una prova
          </button>
        </nav>

        {/* Bottone Mobile */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Apri menu"
          className="lg:hidden p-2 rounded-lg text-[#133C37] hover:bg-[#F4F9F8] shrink-0"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Menu Mobile */}
      {open && (
<div className="lg:hidden bg-white border-b border-[#0F8B8D]/15 px-4 sm:px-6 py-5 space-y-4">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block text-base font-medium text-[#133C37] hover:text-[#0F8B8D]"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={handleBookClick}
            className="w-full py-3 rounded-full bg-[#0F8B8D] hover:bg-[#0B6E70] text-white font-medium text-center transition-colors cursor-pointer"
          >
            Prenota una prova
          </button>
        </div>
      )}
    </header>
  );
}