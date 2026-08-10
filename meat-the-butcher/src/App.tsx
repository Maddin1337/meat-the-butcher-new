import { useEffect, lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { setLenis } from './lib/lenis';

import NoticeBanner from './components/NoticeBanner';
import Header from './components/Header';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Manifest from './components/Manifest';
import Features from './components/Features';
import Gallery from './components/Gallery';
import WhyUs from './components/WhyUs';
import Contact from './components/Contact';
import Social from './components/Social';
import Footer from './components/Footer';

const Impressum = lazy(() => import('./pages/Impressum'));
const Datenschutz = lazy(() => import('./pages/Datenschutz'));

gsap.registerPlugin(ScrollTrigger);

/* Android/iOS blenden beim Scrollen ihre Adressleiste ein und aus. Das feuert
   ein echtes resize-Event, woraufhin ScrollTrigger alle Trigger neu vermisst –
   mitten im Scrollen. Gepinnte Sektionen springen dadurch oder bleiben hängen.
   `ignoreMobileResize` unterdrückt genau diese Höhen-Resizes. */
ScrollTrigger.config({ ignoreMobileResize: true });

function HomePage() {
  return (
    <>
      <NoticeBanner />
      <Header />
      <main id="main-content">
        <Hero />
        <Marquee />
        <Manifest />
        <Features />
        <Gallery />
        <WhyUs />
        <Contact />
        <Social />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  const location = useLocation();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(lenis);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, [location.pathname]);

  useEffect(() => {
    window.scrollTo(0, 0);
    ScrollTrigger.refresh();
  }, [location.pathname]);

  return (
    <div>
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-coal">
            <span className="font-display text-2xl tracking-widest2 text-bone-dim">LADEN...</span>
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/impressum" element={<Impressum />} />
          <Route path="/datenschutz" element={<Datenschutz />} />
        </Routes>
      </Suspense>
    </div>
  );
}
