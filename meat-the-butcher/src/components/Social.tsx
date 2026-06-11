import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const LINKS = [
  { label: 'Instagram', handle: '@meatthebutcher2', href: 'https://instagram.com/meatthebutcher2' },
  { label: 'Facebook', handle: '/Meatthebutcher2', href: 'https://www.facebook.com/Meatthebutcher2/' },
];

export default function Social() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.social-reveal',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: ref.current, start: 'top 75%' },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="social" className="relative overflow-hidden bg-coal py-24 md:py-36">
      {/* Hashtag-Laufband */}
      <div className="mb-20 border-y border-bone/10 py-4" aria-hidden="true">
        <div className="flex w-max animate-marquee-slow items-center gap-10 whitespace-nowrap">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="flex items-center gap-10">
              <span className="font-display text-4xl tracking-[0.1em] text-bone md:text-6xl">
                #MEATTHEBUTCHER2
              </span>
              <span className="font-serif text-3xl italic text-ember-light md:text-5xl">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <div className="social-reveal mb-14">
          <p className="mb-4 font-body text-xs font-medium uppercase tracking-[0.45em] text-ember-light">
            Social Media
          </p>
          <h2 className="font-display text-6xl leading-none tracking-wide text-bone md:text-8xl">
            FOLGE <span className="font-serif italic text-ember-light">uns</span>
          </h2>
          <p className="mt-6 max-w-xl font-body text-base leading-relaxed text-bone-dim md:text-lg">
            Bleib auf dem Laufenden über unsere neuesten Events in Euskirchen und Umgebung.
          </p>
        </div>

        <div className="divide-y divide-bone/10 border-y border-bone/10">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="social-reveal group flex items-center justify-between px-2 py-8 transition-colors duration-300 hover:bg-ember/10 md:px-6 md:py-10"
            >
              <div className="flex items-baseline gap-5 md:gap-10">
                <span className="font-display text-4xl tracking-wide text-bone transition-colors duration-300 group-hover:text-ember-light md:text-6xl">
                  {l.label.toUpperCase()}
                </span>
                <span className="hidden font-body text-sm text-bone-dim sm:block md:text-base">
                  {l.handle}
                </span>
              </div>
              <span className="text-3xl text-bone-dim transition-all duration-300 group-hover:-rotate-45 group-hover:text-ember-light md:text-4xl">
                →
              </span>
            </a>
          ))}
        </div>

        <p className="social-reveal mt-12 max-w-2xl font-body text-base leading-relaxed text-bone-dim">
          Teile deine BBQ-Erlebnisse mit uns! Markiere uns auf Social Media und nutze unseren
          Hashtag, um Teil unserer Grill-Community zu werden.
        </p>
      </div>
    </section>
  );
}
