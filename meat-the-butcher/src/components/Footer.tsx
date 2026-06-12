import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-bone/10 bg-coal py-8">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="font-body text-xs text-bone-dim">
            © {new Date().getFullYear()} Meat the Butcher. Alle Rechte vorbehalten.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <a
              href="/bbq-catering-euskirchen/"
              className="font-body text-xs uppercase tracking-[0.2em] text-bone-dim transition-colors hover:text-ember-light"
            >
              BBQ Catering
            </a>
            <a
              href="/faq/"
              className="font-body text-xs uppercase tracking-[0.2em] text-bone-dim transition-colors hover:text-ember-light"
            >
              FAQ
            </a>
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
