import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { scrollToSection } from '../lib/lenis';

/**
 * Hero mit echtem Kamado-Joe-Grill (Higgsfield-generiert):
 * Beim Scrollen öffnet sich der Deckel, die Glut wird sichtbar.
 *
 * Zwei Wege zum selben Effekt:
 *
 * Desktop – <video> mit `currentTime`-Scrubbing pro Frame. Scharf, kein
 * Zusatz-Download, funktioniert dort problemlos.
 *
 * Mobil – vorgerenderte Frame-Sequenz auf einem <canvas>. Video-Scrubbing ist
 * auf Android-Chrome unbrauchbar: jede currentTime-Zuweisung erzwingt einen
 * 1080p-Seek, die Seeks stauen sich und der Compositor friert ein. Dazu greift
 * `mix-blend-screen` auf einem <video> dort nicht, weil es im Hardware-Overlay
 * landet – der Grill wird zum schwarzen Kasten über der Headline. Das <canvas>
 * hat beide Probleme nicht: gezeichnet wird nur bei Frame-Wechsel, und der
 * Blend-Modus greift wie bei jedem normalen Element.
 * 41 Frames à 1376px = 672 KB gegenüber 5,6 MB Video.
 */

/* `min-height` bewusst mit drin: ein Telefon im Querformat ist breiter als
   768px, hat aber nur ~400px Höhe – ohne die Höhenbedingung würde dort der
   Video-Zweig greifen. Tablets und Desktops erfüllen beides. */
const DESKTOP = '(min-width: 768px) and (min-height: 600px)';
const MOBILE = '(max-width: 767px), (max-height: 599px)';

/* Die Mobil-Frames sind eng auf die Bildmitte zugeschnitten (29,6% der
   Videobreite). Zwei Gründe: Von einem formatfüllenden Grill-Bild ist auf
   einem 375px-Viewport ohnehin nur ein Fünftel sichtbar – der Rest wäre reine
   Dekodier-Arbeit für nichts. Und `mix-blend-screen` kompositiert bei JEDEM
   Frame die gesamte Elementfläche, auch die unsichtbaren Ränder; ein
   schmaleres Canvas halbiert diese Dauerlast.
   Ist der Viewport breiter als das Canvas, bleibt links und rechts einfach
   Headline ohne Grill-Überlagerung stehen – unter `screen` ist Schwarz
   neutral, es entsteht keine sichtbare Kante. */
const FRAME_COUNT = 61;
const FRAME_W = 450;
const FRAME_H = 848;
const framePath = (i: number) => `/hero-frames/f${String(i + 1).padStart(2, '0')}.webp`;

/* Diagnose-Overlay, nur mit ?perf=1 in der URL. Ohne den Parameter läuft
   nichts davon – kein Messcode im normalen Betrieb. Zeigt an, ob die Zeit im
   Zeichnen liegt (dann ist die Frame-Sequenz das Problem) oder ob die Bildrate
   einbricht, während das Zeichnen billig bleibt (dann liegt es am
   Compositing, also am Blend-Modus bzw. am Pin). */
