import { useI18n } from '../../i18n';
import { navigate } from '../../lib/navigation';
import { synergyVideo, synergyVideoPoster } from '../../data/videos';
import { AnimateOnScroll } from '../ui/AnimateOnScroll';
import { GlassPanel } from '../ui/GlassPanel';

export function Synergy() {
  const { t } = useI18n();

  return (
    <section id="synergy" className="relative overflow-hidden bg-white py-16 md:py-20">
      <div className="absolute inset-0 blueprint-grid opacity-50" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <AnimateOnScroll>
          <header className="mb-12 text-center md:mb-16">
            <span className="industrial-label mb-4 block">{t.synergy.label}</span>
            <h2 className="text-3xl font-black uppercase leading-tight tracking-wide text-[#1a2d4a] md:text-4xl">
              {t.synergy.title}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">
              {t.synergy.subtitle}
            </p>
            <button
              type="button"
              onClick={() => navigate('/about')}
              className="mt-6 px-5 py-2.5 bg-[#1E293B] text-white text-sm font-semibold rounded hover:bg-[#0f172a] transition duration-200"
            >
              Learn More About Our Legacy
            </button>
          </header>
        </AnimateOnScroll>

        <AnimateOnScroll delay={0.08}>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative lg:order-1">
              <div className="aspect-video overflow-hidden rounded-2xl border border-slate-100 bg-slate-900 shadow-xl">
                <video
                  className="h-full w-full object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                  poster={synergyVideoPoster}
                  preload="metadata"
                >
                  <source src={synergyVideo} type="video/mp4" />
                </video>
              </div>
              <div
                className="pointer-events-none absolute -bottom-4 -end-4 hidden h-24 w-24 border border-slate-200 bg-white/80 lg:block"
                aria-hidden
              />
            </div>

            <div className="relative border border-slate-100 border-s-4 border-s-[#1a2d4a] bg-white p-8 shadow-md md:p-10 lg:order-2">
              <h3 className="text-2xl font-black uppercase leading-tight tracking-wide text-[#1a2d4a] md:text-3xl">
                {t.synergy.alliance.heading}
              </h3>
              <div className="my-6 h-px w-16 bg-[#1a2d4a]" />
              <p className="text-sm leading-relaxed text-slate-600 md:text-base md:leading-[1.85]">
                {t.synergy.alliance.body}
              </p>
            </div>
          </div>
        </AnimateOnScroll>

        <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3 md:gap-5">
          {t.about.pillars.map((pillar, i) => (
            <AnimateOnScroll key={pillar.title} delay={i * 0.06}>
              <GlassPanel strong className="group h-full bg-white p-6 shadow-md md:p-7">
                <div className="mb-4 flex items-center gap-3">
                  <span className="font-mono text-xs text-voltix-600">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="h-px flex-1 bg-voltix-200 transition-colors group-hover:bg-voltix-600" />
                </div>
                <h3 className="mb-2 text-base font-black uppercase tracking-wide text-voltix-900 md:text-lg">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-voltix-500">
                  {pillar.description}
                </p>
              </GlassPanel>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
