import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GALLERY_IDS, galleryAlt, galleryImage, galleryThumb } from '../config/gallery';

const SHOWCASE_COUNT = 8;
const GRID_STEP = 12;

export default function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(GRID_STEP);
  const [lightbox, setLightbox] = useState<number | null>(null); // Index in GALLERY_IDS

  const showcase = GALLERY_IDS.slice(0, SHOWCASE_COUNT);
  const gridIds = GALLERY_IDS.slice(SHOWCASE_COUNT);

  /* Horizontale Scroll-Strecke */
  useEffect(() => {
    const mm = gsap.matchMedia();

    /* Der gepinnte Horizontal-Scroll läuft NUR auf Desktop.
       Auf Touch-Geräten (iOS) ist ScrollTrigger-Pinning mit `position: fixed`,
       Momentum-Scrolling und der dynamischen Adressleiste (100vh ändert sich)
       unzuverlässig – die Sektion bleibt hängen und blockiert das vertikale
       Scrollen. Mobil wird die Reihe stattdessen nativ horizontal geswipet. */
    mm.add('(min-width: 768px)', () => {
      const track = trackRef.current;
      if (!track) return;
      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: '.gallery-horizontal',
          start: 'top top',
          end: () => `+=${getDistance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      /* Die Showcase-Bilder laden verzögert nach – erst dann steht die echte
         Track-Breite fest. ScrollTrigger muss danach neu vermessen. */
      const showcaseImgs = Array.from(
        ref.current?.querySelectorAll<HTMLImageElement>('.gallery-horizontal img') ?? []
      );
      const refresh = () => ScrollTrigger.refresh();
      const pending = showcaseImgs.filter((img) => !img.complete);
      pending.forEach((img) => {
        img.addEventListener('load', refresh);
        img.addEventListener('error', refresh);
      });

      return () => {
        pending.forEach((img) => {
          img.removeEventListener('load', refresh);
          img.removeEventListener('error', refresh);
        });
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(track, { clearProps: 'transform,translate' });
      };
    });

    /* Einblend-Animation der Bilderwand – auf allen Viewports. */
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gallery-grid-item',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.05,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.gallery-grid', start: 'top 80%' },
        }
      );
    }, ref);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  /* Lightbox-Steuerung */
  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (dir: number) => {
      setLightbox((cur) =>
        cur === null ? null : (cur + dir + GALLERY_IDS.length) % GALLERY_IDS.length
      );
    },
    []
  );

  useEffect(() => {
    if (lightbox === null) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightbox, close, step]);

  return (
    <section ref={ref} id="gallery" className="relative bg-coal-lighter">
      {/* Horizontale Showcase-Strecke (Desktop: gepinnt, Mobil: nativer Swipe) */}
      <div className="gallery-horizontal h-[82vh] overflow-x-auto overflow-y-hidden md:h-screen md:overflow-hidden">
        <div ref={trackRef} className="flex h-full w-max items-center gap-6 px-5 md:gap-10 md:px-10">
          <div className="flex w-[80vw] shrink-0 flex-col justify-center md:w-[36vw]">
            <p className="mb-4 font-body text-xs font-medium uppercase tracking-[0.45em] text-ember-light">
              Einblicke
            </p>
            <h2 className="font-display text-6xl leading-none tracking-wide text-bone md:text-8xl">
              GAL
              <span className="font-serif italic text-ember-light">erie</span>
            </h2>
            <p className="mt-6 max-w-sm font-body text-base leading-relaxed text-bone-dim md:text-lg">
              Einblicke in unsere BBQ-Events und kulinarischen Kreationen — Catering Euskirchen.
            </p>
            <p className="mt-10 flex items-center gap-3 font-body text-xs uppercase tracking-[0.35em] text-bone-dim">
              Weiter scrollen <span className="text-ember-light">→</span>
            </p>
          </div>

          {showcase.map((id, i) => (
            <button
              key={id}
              onClick={() => setLightbox(i)}
              className={`gallery-card group relative shrink-0 overflow-hidden ${
                i % 2 === 0 ? 'h-[62vh] self-center' : 'h-[48vh] self-start mt-[16vh]'
              }`}
              aria-label={`Bild ${i + 1} vergrößern`}
            >
              <img
                src={galleryImage(id)}
                alt={galleryAlt(id, i)}
                className="h-full w-auto object-cover"
                loading="lazy"
              />
              <span className="absolute bottom-3 left-3 font-display text-lg tracking-[0.25em] text-bone opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {String(i + 1).padStart(2, '0')} / {String(GALLERY_IDS.length).padStart(2, '0')}
              </span>
              <span className="absolute inset-0 bg-gradient-to-t from-coal/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </button>
          ))}

          <div className="flex w-[60vw] shrink-0 items-center justify-center md:w-[28vw]">
            <p className="text-center font-serif text-3xl italic text-bone-dim md:text-4xl">
              … und viele <span className="text-ember-light">weitere Momente</span> unten entdecken
            </p>
          </div>
        </div>
      </div>

      {/* Bilderwand */}
      <div className="mx-auto max-w-[1500px] px-5 pb-28 pt-20 md:px-10">
        <div className="gallery-grid columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
          {gridIds.slice(0, visible).map((id, i) => (
            <button
              key={id}
              onClick={() => setLightbox(SHOWCASE_COUNT + i)}
              className="gallery-grid-item gallery-card block w-full overflow-hidden"
              aria-label="Bild vergrößern"
            >
              <img
                src={galleryThumb(id)}
                alt={galleryAlt(id, SHOWCASE_COUNT + i)}
                className="w-full object-cover"
                loading="lazy"
              />
            </button>
          ))}
        </div>

        {visible < gridIds.length && (
          <div className="mt-12 text-center">
            <button
              onClick={() => setVisible((v) => v + GRID_STEP)}
              className="border border-bone/25 px-10 py-4 font-display text-xl tracking-[0.25em] text-bone transition-all duration-300 hover:border-ember hover:bg-ember"
            >
              MEHR BILDER ANZEIGEN
            </button>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-coal/95 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Bildansicht"
          onClick={close}
        >
          <img
            src={galleryImage(GALLERY_IDS[lightbox])}
            alt={galleryAlt(GALLERY_IDS[lightbox], lightbox)}
            className="max-h-[85vh] max-w-[90vw] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            onClick={close}
            className="absolute right-5 top-5 font-display text-xl tracking-[0.2em] text-bone-dim transition-colors hover:text-ember-light"
            aria-label="Schließen"
          >
            SCHLIESSEN ✕
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            className="absolute left-3 top-1/2 -translate-y-1/2 p-4 text-4xl text-bone-dim transition-colors hover:text-ember-light md:left-8"
            aria-label="Vorheriges Bild"
          >
            ←
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-4 text-4xl text-bone-dim transition-colors hover:text-ember-light md:right-8"
            aria-label="Nächstes Bild"
          >
            →
          </button>
          <span className="absolute bottom-5 left-1/2 -translate-x-1/2 font-display text-lg tracking-[0.3em] text-bone-dim">
            {lightbox + 1} / {GALLERY_IDS.length}
          </span>
        </div>
      )}
    </section>
  );
}
