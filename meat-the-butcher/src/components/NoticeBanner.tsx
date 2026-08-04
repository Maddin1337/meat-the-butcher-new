/**
 * Auffälliger Hinweis-Balken ganz oben:
 * Wegen hoher Nachfrage kann die Bearbeitung von Anfragen bis zu 14 Tage dauern.
 * Bewusst nicht schließbar, damit der Hinweis jeden Besucher erreicht.
 * Feste Höhe (44px / md 48px) – der Header setzt darauf auf (top-11 / md:top-12).
 */
export default function NoticeBanner() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="notice-bar fixed inset-x-0 top-0 z-[60] flex h-11 items-center justify-center overflow-hidden border-b border-bone/20 bg-ember md:h-12"
    >
      <div className="flex items-center gap-3 px-4 md:gap-4 md:px-10">
        <span className="notice-dot h-2 w-2 shrink-0 rounded-full bg-bone" aria-hidden="true" />

        {/* Mobil: kompakt, damit der Balken einzeilig bleibt */}
        <p className="text-center font-display text-[13px] leading-none tracking-[0.12em] text-bone sm:hidden">
          HOHE NACHFRAGE: BEARBEITUNG BIS ZU 14 TAGEN
        </p>

        {/* Ab sm: vollständiger Satz */}
        <p className="hidden text-center font-display text-base leading-none tracking-[0.18em] text-bone sm:block md:text-lg md:tracking-[0.22em]">
          ACHTUNG — HOHE NACHFRAGE:{' '}
          <span className="font-body text-sm font-medium tracking-normal text-bone/95 md:text-base">
            Die Bearbeitung eurer Anfrage kann bis zu{' '}
            <strong className="font-semibold text-bone">14 Tage</strong> dauern.
          </span>
        </p>

        <span
          className="notice-dot h-2 w-2 shrink-0 rounded-full bg-bone"
          aria-hidden="true"
          style={{ animationDelay: '0.75s' }}
        />
      </div>
    </div>
  );
}
