import { motion } from 'framer-motion';
import { useI18n } from '../../i18n';
import { HomeReveal } from './HomeReveal';

export function ExecutionNetwork() {
  const { t } = useI18n();
  const cards = t.homeKinetic.network.cards;

  return (
    <section
      id="network"
      className="home-section-light relative overflow-hidden py-16 md:py-20"
      aria-label={t.homeKinetic.network.label}
    >
      <div className="pointer-events-none absolute -left-16 top-10 h-64 w-64 rounded-full bg-[#00A8E8]/8 blur-3xl" />
      <div className="absolute inset-0 blueprint-grid opacity-25" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <HomeReveal>
          <header className="mb-10 max-w-3xl md:mb-12">
            <span className="industrial-label mb-3 block text-[#002147]">
              {t.homeKinetic.network.label}
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight text-[#002147] md:text-3xl lg:text-4xl">
              {t.homeKinetic.network.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
              {t.homeKinetic.network.subtitle}
            </p>
          </header>
        </HomeReveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {cards.map((card, index) => (
            <HomeReveal key={card.title} delay={index * 0.05}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 340, damping: 24 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_18px_40px_-28px_rgba(0,33,71,0.35)] md:p-7"
              >
                <span
                  className="absolute inset-x-0 top-0 h-1 bg-[#00A8E8] transition-[height] duration-300 group-hover:h-1.5"
                  aria-hidden
                />
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#00A8E8]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 text-lg font-extrabold tracking-tight text-[#002147]">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{card.description}</p>
              </motion.article>
            </HomeReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
