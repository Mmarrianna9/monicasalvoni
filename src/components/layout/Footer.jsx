import { MapPin, Phone } from "lucide-react";
import logo from "../../assets/Logo.svg";

export default function Footer() {
  return (
    <footer className="bg-[#133C37] text-[#F4F9F8] pt-12 pb-24 sm:pb-12 border-t border-[#9DE0AD]/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="flex items-center gap-3.5">
          <img
            src={logo}
            alt="Facciamo Yoga Insieme"
            className="h-14 w-auto object-contain bg-white rounded-full p-1 shrink-0"
          />
          <div>
            <p className="font-serif text-xl font-semibold text-white">
              Facciamo Yoga Insieme
            </p>
            <p className="text-xs sm:text-sm text-[#9DE0AD]">
              Un respiro alla volta • Un movimento alla volta • Una nuova possibilità alla volta
            </p>
          </div>
        </div>

        <div className="space-y-2 text-xs sm:text-sm text-[#F4F9F8]/85">
          <p className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#9DE0AD] shrink-0" />
            <span>Via San Lazzaro, Treviso</span>
          </p>
          <p className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-[#9DE0AD] shrink-0" />
            <a href="tel:+393318307423" className="hover:text-[#9DE0AD] transition-colors">
              Monica • 331 8307423
            </a>
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-8 pt-6 border-t border-white/10 text-xs text-[#F4F9F8]/60 flex flex-col sm:flex-row justify-between gap-2">
        <span>© {new Date().getFullYear()} Facciamo Yoga Insieme — Monica Salvoni</span>
        <span>Hatha Yoga • Lezioni individuali, in classe e online</span>
      </div>
    </footer>
  );
}