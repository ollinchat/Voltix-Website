import { motion } from 'framer-motion';
import { useI18n } from '../../i18n';
import { HomeReveal } from '../home/HomeReveal';
import { SectionHeading } from '../ui/SectionHeading';

export function Team() {
  const { t } = useI18n();

  return (
    <section id="team" className="relative overflow-hidden bg-white py-16 md:py-20">
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[#00A8E8]/8 blur-3xl" />
      <div className="absolute inset-0 blueprint-grid opacity-25" />
      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <HomeReveal>
          <SectionHeading label={t.team.label} title={t.team.title} subtitle={t.team.subtitle} />
        </HomeReveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.team.members.map((member, i) => (
            <HomeReveal key={member.id} delay={i * 0.05}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 340, damping: 24 }}
                className={`home-arch-card group h-full overflow-hidden bg-white p-0 ${
                  i < 3 ? 'ring-1 ring-[#00A8E8]/25' : ''
                }`}
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-slate-100">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1a2d4a]/90 via-[#1a2d4a]/40 to-transparent px-4 pb-4 pt-16">
                    <span className="text-[10px] font-medium text-white/70">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                </div>

                <div className="p-5 md:p-6">
                  <h3 className="mb-2 text-base font-bold leading-tight tracking-tight text-[#002147] md:text-lg">
                    {member.name}
                  </h3>
                  <p className="text-[11px] font-medium uppercase leading-relaxed tracking-[0.1em] text-slate-500">
                    {member.role}
                  </p>
                  <motion.div
                    className="mt-4 h-px w-8 bg-slate-200 transition-all duration-500 group-hover:w-full group-hover:bg-[#00A8E8]"
                  />
                </div>
              </motion.article>
            </HomeReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
