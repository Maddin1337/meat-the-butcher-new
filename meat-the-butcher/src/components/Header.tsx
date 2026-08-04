import { useEffect, useState } from 'react';
import { scrollToSection, scrollToTop } from '../lib/lenis';

const NAV = [
  { id: 'hero', label: 'Home' },
  { id: 'features', label: 'Erlebnis' },
  { id: 'gallery', label: 'Galerie' },
  { id: 'contact', label: 'Kontakt' },
  { id: 'social', label: 'Social' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    if (id === 'hero') {
      scrollToTop();
    } else {
      scrollToSection(id);
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-11 z-50 transition-all duration-500 md:top-12 ${
          scrolled ? 'bg-coal/85 py-3 backdrop-blur-md' : 'bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1700px] items-center justify-between px-5 md:px-10">
          <button
            onClick={() => go('hero')}
            className="flex items-center gap-3"
            aria-label="Meat The Butcher – zur Startseite"
          >
            <img
              src="/logo-meatthebutcher.webp"
              alt="Meat The Butcher Logo"
              className="h-10 w-auto md:h-12"
            />
            <span className="hidden font-display text-xl tracking-[0.2em] text-bone sm:block">
              MEAT THE BUTCHER
            </span>
          </button>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Hauptnavigation">
            {NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => go(n.id)}
                className="group relative font-display text-lg tracking-[0.2em] text-bone-dim transition-colors hover:text-bone"
              >
                {n.label.toUpperCase()}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-ember transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
            <button
              onClick={() => go('contact')}
              className="border border-ember px-5 py-2 font-display text-lg tracking-[0.2em] text-bone transition-colors duration-300 hover:bg-ember"
            >
              JETZT ANFRAGEN
            </button>
          </nav>

          <button
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Menü schließen' : 'Menü öffnen'}
            aria-expanded={open}
          >
            <span
              className={`h-px w-7 bg-bone transition-transform duration-300 ${open ? 'translate-y-[3.5px] rotate-45' : ''}`}
            />
            <span
              className={`h-px w-7 bg-bone transition-transform duration-300 ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`}
            />
          </button>
        </div>
      </header>

      {/* Mobile-Menü */}
      <div
        className={`fixed inset-x-0 bottom-0 top-11 z-40 flex flex-col items-center justify-center gap-6 bg-coal/97 backdrop-blur-xl transition-all duration-500 md:top-12 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        {NAV.map((n, i) => (
          <button
            key={n.id}
            onClick={() => go(n.id)}
            className="font-display text-5xl tracking-[0.15em] text-bone transition-colors hover:text-ember-light"
            style={{ transitionDelay: `${i * 40}ms` }}
          >
            {n.label.toUpperCase()}
          </button>
        ))}
        <button
          onClick={() => go('contact')}
          className="mt-4 border border-ember px-8 py-3 font-display text-2xl tracking-[0.2em] text-bone"
        >
          JETZT ANFRAGEN
        </button>
      </div>
    </>
  );
}
