# Takween | تَكوِين — Landing Page

Bilingual (Arabic RTL / English LTR) landing page for **تَكوِين | Takween**, built with React, TypeScript, Vite, and native CSS Scroll-Driven Animations.

## Project Structure

- `src/data/translations.ts` — All Arabic (`ar`) and English (`en`) copy. Edit text here.
- `src/data/links.ts` — All social/contact URLs, labels, and channel/direct badges. Edit links here.
- `src/styles/tokens.css` — V2 Brand Identity color palette and typography tokens.
- `src/styles/motion.css` — Native CSS Scroll-Driven Animations (`animation-timeline: view()` / `scroll()`) with `prefers-reduced-motion` support.
- `src/styles/global.css` — Logical-property RTL/LTR responsive layout.
- `src/components/` — `Header`, `AboutSection`, `ServicesSection`, `ContactSection`, and `Icons`.
- `src/assets/` — V2 Brand Mark SVGs exported from the Takween V2 identity.

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The production bundle is output to `dist/`.
