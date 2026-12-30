import { motion } from 'framer-motion';
import { useI18n } from '../../i18n';
import { navigate } from '../../lib/navigation';
import { HomeReveal } from '../home/HomeReveal';
import { MagneticButton } from '../home/MagneticButton';
import { CountUp } from '../ui/CountUp';

export function About() {
  const { t, isRtl } = useI18n();
  // Each group must be wider than the widest viewport so the -50% loop never exposes empty space.
  const tickerGroup = [...t.about.specializations, ...t.about.specializations, ...t.about.specializations];
  const stats = t.about.stats;

  return (
    <section id="about" className="relative overflow-hidden bg-[#F4F7FB] py-20 md:py-28">
      <div className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-[#00A8E8]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-10 h-80 w-80 rounded-full bg-[#002147]/10 blur-3xl" />
      <div className="absolute inset-0 blueprint-grid opacity-25" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <HomeReveal>
          <div className="mb-14 max-w-3xl">
            <span className="industrial-label mb-4 block text-[#002147]">{t.about.label}</span>
            <h2 className="whitespace-pre-line text-3xl font-extrabold tracking-tight text-[#002147] md:text-5xl">
              {t.about.title}
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">
              {t.about.description}
            </p>
            <MagneticButton
              onClick={() => navigate('/about')}
              className="group relative mt-8 overflow-hidden rounded-xl bg-[#002147] px-7 py-3.5 text-sm font-semibold tracking-tight text-white"
            >
              <span className="absolute inset-0 origin-left scale-x-0 bg-[#00A8E8] transition-transform duration-500 group-hover:scale-x-100" />
              <span className="relative z-10">{t.about.fullStoryCta}</span>
            </MagneticButton>
          </div>
        </HomeReveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-5">
          {stats.map((stat, i) => {
            const featured = i === 0;
            return (
              <HomeReveal key={stat.label} delay={i * 0.05}>
                <motion.article
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 340, damping: 24 }}
                  className={`home-arch-card flex h-full min-h-[180px] flex-col justify-between p-6 md:p-7 ${
                    featured
                      ? 'home-arch-card--featured text-white'
                      : 'bg-white/90 text-[#002147]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`h-1 w-9 rounded-full ${featured ? 'bg-[#00A8E8]' : 'bg-[#00A8E8]'}`}
                      aria-hidden
                    />
                    <span
                      className={`text-[11px] font-medium ${featured ? 'text-white/45' : 'text-slate-400'}`}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div>
                    <div
                      className={`text-3xl font-extrabold tracking-tight md:text-[2.15rem] ${
                        featured ? 'text-white' : 'text-[#002147]'
                      }`}
                    >
                      {typeof stat.target === 'number' ? (
                        <CountUp target={stat.target} prefix={stat.prefix} suffix={stat.suffix} />
                      ) : /\d/.test(stat.value) ? (
                        <span dir="ltr" className="inline-block">
                          {stat.value}
                        </span>
                      ) : (
                        stat.value
                      )}
                    </div>
                    <p
                      className={`mt-2 text-xs font-medium uppercase leading-snug tracking-[0.08em] ${
                        featured ? 'text-white/60' : 'text-slate-500'
                      }`}
                    >
                      {stat.label.split(/(\([\d\s,.\-–]+\))/).map((part, index) =>
                        index % 2 === 1 ? (
                          <span key={index} dir="ltr" className="inline-block">
                            {part}
                          </span>
                        ) : (
                          part
                        ),
                      )}
                    </p>
                    {featured && (
                      <p className="mt-4 border-t border-white/15 pt-3 text-sm font-semibold tracking-tight text-[#7DD3FC]">
                        {t.homeKinetic.featuredMetric}
                      </p>
                    )}
                  </div>
                </motion.article>
              </HomeReveal>
            );
          })}
        </div>

        <HomeReveal delay={0.12}>
          <div className="relative mt-12 w-full overflow-hidden py-3">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#F4F7FB] to-transparent md:w-20" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#F4F7FB] to-transparent md:w-20" />
            <div dir="ltr" className={`animate-marquee whitespace-nowrap ${isRtl ? 'animate-marquee-reverse' : ''}`}>
              {[0, 1].map((group) => (
                <ul key={group} aria-hidden={group === 1} className="flex shrink-0 items-center">
                  {tickerGroup.map((item, index) => (
                    <li key={`${item}-${index}`} className="flex shrink-0 items-center">
                      <span
                        dir={isRtl ? 'rtl' : 'ltr'}
                        className="text-xs font-semibold uppercase tracking-[0.1em] text-slate-600 md:text-sm"
                      >
                        {item}
                      </span>
                      <span aria-hidden className="mx-4 font-black text-[#00A8E8] md:mx-6">
                        //
                      </span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </HomeReveal>
      </div>
    </section>
  );
}
