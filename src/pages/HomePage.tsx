import { useEffect } from 'react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { ScrollProgress } from '../components/home/ScrollProgress';
import { ExecutionNetwork } from '../components/home/ExecutionNetwork';
import { FutureInnovation } from '../components/home/FutureInnovation';
import { KesemShowcase } from '../components/home/KesemShowcase';
import { HeroSlider } from '../components/sections/HeroSlider';
import { About } from '../components/sections/About';
import { FlagshipSpotlight } from '../components/sections/FlagshipSpotlight';
import { AcademyPreview } from '../components/sections/AcademyPreview';
import { Team } from '../components/sections/Team';
import { CTA } from '../components/sections/CTA';

export function HomePage() {
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (!hash) return;
    const timer = setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
    }, 150);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="home-kinetic">
      <ScrollProgress />
      <Header />
      <main>
        <HeroSlider />
        <About />
        <FlagshipSpotlight />
        <KesemShowcase />
        <ExecutionNetwork />
        <FutureInnovation />
        <AcademyPreview />
        <Team />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
