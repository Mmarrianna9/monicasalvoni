import { Sparkles, MapPin } from "lucide-react";
import monicaHero from "../../assets/MONICA1.png";

export default function Hero({ onOpenBooking }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F9F8] via-white to-[#E6F5F0] py-12 sm:py-16 md:py-24">
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#9DE0AD]/25 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-[#0F8B8D]/10 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-12 gap-8 md:gap-12 items-center relative z-10">
        {/* Colonna Testo */}
        <div className="md:col-span-7 space-y-5 sm:space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F8B8D]/10 text-[#0F8B8D] text-xs sm:text-sm font-medium">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>Hatha Yoga • Individuali, in classe e online</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#133C37] leading-tight">
            Non devi tornare quella di prima.{" "}
            <span className="text-[#0F8B8D]">
              Puoi diventare una nuova versione di te.
            </span>
          </h1>

          <p className="text-base sm:text-xl font-serif italic text-[#133C37]/85">
            Un respiro alla volta. Un movimento alla volta. Una nuova possibilità alla volta.
          </p>

          <p className="text-sm sm:text-base lg:text-lg text-[#133C37]/80 leading-relaxed max-w-2xl">
            Non serve essere già flessibili, giovani o allenati: si parte da dove si è, con il corpo che si ha oggi. Uno spazio caldo e accogliente per rallentare, ritrovare forza e prenderti cura di te.
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1">
            {onOpenBooking ? (
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="px-7 py-3.5 rounded-full bg-[#0F8B8D] hover:bg-[#0B6E70] text-white font-medium shadow-md shadow-[#0F8B8D]/20 transition-all text-center cursor-pointer"
              >
                Prenota la tua prova
              </button>
            ) : (
              <a
                href="#lezioni"
                className="px-7 py-3.5 rounded-full bg-[#0F8B8D] hover:bg-[#0B6E70] text-white font-medium shadow-md shadow-[#0F8B8D]/20 transition-all text-center"
              >
                Scopri le lezioni
              </a>
            )}
            <a
              href="#percorso"
              className="px-7 py-3.5 rounded-full bg-white hover:bg-[#F4F9F8] text-[#133C37] border border-[#0F8B8D]/25 font-medium transition-all text-center"
            >
              La mia storia
            </a>
          </div>

          <div className="flex items-center gap-2 text-xs sm:text-sm text-[#133C37]/75 pt-1">
            <MapPin className="w-4 h-4 text-[#0F8B8D] shrink-0" />
            <span>Via San Lazzaro, Treviso</span>
          </div>
        </div>

        {/* Colonna Foto */}
        <div className="md:col-span-5">
          <div className="relative mx-auto max-w-sm sm:max-w-md">
            <div className="absolute inset-0 translate-x-2.5 translate-y-2.5 sm:translate-x-3 sm:translate-y-3 rounded-3xl bg-gradient-to-tr from-[#0F8B8D]/30 to-[#9DE0AD]/50" />
            <img
              src={monicaHero}
              alt="Monica insegnante di Hatha Yoga nella natura"
              className="relative rounded-3xl w-full aspect-square object-cover shadow-xl border-4 border-white"
            />
          </div>
        </div>
      </div>
    </section>
  );
}