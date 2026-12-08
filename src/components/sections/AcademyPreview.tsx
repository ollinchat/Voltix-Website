import { navigate } from '../../lib/navigation';
import { useI18n } from '../../i18n';
import { HomeReveal } from '../home/HomeReveal';
import { MagneticButton } from '../home/MagneticButton';

export function AcademyPreview() {
  const { t } = useI18n();

  return (
    <section id="academy" className="relative overflow-hidden bg-[#F4F7FB] py-16 md:py-20">
      <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-[#00A8E8]/10 blur-3xl" />
      <div className="absolute inset-0 blueprint-grid opacity-30" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <HomeReveal>
          <header className="mb-10 md:mb-12">
            <span className="industrial-label mb-4 block text-[#002147]">
              {t.academy.preview.label}
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#002147] md:text-4xl">
              {t.academy.preview.title}
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-600 md:text-lg">
              {t.academy.preview.subtitle}
            </p>
          </header>
        </HomeReveal>

        <HomeReveal delay={0.08}>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="home-arch-card border-s-4 border-s-[#002147] bg-white p-8 md:p-10">
              <div className="mb-7 flex items-end justify-between gap-6 border-b border-slate-100 pb-6">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-slate-500">
                    {t.academy.preview.metricLabel}
                  </p>
                  <p className="mt-2 text-3xl font-extrabold tracking-tight text-[#002147] md:text-4xl">
                    {t.academy.preview.metricValue}
                  </p>
                </div>
                <div className="flex h-24 w-24 items-center justify-center rounded-xl border border-slate-200 bg-white p-1 md:h-28 md:w-28">
                  <img
                    src="/images/voltix-safety-logo-integrated.jpg"
                    alt={t.academy.preview.facilityAlt}
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>

              <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.1em] text-slate-500">
                {t.academy.preview.timelineLabel}
              </p>
              <ul className="space-y-3">
                {t.academy.preview.milestones.map((item, index) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 text-[11px] font-semibold text-[#002147]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm leading-relaxed text-slate-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="home-arch-card bg-white p-8 md:p-10">
              <h3 className="text-2xl font-extrabold leading-tight tracking-tight text-[#002147] md:text-3xl">
                Build Industrial Excellence at Scale
              </h3>
              <p className="mt-5 text-sm leading-relaxed text-slate-600 md:text-base md:leading-[1.85]">
                {t.academy.preview.subtitle}
              </p>
              <MagneticButton
                onClick={() => navigate('/academy')}
                className="group relative mt-8 inline-flex overflow-hidden rounded-xl bg-[#002147] px-6 py-3.5 text-sm font-semibold tracking-tight text-white"
              >
                <span className="absolute inset-0 origin-left scale-x-0 bg-[#00A8E8] transition-transform duration-500 group-hover:scale-x-100" />
                <span className="relative z-10">{t.academy.preview.cta}</span>
              </MagneticButton>
            </div>
          </div>
        </HomeReveal>
      </div>
    </section>
  );
}
