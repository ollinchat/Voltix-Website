import { useEffect } from 'react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { ScrollProgress } from '../components/home/ScrollProgress';
import { ScrollZoomReveal } from '../components/home/ScrollZoomReveal';
import { HomePartnersMarquee } from '../components/home/HomePartnersMarquee';
import { HeroSlider } from '../components/sections/HeroSlider';
import { About } from '../components/sections/About';
import { LifecycleDomains } from '../components/sections/LifecycleDomains';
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
        <ScrollZoomReveal />
        <LifecycleDomains />
        <FlagshipSpotlight />
        <HomePartnersMarquee />
        <AcademyPreview />
        <Team />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
