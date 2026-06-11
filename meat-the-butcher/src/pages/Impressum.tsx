import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Impressum() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-coal px-5 py-20 text-bone md:px-10">
      <div className="mx-auto max-w-4xl">
        <Link
          to="/"
          className="mb-10 inline-flex items-center gap-2 font-body text-sm uppercase tracking-[0.25em] text-ember-light transition-colors hover:text-ember"
        >
          ← Zurück zur Startseite
        </Link>

        <h1 className="mb-14 font-display text-6xl tracking-wide text-bone md:text-8xl">
          IMPRES<span className="font-serif italic text-ember-light">sum</span>
        </h1>

        <div className="space-y-12 font-body leading-relaxed text-bone-dim">
          <section>
            <h2 className="mb-4 font-display text-3xl tracking-wide text-bone">
              ANGABEN GEMÄSS § 5 TMG
            </h2>
            <p>Meat the Butcher</p>
            <p>Inhaber: Lasse Hosemann</p>
            <p>Rüdesheimer Ring 142</p>
            <p>53879 Euskirchen</p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-3xl tracking-wide text-bone">KONTAKT</h2>
            <p>Telefon: +49 (0) 163 265 6288</p>
            <p>E-Mail: meatthebutcher@web.de</p>
            <p>Webseite: www.meatthebutcher.de</p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-3xl tracking-wide text-bone">
              UMSATZSTEUER-IDENTIFIKATIONSNUMMER
            </h2>
            <p>USt-IdNr.: [USt-IdNr.]</p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-3xl tracking-wide text-bone">
              VERANTWORTLICH FÜR DEN INHALT NACH § 55 ABS. 2 RSTV
            </h2>
            <p>Martin Neugebauer</p>
            <p>Eupener Str. 142</p>
            <p>53879 Euskirchen</p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-3xl tracking-wide text-bone">
              HAFTUNGSAUSSCHLUSS
            </h2>

            <h3 className="mb-2 mt-6 text-lg font-semibold text-bone">Haftung für Inhalte</h3>
            <p className="mb-4">
              Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten
              nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als
              Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde
              Informationen zu überwachen oder nach Umständen zu forschen, die auf eine
              rechtswidrige Tätigkeit hinweisen.
            </p>
            <p className="mb-4">
              Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den
              allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist
              jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich.
              Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte
              umgehend entfernen.
            </p>

            <h3 className="mb-2 mt-6 text-lg font-semibold text-bone">Haftung für Links</h3>
            <p className="mb-4">
              Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir
              keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr
              übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter
              oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt
              der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum
              Zeitpunkt der Verlinkung nicht erkennbar.
            </p>
            <p className="mb-4">
              Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete
              Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von
              Rechtsverletzungen werden wir derartige Links umgehend entfernen.
            </p>

            <h3 className="mb-2 mt-6 text-lg font-semibold text-bone">Urheberrecht</h3>
            <p className="mb-4">
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten
              unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung,
              Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes
              bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
              Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen
              Gebrauch gestattet.
            </p>
            <p>
              Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die
              Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche
              gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam
              werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von
              Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.
            </p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-3xl tracking-wide text-bone">QUELLE</h2>
            <p>
              Dieses Impressum wurde erstellt mit dem Impressum Generator von{' '}
              <a
                href="https://www.impressum-generator.de/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ember-light transition-colors hover:text-ember"
              >
                impressum-generator.de
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
