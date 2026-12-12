import { Heart, Feather } from "lucide-react";
import profiloImg from "../../assets/Profilo.jpg";
import gruppoNatura from "../../assets/grupo1.jpg";

export default function About() {
  return (
    <section id="chi-sono" className="py-14 sm:py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16 md:space-y-20">
        {/* Blocco 1: Chi sono e a chi mi rivolgo */}
        <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-center">
          <div className="md:col-span-5 order-2 md:order-1">
            <div className="relative max-w-md mx-auto">
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-[#9DE0AD]/40 via-[#0F8B8D]/15 to-transparent blur-sm" />
              <img
                src={profiloImg}
                alt="Monica insegnante di Hatha Yoga"
                className="relative rounded-3xl w-full aspect-[4/5] object-cover shadow-lg border-2 border-[#F4F9F8]"
              />
            </div>
          </div>

          <div className="md:col-span-7 order-1 md:order-2 space-y-4 sm:space-y-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#0F8B8D]">
              Chi sono e a chi mi rivolgo
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#133C37] leading-snug">
              Sono Monica, ho 53 anni e sono un'insegnante di Hatha Yoga.
            </h2>

            <p className="text-sm sm:text-base text-[#133C37]/80 leading-relaxed">
              Sono una donna che ha scelto di rimettersi in gioco e di trasformare una nuova consapevolezza di sé in un progetto di vita. Attraverso lo yoga accompagno soprattutto le donne — con particolare attenzione a chi ha dai 40 anni in su e attraversa fasi di cambiamento come premenopausa e menopausa — ma non solo.
            </p>

            <p className="text-sm sm:text-base text-[#133C37]/80 leading-relaxed">
              Mi rivolgo anche a uomini, persone giovani o chi si avvicina allo yoga per la prima volta: a chi desidera stare meglio, a chi si sente rigido o fuori allenamento e  a chi cerca uno spazio per ritrovare forza, flessibilità e ascolto.
            </p>

            <div className="p-4 sm:p-5 rounded-2xl bg-[#F4F9F8] border-l-4 border-[#0F8B8D] text-[#133C37] text-sm sm:text-base leading-relaxed">
              Non devi essere già capace. Non devi essere diverso da quello che sei oggi. Puoi cominciare proprio da qui.
            </div>
          </div>
        </div>

        {/* Blocco 2: Il mio percorso – La donna prima dell'insegnante */}
        <div
          id="percorso"
          className="rounded-3xl bg-gradient-to-br from-[#F4F9F8] via-white to-[#E6F5F0] border border-[#0F8B8D]/15 p-6 sm:p-10 md:p-12 shadow-sm"
        >
          <div className="grid md:grid-cols-12 gap-8 md:gap-10 items-center">
            <div className="md:col-span-7 space-y-4 sm:space-y-5">
              <div className="inline-flex items-center gap-2 text-[#0F8B8D] text-xs sm:text-sm font-medium">
                <Feather className="w-4 h-4 shrink-0" />
                <span>La donna prima dell'insegnante</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#133C37]">
                Il mio percorso
              </h3>

              <p className="text-sm sm:text-base text-[#133C37]/80 leading-relaxed">
                Ho superato i 50 anni e, come tante donne, per molto tempo mi sono identificata nei ruoli di moglie, mamma e donna, mettendo spesso in secondo piano una parte importante di me. Ad un certo punto ho sentito il bisogno di ritrovarmi e di capire quanto spazio stessi dedicando a me stessa.
              </p>

              <p className="text-sm sm:text-base text-[#133C37]/80 leading-relaxed">
                Lo yoga è entrato nella mia vita inizialmente per prendermi cura del corpo e si è trasformato in qualcosa di molto più grande: mi ha insegnato ad ascoltarmi, a rispettarmi, a riconoscere i miei limiti senza considerarli ostacoli e  a scoprire una forza che non sapevo di avere, dentro e fuori dal tappetino.
              </p>

              <p className="text-sm sm:text-base text-[#133C37]/80 leading-relaxed">
                A 53 anni ho scelto di farne una nuova professione. Non insegno perché ho raggiunto una perfezione da mostrare, ma perché conosco il valore del percorso e non è mai troppo tardi per ricominciare: prendersi cura di sé non è egoismo, è un atto d'amore.
              </p>

              <div className="pt-2 flex items-start sm:items-center gap-2.5 text-[#0F8B8D] font-serif italic text-base sm:text-lg">
                <Heart className="w-5 h-5 fill-[#9DE0AD]/60 text-[#0F8B8D] shrink-0 mt-0.5 sm:mt-0" />
                <span>«Ricomincia a prenderti cura di te. La vita ha ancora tantissimo da offrirti».</span>
              </div>
            </div>

            <div className="md:col-span-5">
              <img
                src={gruppoNatura}
                alt="Gruppo di pratica yoga all'aperto"
                className="rounded-2xl w-full h-64 sm:h-80 md:h-96 object-cover shadow-md border-4 border-white"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}