# src/
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx          # Menu sticky con CTA "Prenota ora" e toggle mobile
│   │   └── Footer.jsx          # Link rapidi, P.IVA, social e link WhatsApp
│   ├── sections/
│   │   ├── Hero.jsx            # Immagine full-bleed/split, headline e CTA principale
│   │   ├── About.jsx           # Storia dell'insegnante + badge certificazioni (RYT)
│   │   ├── StylesGrid.jsx      # Card degli stili (Hatha, Vinyasa, Yin) con livello/intensità
│   │   ├── ScheduleTable.jsx   # Calendario filtrabile per giorno, stile o luogo (Online/Studio)
│   │   ├── PricingCards.jsx    # Card prezzi (Singola, Pacchetto 5/10, Mensile)
│   │   ├── Testimonials.jsx    # Carousel recensioni allievi
│   │   └── ContactSection.jsx  # Form contatto + mappa + bottone WhatsApp diretto
│   └── ui/
│       ├── Button.jsx
│       └── ModalBooking.jsx    # Modale per prenotazione rapida


This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
