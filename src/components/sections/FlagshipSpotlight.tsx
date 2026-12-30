import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useMotionPaused } from '../../hooks/useMotionPaused';
import { useI18n } from '../../i18n';
import { navigate } from '../../lib/navigation';
import { HomeReveal } from '../home/HomeReveal';
import { MagneticButton } from '../home/MagneticButton';
import { TechText } from '../home/TechText';

// No newly supplied Kesem/flagship gallery files were found under public/.
// Keep the existing verified site photos until the client provides replacement images.
const GALLERY = [
  '/images/portfolio-energy.jpg',
  '/images/projects/alon-tavor-power-plant-bop-electrical.jpg',
  '/images/projects/alon-tavor-power-plant-bop-electrical-02.jpg',
] as const;

const SLIDE_MS = 8000;

export function FlagshipSpotlight() {
  const { t } = useI18n();
  const [activeImage, setActiveImage] = useState(0);
  const specs = t.flagship.specs;
  const motionPaused = useMotionPaused();

  useEffect(() => {
    if (motionPaused) return;
    const timer = setInterval(() => {
      setActiveImage((prev) => (prev + 1) % GALLERY.length);
    }, SLIDE_MS);
    return () => clearInterval(timer);
  }, [activeImage, motionPaused]);

  return (
    <section id="flagship" className="home-section-obsidian relative overflow-hidden py-20 text-white md:py-28">
      <div className="pointer-events-none absolute -left-20 top-10 h-96 w-96 rounded-full bg-[#00A8E8]/12 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#10B981]/10 blur-3xl" />
      <div className="absolute inset-0 blueprint-grid opacity-10" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <HomeReveal>
            <div>
              <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.16em] text-[#00A8E8]">
                {t.flagship.label}
              </span>
              <p className="text-sm font-medium text-white/55">{t.flagship.eyebrow}</p>
              <h2 className="mt-3 max-w-xl text-3xl font-extrabold uppercase leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.75rem]">
                <TechText text={t.flagship.title} />
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
                <TechText text={t.flagship.subtitle} />
              </p>
              <p className="mt-4 text-sm font-medium text-cyan-100/80">
                <TechText text={t.flagship.packages} />
              </p>

              <div className="mt-9 grid gap-3 sm:grid-cols-2">
                {specs.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4 backdrop-blur-md"
                  >
                    <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-white/45">
                      {item.label}
                    </p>
                    <p
                      className={`mt-1.5 tracking-tight text-white ${
                        item.value.length > 32 ? 'text-sm font-semibold leading-snug' : 'text-lg font-bold'
                      }`}
                    >
                      <TechText text={item.value} />
                    </p>
                  </motion.div>
                ))}
              </div>

              <MagneticButton
                onClick={() => navigate('/about#projects')}
                className="group relative mt-9 overflow-hidden rounded-xl bg-white px-7 py-3.5 text-sm font-semibold tracking-tight text-[#002147]"
              >
                <span className="absolute inset-0 origin-left scale-x-0 bg-[#00A8E8] transition-transform duration-500 group-hover:scale-x-100" />
                <span className="relative z-10 transition-colors group-hover:text-white">{t.flagship.cta}</span>
              </MagneticButton>
            </div>
          </HomeReveal>

          <HomeReveal delay={0.08} direction="left">
            <div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-[#04152b] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={GALLERY[activeImage]}
                    src={GALLERY[activeImage]}
                    alt={t.flagship.title}
                    className="absolute inset-0 h-full w-full object-cover"
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1.12 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      opacity: { duration: 0.55 },
                      scale: { duration: SLIDE_MS / 1000, ease: 'linear' },
                    }}
                  />
                </AnimatePresence>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050D1A]/55 via-transparent to-transparent" />
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                {GALLERY.map((src, index) => {
                  const active = index === activeImage;
                  return (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setActiveImage(index)}
                      className={`group relative overflow-hidden rounded-xl border transition ${
                        active
                          ? 'border-[#00A8E8]'
                          : 'border-white/10 opacity-70 hover:opacity-100'
                      }`}
                      aria-label={`${t.flagship.title} ${index + 1}`}
                    >
                      <div className="aspect-[4/3] overflow-hidden">
                        <img src={src} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                      </div>
                      <div className="absolute inset-x-0 bottom-0 h-0.5 bg-white/15">
                        {active && (
                          <motion.div
                            key={`progress-${activeImage}`}
                            className="h-full bg-[#00A8E8]"
                            initial={{ width: '0%' }}
                            animate={{ width: '100%' }}
                            transition={{ duration: SLIDE_MS / 1000, ease: 'linear' }}
                          />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </HomeReveal>
        </div>
      </div>
    </section>
  );
}
