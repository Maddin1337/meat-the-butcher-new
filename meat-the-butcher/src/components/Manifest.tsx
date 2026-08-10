import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const STATEMENT =
  'Wir bringen Feuer, Geschmack und Emotion auf den Punkt — authentische Grillkunst, die euer Event in ein unvergessliches BBQ-Erlebnis verwandelt.';

const STATS = [
  { end: 5, decimals: 1, suffix: '', label: 'Google-Bewertung' },
  { end: 63, decimals: 0, suffix: '+', label: 'Begeisterte Bewertungen' },
  { end: 100, decimals: 0, suffix: '%', label: 'Leidenschaft & Handwerk' },
];

export default function Manifest() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.manifest-word',
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.06,
          ease: 'none',
          scrollTrigger: {
            trigger: '.manifest-text',
            start: 'top 75%',
            end: 'bottom 40%',
            scrub: true,
          },
        }
      );
      gsap.fromTo(
        '.manifest-stat',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.manifest-stats', start: 'top 85%' },
        }
      );

      // Count-up: Zahlen zählen schnell hoch, sobald die Stats sichtbar werden
      gsap.utils.toArray<HTMLElement>('.manifest-stat-number').forEach((el, i) => {
        const end = Number(el.dataset.end);
        const decimals = Number(el.dataset.decimals);
        const suffix = el.dataset.suffix ?? '';
        const counter = { value: 0 };
        el.textContent = counter.value.toFixed(decimals) + suffix;

        gsap.to(counter, {
          value: end,
          duration: 1.6,
          delay: i * 0.12,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.manifest-stats', start: 'top 85%' },
          onUpdate: () => {
            el.textContent = counter.value.toFixed(decimals) + suffix;
          },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative overflow-hidden bg-coal py-28 md:py-44">
      {/* Riesiges Hintergrundwort */}
      <span
        className="text-outline pointer-events-none absolute -right-8 top-8 select-none font-display text-[26vw] leading-none"
        aria-hidden="true"
      >
        BBQ
      </span>

      <div className="relative mx-auto max-w-6xl px-5 md:px-10">
        <p className="mb-8 font-body text-xs font-medium uppercase tracking-[0.45em] text-ember-light">
          Born to BBQ
        </p>
        <p className="manifest-text max-w-5xl font-display text-4xl leading-[1.05] tracking-wide text-bone sm:text-5xl md:text-7xl">
          {STATEMENT.split(' ').map((w, i) => (
            <span key={i} className="manifest-word inline-block">
              {w}&nbsp;
            </span>
          ))}
        </p>

        <div className="manifest-stats mt-20 grid grid-cols-1 gap-10 border-t border-bone/10 pt-12 sm:grid-cols-3 md:mt-28">
          {STATS.map((s) => (
            <div key={s.label} className="manifest-stat">
              <p
                className="manifest-stat-number font-display text-6xl tabular-nums text-ember-light md:text-7xl"
                data-end={s.end}
                data-decimals={s.decimals}
                data-suffix={s.suffix}
              >
                {s.end.toFixed(s.decimals)}
                {s.suffix}
              </p>
              <p className="mt-2 font-body text-sm uppercase tracking-[0.25em] text-bone-dim">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
