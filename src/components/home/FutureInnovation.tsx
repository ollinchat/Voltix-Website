import { motion } from 'framer-motion';
import { useI18n } from '../../i18n';
import { HomeReveal } from './HomeReveal';

export function FutureInnovation() {
  const { t } = useI18n();
  const section = t.homeKinetic.future;
  const cards = section.cards;

  return (
    <section
      id="future"
      className="home-section-light relative overflow-hidden border-t border-slate-200/70 py-16 md:py-20"
      aria-label={section.label}
    >
      <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#00A8E8]/7 blur-3xl" />
      <div className="absolute inset-0 blueprint-grid opacity-20" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <HomeReveal>
          <header className="mb-10 max-w-3xl md:mb-12">
            <span className="industrial-label mb-3 block text-[#002147]">
              {section.label}
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight text-[#002147] md:text-3xl lg:text-4xl">
              {section.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
              {section.subtitle}
            </p>
          </header>
        </HomeReveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {cards.map((card, index) => (
            <HomeReveal key={card.title} delay={index * 0.06}>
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
