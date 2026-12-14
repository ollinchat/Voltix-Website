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
          <header className="mb-10 max-w-3xl md:mb-12">
            <span className="industrial-label mb-4 block text-[#002147]">
              {t.academy.preview.label}
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#002147] md:text-4xl">
              {t.academy.preview.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600 md:text-lg">
              {t.academy.preview.subtitle}
            </p>
          </header>
        </HomeReveal>

        <HomeReveal delay={0.06}>
          <div className="grid gap-5 md:grid-cols-3">
            {t.academy.preview.pillars.map((pillar, index) => (
              <article
                key={pillar.title}
                className="home-arch-card flex h-full flex-col bg-white p-7 md:p-8"
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#00A8E8]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 text-lg font-extrabold tracking-tight text-[#002147] md:text-xl">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 md:text-[15px]">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </HomeReveal>

        <HomeReveal delay={0.1}>
          <div className="home-arch-card mt-8 flex flex-col items-start justify-between gap-6 bg-white p-8 md:mt-10 md:flex-row md:items-center md:p-10">
            <div className="max-w-2xl">
              <h3 className="text-xl font-extrabold tracking-tight text-[#002147] md:text-2xl">
                {t.academy.preview.supportTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 md:text-base">
                {t.academy.preview.supportBody}
              </p>
            </div>
            <MagneticButton
              onClick={() => navigate('/academy')}
              className="group relative shrink-0 overflow-hidden rounded-xl bg-[#002147] px-6 py-3.5 text-sm font-semibold tracking-tight text-white"
            >
              <span className="absolute inset-0 origin-left scale-x-0 bg-[#00A8E8] transition-transform duration-500 group-hover:scale-x-100" />
              <span className="relative z-10">{t.academy.preview.cta}</span>
            </MagneticButton>
          </div>
        </HomeReveal>
      </div>
    </section>
  );
}
