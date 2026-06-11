const ITEMS = [
  'BBQ Catering',
  'Open Kitchen Style',
  'Live Cooking',
  'Premium Fleisch',
  'Euskirchen',
  'Kamado Grill',
  'Feuerplatte',
  'Holzbackofen',
];

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="relative z-10 -rotate-1 border-y border-ember/40 bg-ember py-3 md:py-4" aria-hidden="true">
      <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="font-display text-2xl tracking-[0.15em] text-coal md:text-3xl">
              {item.toUpperCase()}
            </span>
            <span className="text-coal/60">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
