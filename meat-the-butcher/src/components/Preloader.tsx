import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const WORD = 'MEAT THE BUTCHER';

export default function Preloader() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          if (ref.current) ref.current.style.display = 'none';
        },
      });
      tl.fromTo(
        '.preloader-letter',
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, stagger: 0.035, duration: 0.7, ease: 'power3.out' }
      )
        .to('.preloader-line', { scaleX: 1, duration: 0.6, ease: 'power2.inOut' }, '-=0.3')
        .to('.preloader-letter', { opacity: 0.15, stagger: 0.02, duration: 0.3 }, '+=0.25')
        .to(ref.current, { yPercent: -100, duration: 0.8, ease: 'power4.inOut' }, '-=0.1');
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={ref}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-coal"
      aria-hidden="true"
    >
      <div className="flex overflow-hidden">
        {WORD.split('').map((ch, i) => (
          <span
            key={i}
            className="preloader-letter font-display text-4xl tracking-[0.18em] text-bone md:text-7xl"
          >
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        ))}
      </div>
      <div className="preloader-line mt-6 h-px w-48 origin-left scale-x-0 bg-ember md:w-80" />
    </div>
  );
}
