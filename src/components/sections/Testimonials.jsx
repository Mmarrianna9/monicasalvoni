import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Giada Roncadin",
    rating: 5,
    text: `Negli ultimi 7 mesi ho deciso di dedicare uno spazio tempo alla riconnessione con il mio corpo e il mio respiro. Questo è stato davvero possibile quando ho scelto Monica come insegnante. Perché con le sue lezioni ONLINE sono seguita in piena Presenza...`,
    more: `Nessuna app, nessuna registrazione generalizzata, ma una lezione personalizzata e guidata! E questo mi ha aiutata ad essere costante, a mantenere un impegno Vivo, con me stessa in prima battuta.

A livello fisico ho avuto alcuni miglioramenti, come la risoluzione di dolori alla cervicale che mi portavo avanti da tempo, ma anche un fastidioso dolore al polso destro che con il tempo e l'allenamento si è sciolto del tutto..e ad oggi posso vantare di riuscire a reggere il peso con le mani!
E Senza fastidio o dolore!

Monica, oltre ad essere un'attenta guida, è anche una Persona Umana! Di quelle che si contano sulle dita di una mano, di questi tempi 😊

Mi ha messa a mio agio fin dal primo momento... nonostante la distanza fisica! Mi ha seguita, corretta, rallentata quando spingevo troppo, aiutata a stare meglio anche attraverso le parole delle sue meditazioni rilassanti finali!

Sono davvero gioiosa di aver intrapreso questo percorso verso me stessa attraverso il suo accompagnamento!

Grata e Onorata 🙏🏽 ❤️ ☀️ 🌳 🌍 🏔️`,
  },
  {
    id: 2,
    name: "Andrea Martina Biaduzzini",
    rating: 5,
    text: `Ho conosciuto Monica agli appuntamenti estivi "Ridatti una mossa" del Comune di Paese, e mi è piaciuta da subito. È solare, gentile, trasmette una tranquillità immediata e dal primo momento ti mette a tuo agio.`,
    more: `Il suo approccio è dolce e delicato, ma allo stesso tempo estremamente preciso: spiega benissimo la disciplina e i benefici che se ne traggono — il respiro, il movimento, l'ascolto del corpo.

Avevo già fatto yoga in passato, ma nessuno si era mai soffermato su questi aspetti con la sua cura. È proprio questo che mi ha incuriosita e convinta a iscrivermi alle sue classi.

E poi la meditazione finale: un momento di puro rilassamento, che chiude ogni lezione nel modo più bello.

Monica non è solo una bravissima insegnante, è una persona speciale.

Con lei lo yoga si vive in modo travolgente, consigliatissima 💖`,
  },
  {
    id: 3,
    name: "Katy Dal pont",
    rating: 5,
    text: `La ragazza che insegna è veramente gentile e amorevole, un’insegnate veramente brava, è professionale ti fa sentire tranquilla e serena ti aiuta molto bene con la respirazione.

Lezioni yoga direi top del top. Consiglio vivamente a tutti`,
  },
  {
    id: 4,
    name: "Michela Pellizzari",
    rating: 5,
    text: `Non avevo mai fatto yoga ma con Monica Salvoni ho trovato l’insegnante che mi ha fatto amare questa disciplina! Non vedo l'ora di ricominciare le lezioni in presenza!!!`,
  },
  {
    id: 5,
    name: "Eleonora Zannini",
    rating: 5,
    text: `Monica ti segue con competenza e sensibilità, il benessere aumenta, i dolori diminuiscono, lo yoga entra a fare parte della vita`,
  },
  {
    id: 6,
    name: "Noemi Fadel",
    rating: 5,
    text: `Monica è un'insegnante attenta, premurosa e sempre disponibile, le sue lezioni sono una boccata d'aria fresca da attendere per tutta la settimana!`,
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrevious = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section
      id="testimonianze"
      className="relative overflow-hidden bg-[#F4F9F8] py-16 sm:py-24 scroll-mt-24"
    >
      {/* Elementi decorativi */}
      <div
        aria-hidden="true"
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#0F8B8D]/5 blur-3xl pointer-events-none"
      />

      <div
        aria-hidden="true"
        className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#0F8B8D]/5 blur-3xl pointer-events-none"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Intestazione */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="inline-block text-[#0F8B8D] text-xs font-bold uppercase tracking-[0.2em] mb-4">
            Testimonianze
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#133C37] leading-tight">
            La voce di chi pratica
            <br />
            <span className="italic text-[#0F8B8D]">
              insieme a me
            </span>
          </h2>

          <div className="w-16 h-0.5 bg-[#0F8B8D]/40 mx-auto my-6 rounded-full" />

          <p className="text-sm sm:text-base text-[#133C37]/75 leading-relaxed">
            Ogni percorso è unico. Queste sono le parole di chi
            ha scelto di dedicarsi del tempo, un respiro alla volta.
          </p>

          {/* Recensioni Google */}
          <div className="flex flex-col items-center gap-2 mt-6">
            <StarRating rating={5} />

            <span className="text-sm font-medium text-[#133C37]/70">
              Recensioni su Google
            </span>
          </div>
        </div>

        {/* Griglia Desktop e Tablet */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
            />
          ))}
        </div>

        {/* Carosello Mobile */}
        <div
          className="md:hidden"
          role="region"
          aria-label="Testimonianze degli allievi"
          aria-roledescription="carosello"
        >
          <div aria-live="polite">
            <TestimonialCard
              key={testimonials[currentIndex].id}
              testimonial={testimonials[currentIndex]}
            />
          </div>

          {/* Controlli carosello */}
          <div className="flex items-center justify-center gap-4 mt-8">

            {/* Freccia precedente */}
            <button
              type="button"
              onClick={handlePrevious}
              aria-label="Testimonianza precedente"
              className="flex items-center justify-center w-11 h-11 shrink-0 rounded-full border border-[#0F8B8D]/30 text-[#0F8B8D] bg-white hover:bg-[#0F8B8D] hover:text-white transition-all duration-300 cursor-pointer"
            >
              <ChevronLeft size={22} />
            </button>

            {/* Indicatori */}
            <div className="flex items-center gap-2">
              {testimonials.map((testimonial, index) => (
                <button
                  key={testimonial.id}
                  type="button"
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Vai alla testimonianza ${index + 1}`}
                  aria-current={
                    currentIndex === index ? "true" : undefined
                  }
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    currentIndex === index
                      ? "w-6 bg-[#0F8B8D]"
                      : "w-2.5 bg-[#0F8B8D]/25 hover:bg-[#0F8B8D]/50"
                  }`}
                />
              ))}
            </div>

            {/* Freccia successiva */}
            <button
              type="button"
              onClick={handleNext}
              aria-label="Testimonianza successiva"
              className="flex items-center justify-center w-11 h-11 shrink-0 rounded-full border border-[#0F8B8D]/30 text-[#0F8B8D] bg-white hover:bg-[#0F8B8D] hover:text-white transition-all duration-300 cursor-pointer"
            >
              <ChevronRight size={22} />
            </button>

          </div>

          {/* Contatore recensioni */}
          <p className="text-center text-xs text-[#133C37]/60 mt-4">
            {currentIndex + 1} di {testimonials.length}
          </p>
        </div>

        {/* Valutazione senza commento */}
        <div className="flex flex-col items-center gap-2 mt-10">
          <StarRating rating={5} />

          <p className="text-sm font-medium text-[#133C37]">
            Giorgia Galiazzo
          </p>

          <span className="text-xs text-[#133C37]/60">
            Valutazione su Google
          </span>
        </div>

        {/* Frase conclusiva */}
        <div className="text-center mt-12 sm:mt-16">
          <div className="w-16 h-0.5 bg-[#0F8B8D]/30 mx-auto mb-6 rounded-full" />

          <p className="font-serif italic text-xl sm:text-2xl text-[#133C37]/80">
            «Il primo passo è concederti il tempo per te.»
          </p>
        </div>

      </div>
    </section>
  );
}

