import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Datenschutz() {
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
          DATEN<span className="font-serif italic text-ember-light">schutz</span>
        </h1>

        <div className="space-y-12 font-body leading-relaxed text-bone-dim">
          <section>
            <h2 className="mb-4 font-display text-3xl tracking-wide text-bone">
              DATENSCHUTZERKLÄRUNG
            </h2>
            <p>
              Wir freuen uns über Ihr Interesse an unserer Webseite. Der Schutz Ihrer persönlichen
              Daten ist uns ein besonderes Anliegen. Nachfolgend informieren wir Sie im Detail über
              den Umgang mit Ihren Daten.
            </p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-3xl tracking-wide text-bone">
              1. DATENSCHUTZ AUF EINEN BLICK
            </h2>

            <h3 className="mb-2 mt-6 text-lg font-semibold text-bone">Allgemeine Hinweise</h3>
            <p className="mb-4">
              Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren
              personenbezogenen Daten passiert, wenn Sie diese Webseite besuchen. Personenbezogene
              Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
              Ausführliche Informationen zum Thema Datenschutz entnehmen Sie unserer unter diesem
              Text aufgeführten Datenschutzerklärung.
            </p>

            <h3 className="mb-2 mt-6 text-lg font-semibold text-bone">
              Datenerfassung auf dieser Webseite
            </h3>
            <p className="mb-4">
              <strong className="text-bone">
                Wer ist verantwortlich für die Datenerfassung auf dieser Webseite?
              </strong>
            </p>
            <p className="mb-4">
              Die Datenverarbeitung auf dieser Webseite erfolgt durch den Webseitenbetreiber.
              Dessen Kontaktdaten können Sie dem Impressum dieser Webseite entnehmen.
            </p>

            <h3 className="mb-2 mt-6 text-lg font-semibold text-bone">
              Wie erfassen wir Ihre Daten?
            </h3>
            <p className="mb-4">
              Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen. Hierbei
              kann es sich z.B. um Daten handeln, die Sie in ein Kontaktformular eingeben.
            </p>
            <p className="mb-4">
              Andere Daten werden automatisch oder nach Ihrer Einwilligung durch unsere IT-Systeme
              erfasst. Das sind vor allem technische Daten (z.B. Internetbrowser, Betriebssystem
              oder Uhrzeit des Seitenaufrufs). Die Erfassung dieser Daten erfolgt automatisch,
              sobald Sie diese Webseite betreten.
            </p>

            <h3 className="mb-2 mt-6 text-lg font-semibold text-bone">
              Wofür nutzen wir Ihre Daten?
            </h3>
            <p className="mb-4">
              Ein Teil der Daten wird erhoben, um eine fehlerfreie Bereitstellung der Webseite zu
              gewährleisten. Andere Daten können zur Analyse Ihres Nutzerverhaltens verwendet
              werden.
            </p>

            <h3 className="mb-2 mt-6 text-lg font-semibold text-bone">
              Welche Rechte haben Sie bezüglich Ihrer Daten?
            </h3>
            <p className="mb-4">
              Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und
              Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten. Sie haben außerdem ein
              Recht, die Berichtigung oder Löschung dieser Daten zu verlangen. Wenn Sie eine
              Einwilligung zur Datenverarbeitung erteilt haben, können Sie diese Einwilligung
              jederzeit für die Zukunft widerrufen. Außerdem haben Sie das Recht, unter bestimmten
              Umständen die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu
              verlangen. Des Weiteren steht Ihnen ein Beschwerderecht bei der zuständigen
              Aufsichtsbehörde zu.
            </p>
            <p>
              Hierzu sowie zu weiteren Fragen zum Thema Datenschutz können Sie sich jederzeit an
              uns wenden.
            </p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-3xl tracking-wide text-bone">
              2. HOSTING UND CONTENT DELIVERY NETWORKS (CDN)
            </h2>
            <p className="mb-4">
              Wir hosten unsere Webseite bei einem externen Dienstleister. Die personenbezogenen
              Daten, die auf dieser Webseite erfasst werden, werden auf den Servern des Hosters
              gespeichert. Hierbei kann es sich v.a. um IP-Adressen, Kontaktdaten, Meta- und
              Kommunikationsdaten, Vertragsdaten, Kontaktdaten, Namen, Webseitenzugriffe und
              sonstige Daten, die über eine Webseite generiert werden, handeln.
            </p>
            <p>
              Die Nutzung des Hosters erfolgt zum Zwecke der Vertragserfüllung gegenüber unseren
              potenziellen und bestehenden Kunden (Art. 6 Abs. 1 lit. b DSGVO) und im Interesse
              einer sicheren, schnellen und effizienten Bereitstellung unseres Online-Angebots
              durch einen professionellen Anbieter (Art. 6 Abs. 1 lit. f DSGVO).
            </p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-3xl tracking-wide text-bone">
              3. KONTAKTFORMULAR UND E-MAIL-KONTAKT
            </h2>
            <p className="mb-4">
              Wenn Sie uns per Kontaktformular oder E-Mail kontaktieren, werden Ihre angegebenen
              Daten zur Bearbeitung Ihrer Anfrage und für den Fall von Anschlussfragen bei uns
              gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
            </p>
            <p className="mb-4">
              Die Verarbeitung der in das Kontaktformular eingegebenen Daten erfolgt somit
              ausschließlich auf Grundlage Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Sie
              können diese Einwilligung jederzeit widerrufen. Dazu reicht eine formlose Mitteilung
              per E-Mail an uns. Die Rechtmäßigkeit der bis zum Widerruf erfolgten
              Datenverarbeitungsvorgänge bleibt vom Widerruf unberührt.
            </p>
            <p>
              Die von Ihnen im Kontaktformular eingegebenen Daten verbleiben bei uns, bis Sie uns
              zur Löschung auffordern, Ihre Einwilligung zur Speicherung widerrufen oder der Zweck
              für die Datenspeicherung entfällt (z.B. nach abgeschlossener Bearbeitung Ihrer
              Anfrage). Zwingende gesetzliche Bestimmungen – insbesondere Aufbewahrungsfristen –
              bleiben unberührt.
            </p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-3xl tracking-wide text-bone">
              4. ANALYSE- UND WERBETOOLS
            </h2>
            <p>
              Diese Webseite nutzt keine Analyse- oder Werbetools, die personenbezogene Daten
              erheben und an Dritte weitergeben.
            </p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-3xl tracking-wide text-bone">
              5. PLUGINS UND TOOLS
            </h2>
            <p>
              Diese Webseite verwendet Social-Media-Plugins von Drittanbietern. Diese Plugins sind
              mit einem entsprechenden Logo gekennzeichnet. Wenn Sie eine Webseite aufrufen, die
              ein solches Plugin enthält, stellt Ihr Browser eine direkte Verbindung zu den Servern
              des jeweiligen Anbieters her. Der Inhalt des Plugins wird vom Anbieter direkt an
              Ihren Browser übermittelt und von diesem in die Webseite integriert. Wir haben daher
              keinen Einfluss auf den Umfang der Daten, die der Anbieter mit Hilfe dieses Plugins
              erhebt.
            </p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-3xl tracking-wide text-bone">
              6. IHRE RECHTE ALS BETROFFENE PERSON
            </h2>

            <h3 className="mb-2 mt-6 text-lg font-semibold text-bone">
              Auskunft, Löschung, Berichtigung
            </h3>
            <p className="mb-4">
              Sie haben im Rahmen der geltenden gesetzlichen Bestimmungen jederzeit das Recht auf
              unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten, deren
              Herkunft und Empfänger und den Zweck der Datenverarbeitung und ggf. ein Recht auf
              Berichtigung oder Löschung dieser Daten. Hierzu sowie zu weiteren Fragen zum Thema
              personenbezogene Daten können Sie sich jederzeit an uns wenden.
            </p>

            <h3 className="mb-2 mt-6 text-lg font-semibold text-bone">
              Recht auf Einschränkung der Verarbeitung
            </h3>
            <p className="mb-4">
              Sie haben das Recht, die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten
              zu verlangen. Hierzu können Sie sich jederzeit an uns wenden. Das Recht auf
              Einschränkung der Verarbeitung besteht in folgenden Fällen:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                Wenn Sie die Richtigkeit Ihrer bei uns gespeicherten personenbezogenen Daten
                bestreiten, benötigen wir in der Regel Zeit, um dies zu überprüfen. Für die Dauer
                der Prüfung haben Sie das Recht, die Einschränkung der Verarbeitung Ihrer
                personenbezogenen Daten zu verlangen.
              </li>
              <li>
                Wenn die Verarbeitung Ihrer personenbezogenen Daten unrechtmäßig geschah/geschieht,
                können Sie statt der Löschung die Einschränkung der Datenverarbeitung verlangen.
              </li>
              <li>
                Wenn wir Ihre personenbezogenen Daten nicht mehr benötigen, Sie sie jedoch zur
                Ausübung, Verteidigung oder Geltendmachung von Rechtsansprüchen benötigen, haben
                Sie das Recht, statt der Löschung die Einschränkung der Verarbeitung Ihrer
                personenbezogenen Daten zu verlangen.
              </li>
              <li>
                Wenn Sie einen Widerspruch nach Art. 21 Abs. 1 DSGVO eingelegt haben, muss eine
                Abwägung zwischen Ihren und unseren Interessen vorgenommen werden. Solange noch
                nicht feststeht, wessen Interessen überwiegen, haben Sie das Recht, die
                Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 font-display text-3xl tracking-wide text-bone">
              7. AKTUALITÄT DIESER DATENSCHUTZERKLÄRUNG
            </h2>
            <p>
              Diese Datenschutzerklärung ist aktuell gültig und hat den Stand Ende Oktober 2025.
              Durch die Weiterentwicklung unserer Webseite und Angebote darüber oder aufgrund
              geänderter gesetzlicher oder behördlicher Vorgaben kann es notwendig werden, diese
              Datenschutzerklärung zu ändern.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
