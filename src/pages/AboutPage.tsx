import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Footer } from '../components/layout/Footer';
import { Header } from '../components/layout/Header';
import { Credibility } from '../components/sections/Credibility';
import { Portfolio } from '../components/sections/Portfolio';
import { Projects } from '../components/sections/Projects';
import { Synergy } from '../components/sections/Synergy';
import { TrustedPartnersMarquee } from '../components/sections/TrustedPartnersMarquee';
import { heroPosters, heroVideos } from '../data/videos';
import { useMotionPaused } from '../hooks/useMotionPaused';
import { useI18n } from '../i18n';
import type { Locale } from '../i18n/types';
import { navigate, subscribeToPath } from '../lib/navigation';
import { TechText } from '../components/home/TechText';
import { HeroVideoBackground } from '../components/ui/HeroVideoBackground';

const QUOTE_MARKS: Record<Locale, [string, string]> = {
  en: ['\u201C', '\u201D'],
  he: ['"', '"'],
  ar: ['"', '"'],
  ru: ['\u00AB', '\u00BB'],
};

function scrollToAboutHash() {
  const hash = window.location.hash.replace('#', '');
  if (!hash) return false;
  const el = document.getElementById(hash);
  if (!el) return false;
  el.scrollIntoView({ behavior: 'smooth' });
  return true;
}

export function AboutPage() {
  const { t, locale, isRtl } = useI18n();
  const copy = t.aboutPage;
  const testimonials = copy.testimonials.items;
  const [openQuote, closeQuote] = QUOTE_MARKS[locale];
  const [slide, setSlide] = useState(0);
  const motionPaused = useMotionPaused();

  useEffect(() => {
    window.document.title = copy.documentTitle;
  }, [copy.documentTitle]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!scrollToAboutHash()) {
        window.scrollTo(0, 0);
      }
    }, 150);

    const unsubscribe = subscribeToPath(() => {
      window.setTimeout(scrollToAboutHash, 150);
    });

    return () => {
      window.clearTimeout(timer);
      unsubscribe();
      window.document.title = 'VOLTIX — Industrial EPC Joint Venture';
    };
  }, []);

  useEffect(() => {
    if (motionPaused) return;
    const timer = window.setInterval(() => {
      setSlide((prev) => (prev + 1) % testimonials.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [testimonials.length, motionPaused]);

  const activeTestimonial = testimonials[slide % testimonials.length];

  return (
    <>
      <Header />

      <main className="bg-white">
        <section
          className="relative flex min-h-[75vh] flex-col overflow-hidden bg-slate-950 md:min-h-screen"
          dir={isRtl ? 'rtl' : 'ltr'}
          lang={locale}
        >
          <div className="absolute inset-0">
            <HeroVideoBackground
              src={heroVideos[0]}
              poster={heroPosters[0]}
              active
              loop
            />
            <div className="absolute inset-0 z-10 bg-gradient-to-r from-slate-950/85 via-slate-900/65 to-transparent rtl:bg-gradient-to-l" />
          </div>

          <div className="relative z-20 px-6 pt-28 md:px-12 md:pt-32 lg:px-20">
            <div className="mx-auto flex max-w-5xl justify-start">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/20 bg-slate-950/50 px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-widest text-white/90 backdrop-blur-sm transition-colors hover:border-white/40 hover:bg-slate-950/70 hover:text-white rtl:font-sans rtl:text-xs rtl:normal-case rtl:tracking-normal"
              >
                <span aria-hidden="true">{isRtl ? '→' : '←'}</span>
                <span>{copy.backToHome}</span>
              </button>
            </div>
          </div>

          <div className="relative z-20 my-auto section-padding pb-20 pt-12 md:pb-24 md:pt-16">
            <div className="mx-auto max-w-5xl">
              <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-white/60 rtl:font-sans rtl:text-xs rtl:tracking-normal">
                <TechText text={copy.eyebrow} />
              </p>
              <h1 className="text-4xl font-black uppercase leading-[0.95] tracking-wide text-white md:text-5xl lg:text-6xl rtl:leading-[1.1] rtl:tracking-normal">
                {copy.headline.map((line) => (
                  <span key={line} className="block">
                    <TechText text={line} />
                  </span>
                ))}
              </h1>
              <p className="mt-8 max-w-3xl text-base leading-relaxed text-white/75 md:text-lg">
                <TechText text={copy.subtitle} />
              </p>
            </div>
          </div>
        </section>

        <Synergy />
        <Credibility />
        <TrustedPartnersMarquee />
        <Projects />
        <Portfolio />

        <section className="px-6 py-20 md:px-12 md:py-28">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-10 text-center text-2xl font-black uppercase tracking-wide text-[#1a2d4a] md:text-3xl">
              {copy.testimonials.title}
            </h2>

            <div className="relative min-h-[16rem] overflow-hidden border border-slate-200 bg-white p-8 shadow-lg md:min-h-[14rem] md:p-10">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={activeTestimonial.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 flex flex-col justify-between p-8 md:p-10"
                >
                  <p className="text-base leading-relaxed text-slate-700 md:text-lg">
                    {openQuote}
                    <TechText text={activeTestimonial.quote} />
                    {closeQuote}
                  </p>
                  <footer className="mt-6 border-t border-slate-100 pt-4">
                    <p className="text-sm font-bold uppercase text-[#1a2d4a]">
                      {activeTestimonial.author}
                    </p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-slate-500">
                      {activeTestimonial.role}
                    </p>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>

            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                className="h-9 w-9 border border-slate-200 bg-white text-[#1a2d4a] hover:bg-slate-50"
                aria-label={copy.testimonials.previous}
              >
                ‹
              </button>
              {testimonials.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSlide(index)}
                  className={`h-2 transition-all ${
                    index === slide ? 'w-8 bg-[#1a2d4a]' : 'w-2 bg-slate-300'
                  }`}
                  aria-label={copy.testimonials.item.replace('{n}', String(index + 1))}
                />
              ))}
              <button
                type="button"
                onClick={() => setSlide((prev) => (prev + 1) % testimonials.length)}
                className="h-9 w-9 border border-slate-200 bg-white text-[#1a2d4a] hover:bg-slate-50"
                aria-label={copy.testimonials.next}
              >
                ›
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
