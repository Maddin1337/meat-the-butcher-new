# Meat The Butcher — BBQ & Grill Catering Euskirchen

Komplett neu entwickelte Website für [meatthebutcher.de](https://www.meatthebutcher.de/) — ein immersives Scroll-Erlebnis mit einem fotorealistischen Kamado-Grill, der sich beim Scrollen öffnet.

## Highlights

- **Kamado-Grill-Video (KI-generiert via Higgsfield)**: Fotorealistischer Kamado Joe in der Hero-Section. Das Video wird per Scroll gescrubbt — beim Scrollen öffnet sich der Deckel und die glühende Kohle wird sichtbar (`public/kamado-hero.mp4`, alle Frames als Keyframes kodiert für flüssiges Seeking).
- **GSAP ScrollTrigger**: Scroll-Storytelling in der Hero-Section (gepinnt über 260 % Viewport-Höhe), Wort-für-Wort-Reveals, Parallax-Bilder, Clip-Path-Animationen.
- **Lenis Smooth Scrolling**: Butterweiches Scrollen, synchronisiert mit GSAP.
- **Horizontale Galerie**: Gepinnte, horizontal scrollende Showcase-Strecke plus Masonry-Bilderwand mit Lightbox (Tastatur-Navigation: ←, →, Esc).
- **Kontaktformular**: EmailJS-Anbindung mit Validierung, LocalStorage-Entwurfsspeicherung und Erfolgs-Modal.
- **Reduced Motion**: `prefers-reduced-motion` wird respektiert.

## Tech-Stack

| Bereich | Technologie |
|---|---|
| Framework | React 19 + TypeScript |
| Build | Vite 8 |
| Styling | Tailwind CSS 3 |
| Animation | GSAP 3 (ScrollTrigger) + Lenis |
| Hero-Video | Higgsfield (KI-generiert), Scroll-Scrubbing |
| Formular | EmailJS |
| Routing | React Router 7 |

## Entwicklung

```bash
npm install
npm run dev       # Dev-Server auf http://localhost:5173
npm run build     # Production-Build nach dist/
npm run preview   # Build-Vorschau
```

## Struktur

```
src/
├── components/      # Hero, Features, Gallery, Contact, ...
├── pages/           # Impressum, Datenschutz
├── config/          # EmailJS-Zugangsdaten, Galerie-IDs
└── lib/             # Lenis-Singleton (Smooth Scroll)
public/
├── gallery/         # 55 Event-Fotos (+ Thumbnails)
├── kamado-hero.mp4  # Hero-Video (Scroll-Scrubbing)
└── logo-*.{png,webp}
```

## Konfiguration

- **EmailJS**: Service-/Template-ID und Public Key in `src/config/emailjs.ts`
- **Galerie**: Bild-IDs in `src/config/gallery.ts`, Dateien unter `public/gallery/`