/* Componente stelle */
function StarRating({ rating }) {
  return (
    <div
      className="flex items-center gap-1"
      role="img"
      aria-label={`${rating} stelle su 5`}
    >
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          size={18}
          aria-hidden="true"
          className={
            index < rating
              ? "fill-[#F5B942] text-[#F5B942]"
              : "fill-gray-200 text-gray-200"
          }
        />
      ))}
    </div>
  );
}

/* Singola scheda testimonianza */
function TestimonialCard({ testimonial }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <figure className="group relative flex flex-col justify-between min-h-[340px] bg-white rounded-3xl p-7 sm:p-8 border border-[#0F8B8D]/10 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">

      <div>

        {/* Stelle e virgolette */}
        <div className="flex items-center justify-between mb-5">
          <StarRating rating={testimonial.rating} />

          <span
            aria-hidden="true"
            className="font-serif text-6xl leading-none text-[#0F8B8D]/20 h-9 select-none"
          >
            “
          </span>
        </div>

        {/* Testo recensione */}
        <blockquote>
          <p className="text-[#133C37]/80 text-base leading-7 italic whitespace-pre-line">
            {testimonial.text}
          </p>

          {/* Testo aggiuntivo */}
          {testimonial.more && expanded && (
            <p className="mt-4 text-[#133C37]/80 text-base leading-7 italic whitespace-pre-line">
              {testimonial.more}
            </p>
          )}
        </blockquote>

        {/* Pulsante Leggi tutto */}
        {testimonial.more && (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="mt-4 text-sm font-semibold text-[#0F8B8D] hover:text-[#0B6E70] hover:underline underline-offset-4 transition-colors cursor-pointer"
          >
            {expanded ? "Mostra meno ↑" : "Leggi tutto ↓"}
          </button>
        )}

      </div>

      {/* Autore recensione */}
      <figcaption className="flex items-center gap-4 mt-8 pt-6 border-t border-[#0F8B8D]/10">

        {/* Iniziale del nome */}
        <div
          aria-hidden="true"
          className="flex items-center justify-center w-12 h-12 shrink-0 rounded-full bg-[#E6F5F0] text-[#0F8B8D] font-serif text-xl font-semibold group-hover:bg-[#0F8B8D] group-hover:text-white transition-colors duration-300"
        >
          {testimonial.name.charAt(0)}
        </div>

        <div>
          <p className="font-serif text-lg font-semibold text-[#133C37] leading-tight">
            {testimonial.name}
          </p>

          <p className="text-xs text-[#133C37]/60 mt-1">
            Recensione su Google
          </p>
        </div>

      </figcaption>
    </figure>
  );
}