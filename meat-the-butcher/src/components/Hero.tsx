import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { scrollToSection } from '../lib/lenis';

/**
 * Hero mit echtem Kamado-Joe-Video (Higgsfield-generiert):
 * Beim Scrollen wird das Video gescrubbt – der Deckel öffnet sich,
 * die Glut wird sichtbar.
 */
export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  // Ziel-Fortschritt (0..1), vom ScrollTrigger gesetzt
  const progressRef = useRef(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Video-Scrubbing: currentTime weich dem Scroll-Fortschritt nachziehen
    let rafId = 0;
    const tick = () => {
      if (video.readyState >= 2 && video.duration) {
        // letzte ~50ms aussparen, damit das Video nie "endet"
        const target = progressRef.current * (video.duration - 0.05);
        const diff = target - video.currentTime;
        if (Math.abs(diff) > 0.005) {
          video.currentTime += diff * 0.16;
        }
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    // iOS/Safari: kurzer Play/Pause-Kick, damit Frames dekodiert werden
    const kick = () => {
      video.play().then(() => video.pause()).catch(() => {});
      window.removeEventListener('touchstart', kick);
      window.removeEventListener('pointerdown', kick);
    };
    window.addEventListener('touchstart', kick, { once: true });
    window.addEventListener('pointerdown', kick, { once: true });

    const ctx = gsap.context(() => {
      // Eingangs-Animation
      gsap.fromTo(
        '.hero-line-inner',
        { yPercent: 110 },
        { yPercent: 0, duration: 1.1, ease: 'power4.out', stagger: 0.12, delay: 0.3 }
      );
      gsap.fromTo(
        ['.hero-sub', '.hero-cta', '.hero-scrollhint'],
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, delay: 0.7 }
      );

      // Scroll-Storytelling: Grill öffnet sich (Video-Scrub), Texte wechseln
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=260%',
          pin: true,
          scrub: 1,
          onUpdate: (self) => {
            progressRef.current = self.progress;
          },
        },
      });

      tl.to('.hero-line-1', { yPercent: -46, opacity: 0.12, ease: 'none', duration: 0.34 }, 0)
        .to('.hero-line-2', { yPercent: 46, opacity: 0.12, ease: 'none', duration: 0.34 }, 0)
        .fromTo(
          ['.hero-sub', '.hero-cta', '.hero-scrollhint'],
          { opacity: 1, y: 0 },
          { opacity: 0, y: -30, duration: 0.18, immediateRender: false },
          0
        )
        .fromTo(
          '.hero-phase2',
          { opacity: 0, y: 60 },
          { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' },
          0.4
        )
        .to('.hero-phase2', { opacity: 0, y: -50, duration: 0.18 }, 0.82)
        .to('.hero-vignette', { opacity: 0.85, duration: 0.3 }, 0.7);
    }, sectionRef);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('touchstart', kick);
      window.removeEventListener('pointerdown', kick);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative h-screen overflow-hidden bg-coal"
      aria-label="Intro – Meat The Butcher BBQ Catering"
    >
      {/* Riesige Headline – liegt hinter dem Grill-Video */}
      <div className="absolute inset-0 z-0 flex flex-col items-center justify-center select-none">
        <div className="hero-line-1 overflow-hidden">
          <div className="hero-line-inner font-display leading-[0.85] text-bone text-[clamp(4.5rem,17vw,16rem)] tracking-[0.02em]">
            MEAT&nbsp;<span className="hero-the font-serif italic text-bone md:text-ember-light">the</span>
          </div>
        </div>
        <div className="hero-line-2 overflow-hidden">
          <div className="hero-line-inner font-display leading-[0.85] text-bone text-[clamp(4.5rem,17vw,16rem)] tracking-[0.02em]">
            BUTCHER
          </div>
        </div>
      </div>

      {/* Echtes Kamado-Joe-Video, per Scroll gescrubbt.
          mix-blend-screen: der schwarze Studio-Hintergrund wird durchlässig,
          die Headline bleibt dahinter sichtbar – der Grill liegt davor.
          Positionierung: beginnt unterhalb des Menüs und läuft über den unteren
          Rand hinaus – der Grill ist oben komplett sichtbar, der Standfuß wird
          unten beschnitten. */}
      <video
        ref={videoRef}
        src="/kamado-hero.mp4"
        poster="/kamado-hero-still.jpg"
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        className="absolute left-1/2 top-[6vh] z-10 h-[130vh] w-auto max-w-none -translate-x-1/2 mix-blend-screen"
        aria-hidden="true"
      />

      {/* Atmosphärische Glut-Akzente über dem Video */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_60%_50%_at_50%_60%,rgba(196,30,58,0.10),transparent_70%)]" />
      <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_40%_30%_at_50%_100%,rgba(255,107,43,0.07),transparent_70%)]" />

      {/* Vignette für den Übergang */}
      <div className="hero-vignette pointer-events-none absolute inset-0 z-20 bg-gradient-to-b from-transparent via-transparent to-coal opacity-40" />

      {/* UI-Ebene */}
      <div className="pointer-events-none absolute inset-0 z-30">
        <p className="hero-sub absolute bottom-[27vh] left-5 right-5 max-w-none text-center font-body text-sm leading-relaxed text-bone-dim md:bottom-[10vh] md:left-10 md:right-auto md:max-w-xs md:text-left md:text-base">
          Ultimative Grill- und BBQ-Erlebnisse im{' '}
          <em className="font-serif text-bone">„Open Kitchen Style"</em> — Ihr professioneller
          Catering Service in Euskirchen, Region Euskirchen und Umgebung.
        </p>

        <div className="hero-cta pointer-events-auto absolute bottom-[14vh] left-5 right-5 md:bottom-[10vh] md:left-auto md:right-10">
          <button
            onClick={() => scrollToSection('contact')}
            className="ember-pulse group flex w-full items-center justify-center gap-3 bg-ember px-7 py-4 font-display text-xl tracking-[0.2em] text-bone transition-colors duration-300 hover:bg-ember-light md:w-auto md:justify-start"
          >
            JETZT ANFRAGEN
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </button>
        </div>

        <div className="hero-scrollhint absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2">
          <span className="font-body text-[10px] uppercase tracking-[0.4em] text-bone-dim">
            Scrollen
          </span>
          <div className="flex h-9 w-5 items-start justify-center rounded-full border border-bone-dim/40 pt-1.5">
            <div className="scroll-dot h-1.5 w-1.5 rounded-full bg-ember-light" />
          </div>
        </div>

        {/* Phase 2: erscheint, während sich der Deckel öffnet */}
        <div className="hero-phase2 absolute right-5 top-[62%] max-w-md -translate-y-1/2 text-right opacity-0 md:top-1/2 md:right-[7vw]">
          <p className="font-serif text-4xl italic leading-tight text-bone md:text-6xl">
            Feuer.
            <br />
            Geschmack.
            <br />
            <span className="text-ember-light">Emotion.</span>
          </p>
          <p className="mt-5 ml-auto max-w-[16rem] font-body text-sm leading-relaxed text-bone-dim md:max-w-xs md:text-base">
            Direkt vor euren Augen grillen unsere Profis auf Feuerplatten, im Holzbackofen und auf
            Kamado-Grills.
          </p>
        </div>
      </div>
    </section>
  );
}