const PERF = typeof window !== 'undefined' && /[?&]perf=1/.test(window.location.search);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Ziel-Fortschritt (0..1), vom ScrollTrigger gesetzt
  const progressRef = useRef(0);
  // Zeichenfunktion der Frame-Sequenz; der ScrollTrigger ruft sie direkt auf,
  // damit auf Mobil kein rAF-Dauerloop nötig ist.
  const drawFrameRef = useRef<((progress: number) => void) | null>(null);
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(DESKTOP).matches
  );

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP);
    const onChange = () => setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    /* Zwischen dem ersten Render (wo der Startwert gelesen wird) und diesem
       Effekt kann sich die Query bereits geändert haben – dieses Event ginge
       sonst verloren und die Komponente bliebe im falschen Modus hängen. */
    onChange();
    return () => mq.removeEventListener('change', onChange);
  }, []);

  /* Eingangs-Animation – auf allen Viewports */
  useEffect(() => {
    const ctx = gsap.context(() => {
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
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  /* Mobil: Frame-Sequenz laden und auf das Canvas zeichnen */
  useEffect(() => {
    if (isDesktop) return;
    const canvas = canvasRef.current;
    /* `alpha: false` spart dem Compositor die Transparenzberechnung. Für die
       Optik ändert es nichts: unter `mix-blend-screen` ist Schwarz neutral. */
    const ctx = canvas?.getContext('2d', { alpha: false });
    if (!canvas || !ctx) return;

    const frames = new Array<ImageBitmap | HTMLImageElement | null>(FRAME_COUNT).fill(null);
    let drawn = -1;
    let wanted = 0;
    let disposed = false;
    const perf = { paints: 0, drawMs: 0, frames: 0 };

    /* Das Canvas deckt sich exakt mit dem Hero – die Bildgestaltung (Grill
       beginnt bei 6% Höhe, ist 130% hoch, zentriert) passiert beim Zeichnen.
       Alles außerhalb clippt der Canvas-Kontext, statt dass der Compositor es
       mitblendet. */
    const geometry = () => {
      const cw = canvas.width;
      const ch = canvas.height;
      const dh = ch * 1.3;
      const dw = dh * (FRAME_W / FRAME_H);
      return { dx: (cw - dw) / 2, dy: ch * 0.06, dw, dh };
    };

    const paint = () => {
      /* Fehlt der gewünschte Frame noch, den nächstgelegenen geladenen
         nehmen – so bleibt das Bild beim Scrollen immer stehen statt zu
         verschwinden, während die Sequenz noch nachlädt. */
      let i = wanted;
      while (i >= 0 && !frames[i]) i--;
      if (i < 0) {
        i = wanted;
        while (i < FRAME_COUNT && !frames[i]) i++;
      }
      if (i >= FRAME_COUNT || i === drawn) return;
      drawn = i;
      const t0 = PERF ? performance.now() : 0;
      const { dx, dy, dw, dh } = geometry();
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(frames[i]!, dx, dy, dw, dh);
      if (PERF) {
        perf.paints++;
        perf.drawMs += performance.now() - t0;
      }
    };

    /* Messung: zählt Zeichenvorgänge und die reine drawImage-Zeit, dazu die
       tatsächliche Bildrate. Beides zusammen sagt, wo die Zeit hingeht. */
    let perfRaf = 0;
    let perfBox: HTMLDivElement | null = null;
    if (PERF) {
      perfBox = document.createElement('div');
      perfBox.style.cssText =
        'position:fixed;left:8px;bottom:8px;z-index:99999;background:rgba(0,0,0,.85);' +
        'color:#0f0;font:12px/1.5 monospace;padding:8px 10px;border:1px solid #0f0;' +
        'white-space:pre;pointer-events:none;border-radius:4px';
      document.body.appendChild(perfBox);
      let last = performance.now();
      const loop = () => {
        perf.frames++;
        const now = performance.now();
        if (now - last >= 1000) {
          const fps = (perf.frames * 1000) / (now - last);
          const perPaint = perf.paints ? perf.drawMs / perf.paints : 0;
          if (perfBox) {
            perfBox.textContent =
              `FPS        ${fps.toFixed(0)}\n` +
              `Zeichnen   ${perf.paints}/s\n` +
              `pro Frame  ${perPaint.toFixed(2)} ms\n` +
              `Summe      ${perf.drawMs.toFixed(1)} ms/s`;
          }
          perf.frames = 0;
          perf.paints = 0;
          perf.drawMs = 0;
          last = now;
        }
        perfRaf = requestAnimationFrame(loop);
      };
      perfRaf = requestAnimationFrame(loop);
    }

    /* Interne Auflösung = CSS-Größe (bewusst nicht × devicePixelRatio: bei
       DPR 3 wären das 2,7 Mio. Pixel pro Frame, die unter dem Blend-Modus
       jedes Mal neu kompositiert werden müssten). */
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const w = Math.round(r.width);
      const h = Math.round(r.height);
      if (!w || !h || (canvas.width === w && canvas.height === h)) return;
      canvas.width = w;
      canvas.height = h;
      drawn = -1; // Canvas-Größe zu setzen leert den Inhalt
      paint();
    };
    resize();
    window.addEventListener('resize', resize);

    drawFrameRef.current = (progress) => {
      const next = Math.max(
        0,
        Math.min(FRAME_COUNT - 1, Math.round(progress * (FRAME_COUNT - 1)))
      );
      if (next === wanted && drawn === wanted) return;
      wanted = next;
      paint();
    };

    /* `createImageBitmap` statt <img>: liefert ein fertig dekodiertes Bitmap,
       das der Browser nicht aus seinem Bild-Cache verwerfen kann. Ein normales
       <img> wird unter Speicherdruck verworfen und muss beim nächsten
       drawImage synchron neu dekodiert werden – auf dem Telefon je Frame
       etliche Millisekunden, und genau das ruckelt. */
    const load = async (i: number) => {
      try {
        /* Das erste Bild sieht der Besucher sofort – der Rest darf im
           Hintergrund nachlaufen, statt auf Mobilfunk um Bandbreite zu
           konkurrieren. */
        const res = await fetch(framePath(i), {
          priority: i === 0 ? 'high' : 'low',
        } as RequestInit);
        const blob = await res.blob();

        let frame: ImageBitmap | HTMLImageElement;
        if (typeof createImageBitmap === 'function') {
          frame = await createImageBitmap(blob);
        } else {
          const img = new Image();
          img.src = URL.createObjectURL(blob);
          await img.decode();
          frame = img;
        }

        if (disposed) {
          if (frame instanceof ImageBitmap) frame.close();
          return;
        }
        frames[i] = frame;
        // Nachzügler: sobald ein passenderer Frame da ist, neu zeichnen
        if (i === wanted || drawn < 0) paint();
      } catch {
        /* Einzelne fehlende Frames sind unkritisch – paint() greift auf den
           nächstgelegenen vorhandenen zurück. */
      }
    };

    for (let i = 0; i < FRAME_COUNT; i++) void load(i);

    return () => {
      disposed = true;
      drawFrameRef.current = null;
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(perfRaf);
      perfBox?.remove();
      // Bitmaps halten Speicher außerhalb des GC – explizit freigeben
      frames.forEach((f) => {
        if (f instanceof ImageBitmap) f.close();
      });
    };
  }, [isDesktop]);

  /* Desktop: Video-Scrubbing.
     Eigener Effekt statt innerhalb von gsap.matchMedia: der rAF-Loop ist
     reines Video-Handling und gehört an den React-Lebenszyklus, nicht in
     einen GSAP-Kontext. Startet und stoppt sauber mit `isDesktop`. */
  useEffect(() => {
    if (!isDesktop) return;
    const video = videoRef.current;
    if (!video) return;

    // currentTime weich dem Scroll-Fortschritt nachziehen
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

    // iPadOS/Safari: kurzer Play/Pause-Kick, damit Frames dekodiert werden
    const kick = () => {
      video.play().then(() => video.pause()).catch(() => {});
      window.removeEventListener('touchstart', kick);
      window.removeEventListener('pointerdown', kick);
    };
    window.addEventListener('touchstart', kick, { once: true });
    window.addEventListener('pointerdown', kick, { once: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('touchstart', kick);
      window.removeEventListener('pointerdown', kick);
    };
  }, [isDesktop]);

  /* Scroll-Storytelling: Grill öffnet sich, Texte wechseln.
     Gleiche Dramaturgie auf beiden Geräteklassen, nur der Pin unterscheidet
     sich – siehe Kommentar am mobilen Zweig. */
  useEffect(() => {
    const mm = gsap.matchMedia(sectionRef);

    const buildTimeline = (config: ScrollTrigger.Vars) => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          pin: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            progressRef.current = self.progress;
            drawFrameRef.current?.(self.progress);
          },
          ...config,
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
    };

    mm.add(DESKTOP, () => buildTimeline({ end: '+=260%', scrub: 1 }));

    /* Mobil: kürzere Strecke – auf dem Telefon wischt man weniger weit.
       `pinType: 'fixed'` ist hier die performantere Wahl: Bei 'transform'
       schreibt GSAP der Sektion in JEDEM Scroll-Frame ein neues Transform,
       und weil der Grill darüber mit `mix-blend-screen` gegen sie blendet,
       muss der Compositor die Blend-Operation 60×/s über die volle Fläche neu
       rechnen – auch wenn sich am Bild nichts geändert hat. Fixiert steht die
       Ebene still und die geblendete Textur bleibt wiederverwendbar.
       Der ursprüngliche Grund gegen 'fixed' – Androids ein- und ausfahrende
       Adressleiste – ist inzwischen anderweitig entschärft: die Hero-Höhe
       hängt an `lvh` statt `vh`, und ScrollTrigger ignoriert die dadurch
       ausgelösten Resizes (siehe App.tsx). */
    mm.add(MOBILE, () =>
      buildTimeline({ end: '+=170%', scrub: 0.6, pinType: 'fixed', anticipatePin: 1 })
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      /* Mobil `lvh` statt `vh`: bezieht sich auf den Viewport OHNE Adressleiste
         und bleibt damit konstant, während sie ein- und ausfährt. Die UI-Ebene
         sitzt weit genug oben, um auch bei sichtbarer Leiste im Bild zu
         bleiben. */
      className="relative h-[100lvh] overflow-hidden bg-coal md:h-screen"
      aria-label="Intro – Meat The Butcher BBQ Catering"
    >
      {/* Riesige Headline – liegt hinter dem Grill.
          `will-change-transform` hebt beide Zeilen auf eigene Compositor-Layer.
          Das ist hier kein blindes Micro-Tuning: Der Grill darüber blendet mit
          `mix-blend-screen` gegen genau diesen Backdrop, und ohne eigene Layer
          muss der riesige Text (bis 16rem) bei jedem Frame neu gerastert
          werden, statt als fertige Textur wiederverwendet zu werden. */}
      <div className="absolute inset-0 z-0 flex flex-col items-center justify-center select-none">
        <div className="hero-line-1 overflow-hidden will-change-transform">
          <div className="hero-line-inner font-display leading-[0.85] text-bone text-[clamp(4.5rem,17vw,16rem)] tracking-[0.02em]">
            MEAT&nbsp;<span className="hero-the font-serif italic text-bone md:text-ember-light">the</span>
          </div>
        </div>
        <div className="hero-line-2 overflow-hidden will-change-transform">
          <div className="hero-line-inner font-display leading-[0.85] text-bone text-[clamp(4.5rem,17vw,16rem)] tracking-[0.02em]">
            BUTCHER
          </div>
        </div>
      </div>

      {/* Der Grill, per Scroll gescrubbt – Desktop als Video, Mobil als
          Frame-Sequenz auf dem Canvas. Beide Elemente stehen immer im DOM und
          werden nur per CSS getauscht: ScrollTrigger verschiebt den Hero beim
          Pinnen, ein Element-Austausch in diesem Teilbaum quittiert React
          sonst mit removeChild-Fehlern. Ohne `src` lädt das <video> nichts.
          mix-blend-screen: der schwarze Studio-Hintergrund wird durchlässig,
          die Headline bleibt dahinter sichtbar – der Grill liegt davor.
          Positionierung in %, nicht in vh: bezieht sich damit auf die echte
          Hero-Höhe und nicht auf den schwankenden Android-Viewport. */}
      <video
        ref={videoRef}
        src={isDesktop ? '/kamado-hero.mp4' : undefined}
        poster="/kamado-hero-still.jpg"
        muted
        playsInline
        preload={isDesktop ? 'auto' : 'none'}
        disablePictureInPicture
        className={`absolute left-1/2 top-[6%] z-10 h-[130%] w-auto max-w-none -translate-x-1/2 mix-blend-screen ${
          isDesktop ? '' : 'hidden'
        }`}
        aria-hidden="true"
      />
      {/* Deckungsgleich mit dem Hero, nicht größer: die geblendete Fläche ist
          damit nie größer als das, was man tatsächlich sieht. Position und
          Größe des Grills darin übernimmt die Zeichenroutine. */}
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 z-10 h-full w-full mix-blend-screen ${
          isDesktop ? 'hidden' : ''
        }`}
        aria-hidden="true"
      />

      {/* Atmosphärische Glut-Akzente über dem Grill. Auf Mobil ausgeblendet:
          zwei vollflächige Alpha-Ebenen mit 10% bzw. 7% Deckkraft liegen im
          selben Compositing-Durchgang wie der geblendete Grill und kosten dort
          bei jedem Frame – sichtbar sind sie kaum. */}
      <div className="pointer-events-none absolute inset-0 z-10 hidden bg-[radial-gradient(ellipse_60%_50%_at_50%_60%,rgba(196,30,58,0.10),transparent_70%)] md:block" />
      <div className="pointer-events-none absolute inset-0 z-10 hidden bg-[radial-gradient(ellipse_40%_30%_at_50%_100%,rgba(255,107,43,0.07),transparent_70%)] md:block" />

      {/* Vignette für den Übergang */}
      <div className="hero-vignette pointer-events-none absolute inset-0 z-20 bg-gradient-to-b from-transparent via-transparent to-coal opacity-40" />

      {/* UI-Ebene */}
      <div className="pointer-events-none absolute inset-0 z-30">
        <p className="hero-sub absolute bottom-[32%] left-5 right-5 max-w-none text-center font-body text-sm leading-relaxed text-bone-dim md:bottom-[10%] md:left-10 md:right-auto md:max-w-xs md:text-left md:text-base">
          Ultimative Grill- und BBQ-Erlebnisse im{' '}
          <em className="font-serif text-bone">„Open Kitchen Style"</em> — Ihr professioneller
          Catering Service in Euskirchen, Region Euskirchen und Umgebung.
        </p>

        <div className="hero-cta pointer-events-auto absolute bottom-[19%] left-5 right-5 md:bottom-[10%] md:left-auto md:right-10">
          <button
            onClick={() => scrollToSection('contact')}
            className="ember-pulse group flex w-full items-center justify-center gap-3 bg-ember px-7 py-4 font-display text-xl tracking-[0.2em] text-bone transition-colors duration-300 hover:bg-ember-light md:w-auto md:justify-start"
          >
            JETZT ANFRAGEN
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </button>
        </div>

        <div className="hero-scrollhint absolute bottom-[9%] left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 md:bottom-6">
          <span className="font-body text-[10px] uppercase tracking-[0.4em] text-bone-dim">
            Scrollen
          </span>
          <div className="flex h-9 w-5 items-start justify-center rounded-full border border-bone-dim/40 pt-1.5">
            <div className="scroll-dot h-1.5 w-1.5 rounded-full bg-ember-light" />
          </div>
        </div>

        {/* Phase 2: erscheint, während sich der Deckel öffnet */}
        <div className="hero-phase2 absolute right-5 top-[58%] max-w-md -translate-y-1/2 text-right opacity-0 md:top-1/2 md:right-[7vw]">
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
