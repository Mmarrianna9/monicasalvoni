import React, { useState } from "react";

const testimonials = [
  {
    id: 1,
    name: "Laura M.",
    type: "Lezioni in classe",
    text: "Ho iniziato pensando di non essere abbastanza flessibile. Monica mi ha insegnato ad ascoltare il mio corpo, rispettando i miei tempi. Oggi la lezione è uno dei momenti più belli della mia settimana.",
  },
  {
    id: 2,
    name: "Giulia R.",
    type: "Lezioni individuali",
    text: "Monica ha una grande capacità di mettere a proprio agio. Ogni incontro è pensato sulle mie esigenze e mi permette di ritrovare uno spazio tutto mio, lontano dalla frenesia quotidiana.",
  },
  {
    id: 3,
    name: "Francesca B.",
    type: "Lezioni online",
    text: "Anche a distanza riesco a sentirmi seguita e accompagnata. Apprezzo molto la delicatezza con cui Monica spiega ogni movimento e la sua attenzione alle piccole cose.",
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
        </div>

        {/* Testimonianze Desktop */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-8">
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

          {/* Controlli del carosello */}
          <div className="flex items-center justify-center gap-6 mt-8">

            {/* Freccia precedente */}
            <button
              type="button"
              onClick={handlePrevious}
              aria-label="Testimonianza precedente"
              className="flex items-center justify-center w-11 h-11 rounded-full border border-[#0F8B8D]/30 text-[#0F8B8D] bg-white hover:bg-[#0F8B8D] hover:text-white transition-all duration-300 cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            {/* Indicatori */}
            <div className="flex items-center gap-2">
              {testimonials.map((testimonial, index) => (
                <button
                  key={testimonial.id}
                  type="button"
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Vai alla testimonianza ${index + 1}`}
                  aria-current={currentIndex === index ? "true" : undefined}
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
              className="flex items-center justify-center w-11 h-11 rounded-full border border-[#0F8B8D]/30 text-[#0F8B8D] bg-white hover:bg-[#0F8B8D] hover:text-white transition-all duration-300 cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>

          </div>
        </div>

        {/* Frase conclusiva */}
        <div className="text-center mt-12 sm:mt-16">
          <p className="font-serif italic text-xl sm:text-2xl text-[#133C37]/80">
            «Il primo passo è concederti il tempo per te.»
          </p>
        </div>

      </div>
    </section>
  );
}

/* Singola scheda testimonianza */
function TestimonialCard({ testimonial }) {
  return (
    <figure className="group relative flex flex-col justify-between h-full bg-white rounded-3xl p-7 sm:p-8 border border-[#0F8B8D]/10 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">

      <div>
        {/* Virgolette decorative */}
        <span
          aria-hidden="true"
          className="block font-serif text-7xl leading-none text-[#0F8B8D]/25 h-12 select-none"
        >
          “
        </span>

        {/* Testo della testimonianza */}
        <blockquote className="mt-4">
          <p className="text-[#133C37]/80 text-base leading-7 italic">
            {testimonial.text}
          </p>
        </blockquote>
      </div>

      {/* Autore */}
      <figcaption className="flex items-center gap-4 mt-8 pt-6 border-t border-[#0F8B8D]/10">

        {/* Iniziale del nome */}
        <div
          aria-hidden="true"
          className="flex items-center justify-center w-12 h-12 shrink-0 rounded-full bg-[#E6F5F0] text-[#0F8B8D] font-serif text-xl font-semibold group-hover:bg-[#0F8B8D] group-hover:text-white transition-colors duration-300"
        >
          {testimonial.name.charAt(0)}
        </div>

        <div>
          <p className="font-serif text-lg font-semibold text-[#133C37]">
            {testimonial.name}
          </p>

          <p className="text-sm text-[#0F8B8D] mt-0.5">
            {testimonial.type}
          </p>
        </div>

      </figcaption>
    </figure>
  );
}