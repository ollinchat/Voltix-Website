import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useMotionPaused } from '../../hooks/useMotionPaused';
import { useI18n } from '../../i18n';
import { HomeReveal } from './HomeReveal';
import { SectionEyebrow } from './SectionEyebrow';
import { TechText } from './TechText';

const KESEM_VIDEO = '/videos/kesem.mp4';
const KESEM_LOGO = '/images/kesem-logo.webp';
const KESEM_RENDERINGS = ['/images/kesem-project.jpg', '/images/kesem-project-2.jpg'] as const;
const RENDER_MS = 8000;

function KesemVideo({ label }: { label: string }) {
  const reduceMotion = useMotionPaused();
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reduceMotion) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  }, [reduceMotion, inView]);

  useEffect(() => {
    const node = frameRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px 0px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={frameRef}
      className="relative aspect-video overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC]"
    >
      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-700 ${
          ready ? 'opacity-0' : 'opacity-100'
        }`}
        aria-hidden
      >
        <div className="border border-[#E2E8F0] bg-white px-5 py-3">
          <img src={KESEM_LOGO} alt="" className="h-10 w-auto md:h-12" />
        </div>
      </div>

      {inView && (
        <video
          ref={videoRef}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            ready ? 'opacity-100' : 'opacity-0'
          }`}
          src={KESEM_VIDEO}
          muted
          loop
          playsInline
          autoPlay={!reduceMotion}
          controls={Boolean(reduceMotion)}
          preload={reduceMotion ? 'metadata' : 'auto'}
          aria-label={label}
          onLoadedData={() => setReady(true)}
        />
      )}
    </div>
  );
}

function KesemRendering({
  label,
  caption,
  alts,
  pills,
}: {
  label: string;
  caption: string;
  alts: string[];
  pills: string[];
}) {
  const motionPaused = useMotionPaused();
  const [index, setIndex] = useState(0);
  const src = KESEM_RENDERINGS[index] ?? KESEM_RENDERINGS[0];

  useEffect(() => {
    if (motionPaused) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % KESEM_RENDERINGS.length);
    }, RENDER_MS);
    return () => window.clearInterval(timer);
  }, [motionPaused, index]);

  return (
    <figure className="mt-8 border border-[#E2E8F0] bg-[#F8FAFC]">
      <div className="flex flex-col gap-3 border-b border-[#E2E8F0] bg-white px-5 py-4 sm:flex-row sm:items-end sm:justify-between md:px-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0369A1]">{label}</p>
          <figcaption className="mt-1 text-sm leading-relaxed text-slate-600">{caption}</figcaption>
        </div>
        <div className="flex flex-wrap gap-2" role="tablist" aria-label={label}>
          {pills.map((pill, pillIndex) => {
            const active = pillIndex === index;
            return (
              <button
                key={pill}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setIndex(pillIndex)}
                className={`focus-ring border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[#0B1B33] bg-[#0B1B33] text-white'
                    : 'border-[#E2E8F0] bg-white text-slate-600 hover:border-[#0B1B33]'
                }`}
              >
                {pill}
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative aspect-[16/9] overflow-hidden bg-[#0B1B33]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              'radial-gradient(ellipse at 50% 42%, rgba(255,255,255,0.16) 0%, rgba(11,27,51,0.08) 46%, rgba(11,27,51,0.28) 100%)',
          }}
        />
        {!motionPaused && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -inset-8 z-10 opacity-70"
            style={{
              background:
                'radial-gradient(circle at 30% 20%, rgba(2,132,199,0.18) 0%, rgba(2,132,199,0) 42%)',
            }}
            animate={{ x: ['0%', '4%', '0%'], y: ['0%', '3%', '0%'] }}
            transition={{ duration: 14, ease: 'easeInOut', repeat: Infinity }}
          />
        )}

        <AnimatePresence mode="sync">
          <motion.img
            key={src}
            src={src}
            alt={alts[index] ?? alts[0]}
            className="absolute inset-0 h-full w-full object-cover"
            initial={motionPaused ? false : { opacity: 0, scale: 1.04 }}
            animate={
              motionPaused
                ? { opacity: 1, scale: 1, x: '0%', y: '0%' }
                : { opacity: 1, scale: 1.1, x: index === 0 ? '-1.5%' : '1.5%', y: index === 0 ? '1%' : '-1%' }
            }
            exit={motionPaused ? undefined : { opacity: 0 }}
            transition={
              motionPaused
                ? { duration: 0 }
                : {
                    opacity: { duration: 0.7 },
                    scale: { duration: RENDER_MS / 1000, ease: 'linear' },
                    x: { duration: RENDER_MS / 1000, ease: 'linear' },
                    y: { duration: RENDER_MS / 1000, ease: 'linear' },
                  }
            }
          />
        </AnimatePresence>
      </div>
    </figure>
  );
}

