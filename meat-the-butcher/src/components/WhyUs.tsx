import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const REASONS = [
  'Grillkunst mit Leidenschaft und Präzision — Ihr Catering Service in Euskirchen',
  'Premium-Fleisch & Zutaten in Spitzenqualität',
  'Individuelle BBQ-Konzepte für jedes Event in Euskirchen, Kreis Euskirchen und Umgebung',
  'Live-Cooking mit Showfaktor und Flammenmagie',
  'Genussmomente auch für Veganer & Vegetarier',
  'Rundum-Service für ein unvergessliches BBQ-Erlebnis',
];

export default function WhyUs() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.whyus-row',
        { opacity: 0, x: -60 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.whyus-list', start: 'top 75%' },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative overflow-hidden bg-coal py-24 md:py-36">
      <span
        className="text-outline pointer-events-none absolute -left-6 bottom-0 select-none font-display text-[22vw] leading-none"
        aria-hidden="true"
      >
        FIRE
      </span>

      <div className="relative mx-auto max-w-6xl px-5 md:px-10">
        <p className="mb-4 font-body text-xs font-medium uppercase tracking-[0.45em] text-ember-light">
          Warum uns wählen?
        </p>
        <h2 className="mb-16 font-display text-6xl leading-none tracking-wide text-bone md:text-8xl">
          SECHS <span className="font-serif italic text-ember-light">gute</span> GRÜNDE
        </h2>

        <ul className="whyus-list divide-y divide-bone/10 border-y border-bone/10">
          {REASONS.map((reason, i) => (
            <li
              key={i}
              className="whyus-row group flex items-baseline gap-6 px-2 py-7 transition-colors duration-300 hover:bg-ember/10 md:gap-12 md:px-6"
            >
              <span className="font-display text-3xl text-ember transition-transform duration-300 group-hover:scale-125 md:text-4xl">
                {String(i + 1).padStart(2, '0')}
              </span>
              <p className="font-body text-lg leading-snug text-bone-dim transition-colors duration-300 group-hover:text-bone md:text-2xl">
                {reason}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
