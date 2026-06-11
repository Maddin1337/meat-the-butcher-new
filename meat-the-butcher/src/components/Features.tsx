import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const FEATURES = [
  {
    nr: '01',
    title: 'Born to',
    accent: 'BBQ',
    image: '/lasse-mo.webp',
    text: 'Meat the Butcher steht für authentische Grillkunst, Leidenschaft und kulinarische Perfektion. Als Ihr Catering Service in Euskirchen bieten wir euch ultimative Grill- und BBQ-Erlebnisse im Open Kitchen Style, bei denen Genuss, Handwerk und Entertainment zu einem unvergesslichen Erlebnis verschmelzen. Direkt vor euren Augen grillen unsere Profis auf Feuerplatten, im Holzbackofen oder auf Kamado-Grills – die Hitze, der Duft und das Knistern der Flammen werden zum Teil des Events. Unser BBQ Catering in Euskirchen und der Region Euskirchen steht für Premium-Qualität und unvergessliche Momente.',
  },
  {
    nr: '02',
    title: 'Taste the',
    accent: 'Fire',
    image: '/burger.webp',
    text: 'Ganz gleich ob Fingerfood, exklusive Tapas, frisches Seafood, saftige Steaks oder aromatisches Grillgemüse – wir gestalten gemeinsam mit euch ein maßgeschneidertes BBQ-Event, das perfekt zu eurer Veranstaltung passt. Unser Catering Service in Euskirchen plant jedes Detail individuell: von der Menüauswahl über kreative Showelemente bis hin zur Präsentation. Dabei stehen Qualität, Regionalität und das besondere Geschmackserlebnis immer im Mittelpunkt. Grill Catering Euskirchen – für Events in Euskirchen, Kreis Euskirchen und der gesamten Region.',
  },
  {
    nr: '03',
    title: 'BBQ',
    accent: 'Experience',
    image: '/grill-beach.webp',
    text: 'Unser Repertoire ist randvoll mit erstklassigen Fleischsorten, talentierten Grillmeistern und den neuesten Trends aus der BBQ-Welt. Doch wir können mehr als nur Fleisch: Auch vegetarische und vegane Grillkreationen gehören zu unserem kulinarischen Repertoire und begeistern mit Raffinesse und Geschmack. Als führender BBQ Catering Service in Euskirchen bringen wir Feuer, Emotion und Geschmack auf den Punkt und verwandeln euer Event in ein BBQ-Erlebnis, das in Erinnerung bleibt. Event Catering Euskirchen – für unvergessliche Momente in Euskirchen und Umgebung.',
  },
];

export default function Features() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.feature-block').forEach((block) => {
        const img = block.querySelector('.feature-img');
        const imgInner = block.querySelector('.feature-img img');
        const content = block.querySelectorAll('.feature-reveal');

        gsap.fromTo(
          img,
          { clipPath: 'inset(12% 12% 12% 12%)', opacity: 0.4 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: { trigger: block, start: 'top 70%' },
          }
        );
        gsap.fromTo(
          imgInner,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: 'none',
            scrollTrigger: { trigger: block, start: 'top bottom', end: 'bottom top', scrub: true },
          }
        );
        gsap.fromTo(
          content,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: block, start: 'top 65%' },
          }
        );
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="features" className="relative bg-coal-light py-24 md:py-36">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="mb-20 md:mb-32">
          <p className="mb-4 font-body text-xs font-medium uppercase tracking-[0.45em] text-ember-light">
            Das Erlebnis
          </p>
          <h2 className="font-display text-6xl leading-none tracking-wide text-bone md:text-8xl">
            UNSERE <span className="font-serif italic text-ember-light">BBQ</span>-WELT
          </h2>
          <p className="mt-6 max-w-2xl font-body text-base leading-relaxed text-bone-dim md:text-lg">
            Erlebnis, Konzept und Genuss in perfekter Harmonie — Ihr Catering Service in
            Euskirchen, Region Euskirchen und Umgebung.
          </p>
        </div>

        <div className="space-y-28 md:space-y-44">
          {FEATURES.map((f, i) => (
            <article
              key={f.nr}
              className={`feature-block flex flex-col gap-10 lg:items-center lg:gap-20 ${
                i % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'
              }`}
            >
              <div className="feature-img relative w-full overflow-hidden lg:w-[55%]">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={f.image}
                    alt={`${f.title} ${f.accent} – BBQ Catering Euskirchen`}
                    className="h-full w-full scale-110 object-cover"
                    loading="lazy"
                  />
                </div>
                <span
                  className="text-outline-ember absolute -bottom-6 right-4 select-none font-display text-[7rem] leading-none md:text-[10rem]"
                  aria-hidden="true"
                >
                  {f.nr}
                </span>
              </div>

              <div className="w-full lg:w-[45%]">
                <p className="feature-reveal mb-3 font-display text-xl tracking-[0.3em] text-ember">
                  {f.nr}
                </p>
                <h3 className="feature-reveal font-display text-5xl leading-[0.95] tracking-wide text-bone md:text-7xl">
                  {f.title.toUpperCase()}{' '}
                  <span className="font-serif italic normal-case text-ember-light">{f.accent}</span>
                </h3>
                <p className="feature-reveal mt-7 font-body text-base leading-relaxed text-bone-dim md:text-lg">
                  {f.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