export function KesemShowcase() {
  const { t } = useI18n();
  const section = t.kesem;

  return (
    <section
      id="kesem"
      className="relative border-t border-[#E2E8F0] bg-white py-20 text-[#0B1B33] md:py-28"
      aria-label={section.title}
    >
      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <HomeReveal>
          <header className="mb-12 flex flex-col gap-8 md:mb-16 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <SectionEyebrow label={section.label} />
              <h2 className="text-[1.75rem] font-extrabold leading-tight text-[#0B1B33] md:text-4xl lg:text-[2.6rem]">
                <TechText text={section.title} />
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600 md:text-lg">
                <TechText text={section.subtitle} />
              </p>
            </div>
            <div className="shrink-0 self-start border border-[#E2E8F0] bg-white px-5 py-3 md:self-end">
              <img src={KESEM_LOGO} alt={section.logoAlt} className="h-10 w-auto md:h-12" />
            </div>
          </header>
        </HomeReveal>

        <HomeReveal delay={0.05}>
          <div className="grid gap-px border border-[#E2E8F0] bg-[#E2E8F0] lg:grid-cols-[1.35fr_1fr]">
            <div className="bg-white p-4 md:p-6">
              <KesemVideo label={section.videoLabel} />
            </div>
            <dl className="grid grid-cols-1 gap-px bg-[#E2E8F0] sm:grid-cols-2 lg:grid-cols-1">
              {section.facts.map((fact) => (
                <div key={fact.label} className="bg-[#F8FAFC] px-6 py-5">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 text-lg font-bold leading-snug text-[#0B1B33]">
                    <TechText text={fact.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </HomeReveal>

        <HomeReveal delay={0.06}>
          <KesemRendering
            label={section.renderingLabel}
            caption={section.renderingCaption}
            alts={section.renderingAlts}
            pills={section.renderingPills}
          />
        </HomeReveal>

        <HomeReveal delay={0.08}>
          <div className="mt-14">
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">
              {section.systemsTitle}
            </h3>
            <ul className="mt-5 grid grid-cols-1 gap-px border border-[#E2E8F0] bg-[#E2E8F0] sm:grid-cols-2 lg:grid-cols-3">
              {section.systems.map((system, index) => (
                <li key={system} className="flex items-baseline gap-4 bg-white px-6 py-4">
                  <span className="font-mono text-[12px] tabular-nums text-[#0284C7]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[15px] leading-snug text-slate-700">
                    <TechText text={system} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </HomeReveal>

        <HomeReveal delay={0.1}>
          <div className="mt-14">
            <h3 className="text-xl font-bold text-[#0B1B33] md:text-2xl">{section.progressTitle}</h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 md:text-[15px]">
              {section.progressSubtitle}
            </p>
            <div className="relative mt-8">
              <span aria-hidden className="vx-steel-rule absolute inset-x-0 top-0 z-10 h-px" />
              <ol className="grid grid-cols-1 gap-px border border-[#E2E8F0] bg-[#E2E8F0] sm:grid-cols-2 lg:grid-cols-4">
                {section.tracks.map((track, index) => (
                  <li key={track.title} className="flex flex-col bg-[#F8FAFC] p-6 md:p-7">
                    <span className="font-mono text-[12px] tabular-nums text-slate-400">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h4 className="mt-5 text-lg font-bold leading-snug text-[#0B1B33]">
                      <TechText text={track.title} />
                    </h4>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                      <TechText text={track.description} />
                    </p>
                    <div className="mt-6">
                      <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0369A1]">
                        <span className="inline-flex h-1.5 w-1.5 bg-[#0284C7]" aria-hidden />
                        {section.statusLabel}
                      </div>
                      <div className="relative mt-3 h-px overflow-hidden bg-[#E2E8F0]" aria-hidden>
                        <motion.span
                          className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#0284C7] to-[#0F172A]"
                          initial={{ left: '-33%' }}
                          animate={{ left: '100%' }}
                          transition={{
                            duration: 3.2,
                            ease: 'linear',
                            repeat: Infinity,
                            delay: index * 0.35,
                          }}
                        />
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </HomeReveal>
      </div>
    </section>
  );
}
