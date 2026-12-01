# Khana Anywhere — Marketing Website

A React + TypeScript + Vite rebuild and redesign of [khanaanywhere.com](https://khanaanywhere.com/).
It uses no UI libraries: each component has its own plain CSS file, and the design tokens live in `src/styles.css`.

## Run

```bash
cd website
npm install
npm run dev      # http://localhost:5180
npm run build    # type-check + production build to dist/
```

## Structure

```
src/
  data/content.ts        All site copy (menu, partners, plans, reviews, team, FAQ, contact)
  styles.css             Design tokens (light/dark), base styles, buttons, chips, tabs
  hooks/                 useRevealAll (scroll reveal), useInView
  components/
    Navbar               Sticky glass nav, mobile drawer, dark-mode toggle (persisted)
    Hero                 Editorial headline, floating phone + info cards, dish ribbon marquee
    WeeklyMenu           Day picker → animated thali plate for each day's sample meal
    Coverage             Aurangabad service-area card with animated radar
    Partners             Filterable verified-kitchen cards (veg / non-veg / thali)
    ProblemSolution      Problem cards + solution panel
    HowItWorks           4-step timeline + auto-playing app-screen carousel
    Features             Feature grid + "without vs with" comparison
    Packages             Filterable plans with per-meal price, plus a trust strip
    Reviews              Endorsement bento + two-row Google Play review marquee
    Press                Count-up stats + press clippings with lightbox
    Team (About)         About/audiences + team (founder hero card)
    Faq                  Accessible accordion
    Contact              Enquiry / partner forms → opens WhatsApp with a pre-filled message
    Download             App download CTA
    Footer, MobileDock   Footer and a fixed mobile action bar (Get app / Call / WhatsApp)
```

## Notes

- The images in `public/images` (logo, app screenshots, team, press) come from the original site.
- Forms have no backend. On submit they open WhatsApp (`wa.me/919607992777`) with the details filled in.
  To use an API instead, replace `onSubmit` in `components/Contact.tsx`.
- The site respects `prefers-color-scheme` and `prefers-reduced-motion`.
