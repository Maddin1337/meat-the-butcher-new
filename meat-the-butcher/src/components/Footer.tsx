import { Link } from 'react-router-dom';
import { scrollToSection } from '../lib/lenis';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-bone/10 bg-coal pb-10 pt-20">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
          <div>
            <img
              src="/logo-meatthebutcher.webp"
              alt="Meat The Butcher Logo"
              className="mb-6 h-16 w-auto"
            />
            <p className="max-w-sm font-body text-sm leading-relaxed text-bone-dim">
              BBQ Catering vom Profi — Open Kitchen Style für unvergessliche Events in Euskirchen
              und Umgebung.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3" aria-label="Fußnavigation">
            {[
              { id: 'hero', label: 'Home' },
              { id: 'features', label: 'Erlebnis' },
              { id: 'gallery', label: 'Galerie' },
              { id: 'contact', label: 'Kontakt' },
              { id: 'social', label: 'Social' },
            ].map((n) => (
              <button
                key={n.id}
                onClick={() => scrollToSection(n.id)}
                className="font-display text-lg tracking-[0.2em] text-bone-dim transition-colors hover:text-ember-light"
              >
                {n.label.toUpperCase()}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-bone/10 pt-8 sm:flex-row">
          <p className="font-body text-xs text-bone-dim">
            © {new Date().getFullYear()} Meat the Butcher. Alle Rechte vorbehalten.
          </p>
          <div className="flex gap-6">
            <Link
              to="/impressum"
              className="font-body text-xs uppercase tracking-[0.2em] text-bone-dim transition-colors hover:text-ember-light"
            >
              Impressum
            </Link>
            <Link
              to="/datenschutz"
              className="font-body text-xs uppercase tracking-[0.2em] text-bone-dim transition-colors hover:text-ember-light"
            >
              Datenschutz
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
