import { Users, User, Laptop, Wind, Sun, Smile } from "lucide-react";
import salaUno from "../../assets/grupoSala1.jpg";
import salaDue from "../../assets/grupo2.jpg";

export default function StylesGrid({ onOpenBooking }) {
  const pilastri = [
    {
      icon: Sun,
      title: "Posture accessibili e graduali",
      desc: "Attraverso le asana lavoriamo con movimenti graduali e posizioni accessibili, sviluppando forza, flessibilità ed equilibrio senza forzature.",
    },
    {
      icon: Wind,
      title: "Respiro e ascolto",
      desc: "Il respiro accompagna tutta la pratica per rallentare, lasciare fuori gli impegni quotidiani e coltivare presenza e calma interiore.",
    },
    {
      icon: Smile,
      title: "Rilassamento profondo",
      desc: "Ogni lezione si conclude con un momento di rilassamento profondo per lasciare andare le tensioni e portare benessere nella vita di tutti i giorni.",
    },
  ];

  const modalita = [
    {
      icon: User,
      tag: "Su misura",
      title: "Lezioni individuali",
      desc: "Percorsi personalizzati dedicati a chi cerca un accompagnamento individuale, parte da zero o desidera lavorare su esigenze specifiche.",
      gradient: "from-[#0F8B8D] to-[#2CA58D]",
    },
    {
      icon: Users,
      tag: "Via San Lazzaro, Treviso",
      title: "Lezioni in classe",
      desc: "Incontri in gruppo in un clima caldo e accogliente, dove il tappetino è uno spazio tuo in cui non devi dimostrare niente a nessuno.",
      gradient: "from-[#187779] to-[#4DB6AC]",
    },
    {
      icon: Laptop,
      tag: "Da casa",
      title: "Lezioni online",
      desc: "Pratica in diretta con la stessa attenzione al respiro, ai tempi e alla cura della persona, ovunque tu ti trovi.",
      gradient: "from-[#2CA58D] to-[#74C69D]",
    },
  ];

  return (
    <section id="lezioni" className="py-14 sm:py-16 md:py-24 bg-[#F4F9F8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-14 md:space-y-16">
        {/* Intestazione stile Hatha Yoga */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#0F8B8D]">
            Hatha Yoga
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#133C37]">
            Cosa succede durante le mie lezioni
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-[#133C37]/80 leading-relaxed">
            Le mie lezioni non sono semplicemente un allenamento fisico: sono uno spazio per rallentare, imparare a conoscere le proprie possibilità e rispettare i propri tempi, indipendentemente dall'età o dalla flessibilità di partenza.
          </p>
        </div>

        {/* 3 Pilastri */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6">
          {pilastri.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="bg-white rounded-2xl p-6 sm:p-7 border border-[#0F8B8D]/15 shadow-xs space-y-3"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#0F8B8D]/15 to-[#9DE0AD]/40 flex items-center justify-center text-[#0F8B8D]">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-[#133C37]">{title}</h3>
              <p className="text-sm text-[#133C37]/75 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        {/* Foto in sala */}
        <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
          <div className="relative rounded-3xl overflow-hidden shadow-md group h-64 sm:h-72 md:h-80">
            <img
              src={salaUno}
              alt="Lezione di yoga in sala a Treviso"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#133C37]/70 via-transparent to-transparent flex items-end p-5 sm:p-6">
              <p className="text-white font-medium text-xs sm:text-sm md:text-base">
                Pratica in sala • Via San Lazzaro, Treviso
              </p>
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden shadow-md group h-64 sm:h-72 md:h-80">
            <img
              src={salaDue}
              alt="Gruppo di allievi durante una lezione con Monica"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#133C37]/70 via-transparent to-transparent flex items-end p-5 sm:p-6">
              <p className="text-white font-medium text-xs sm:text-sm md:text-base">
                Ascolto, presenza e gradualità in ogni postura
              </p>
            </div>
          </div>
        </div>

        {/* Modalità: Individuali, In classe, Online */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6">
          {modalita.map(({ icon: Icon, tag, title, desc, gradient }) => (
            <div
              key={title}
              className="bg-white rounded-3xl overflow-hidden border border-[#0F8B8D]/15 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className={`h-2 bg-gradient-to-r ${gradient}`} />
                <div className="p-6 sm:p-7 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#0F8B8D]/10 text-[#0F8B8D]">
                      {tag}
                    </span>
                    <Icon className="w-5 h-5 text-[#0F8B8D] shrink-0" />
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#133C37]">
                    {title}
                  </h3>
                  <p className="text-sm text-[#133C37]/80 leading-relaxed">{desc}</p>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-6 sm:pb-7">
                {onOpenBooking ? (
                  <button
                    type="button"
                    onClick={() => onOpenBooking(title)}
                    className="inline-flex items-center text-sm font-semibold text-[#0F8B8D] hover:text-[#133C37] transition-colors cursor-pointer"
                  >
                    Richiedi info per {title.toLowerCase()} →
                  </button>
                ) : (
                  <a
                    href="#contatti"
                    className="inline-flex items-center text-sm font-semibold text-[#0F8B8D] hover:text-[#133C37] transition-colors"
                  >
                    Chiedi informazioni →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}