import { motion, useScroll, useTransform } from 'framer-motion';
import { useMemo, useRef, useState } from 'react';
import {
  DOMAIN_SPECS,
  DOMAIN_VISUALS,
  LIFECYCLE_SPECS,
  LIFECYCLE_VISUALS,
} from '../../data/homeKinetic';
import { useI18n } from '../../i18n';
import { HomeReveal } from '../home/HomeReveal';

function StackCard({
  index,
  total,
  title,
  body,
  image,
  deliverable,
  specs,
  badge,
}: {
  index: number;
  total: number;
  title: string;
  body: string;
  image: string;
  deliverable: string;
  specs: { metric: string; value: string; detail: string }[];
  badge: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const kenBurns = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const parallaxY = useTransform(scrollYProgress, [0, 1], ['-4%', '6%']);

  return (
    <div
      ref={ref}
      className="sticky top-0 h-[100svh] overflow-hidden"
      style={{ zIndex: index + 1 }}
    >
      <div className="relative flex h-full flex-col justify-end">
        <motion.img
          src={image}
          alt=""
          className="absolute inset-0 h-[115%] w-full object-cover"
          style={{ scale: kenBurns, y: parallaxY }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050D1A] via-[#00152E]/55 to-[#00152E]/25" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,168,232,0.18),transparent_50%)]" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-10 pt-28 md:px-12 md:pb-14">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80 backdrop-blur-md">
              {badge}
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/45">
              {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          </div>

          <h3 className="max-w-3xl text-[clamp(2rem,5vw,3.75rem)] font-extrabold tracking-tight text-white">
            {title}
          </h3>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">{body}</p>
          <p className="mt-3 max-w-2xl text-sm text-cyan-100/70">{deliverable}</p>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {specs.map((spec) => (
              <div
                key={spec.metric}
                className="home-glass-pill min-w-[140px] flex-1 basis-[140px] sm:flex-none sm:basis-auto"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/50">
                  {spec.metric}
                </p>
                <p className="mt-1 text-lg font-bold tracking-tight text-white">{spec.value}</p>
                <p className="mt-0.5 text-[11px] text-white/55">{spec.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function LifecycleDomains() {
  const { t } = useI18n();
  const [mode, setMode] = useState<'lifecycle' | 'domains'>('lifecycle');

  const cards = useMemo(() => {
    if (mode === 'lifecycle') {
      return t.lifecycle.steps.map((step) => {
        const visual = LIFECYCLE_VISUALS[step.id] ?? LIFECYCLE_VISUALS.design;
        return {
          key: step.id,
          title: step.title,
          body: step.detail,
          image: visual.image,
          deliverable: visual.deliverable,
          specs: LIFECYCLE_SPECS[step.id] ?? LIFECYCLE_SPECS.design,
          badge: t.homeKinetic.lifecycleTab,
        };
      });
    }

    return t.lifecycle.domains.map((domain, index) => {
      const visual = DOMAIN_VISUALS[index] ?? DOMAIN_VISUALS[0];
      return {
        key: `domain-${index}`,
        title: domain.title,
        body: domain.summary,
        image: visual.image,
        deliverable: visual.deliverable,
        specs: DOMAIN_SPECS[index] ?? DOMAIN_SPECS[0],
        badge: t.homeKinetic.domainsTab,
      };
    });
  }, [mode, t.homeKinetic.domainsTab, t.homeKinetic.lifecycleTab, t.lifecycle.domains, t.lifecycle.steps]);

  return (
    <section id="lifecycle" className="relative bg-[#050D1A]">
      <div className="relative z-20 border-b border-white/10 bg-[#050D1A]/90 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-6 py-14 md:px-12 md:py-20">
          <HomeReveal>
            <header className="max-w-3xl">
              <span className="industrial-label mb-4 block text-[#00A8E8]">{t.lifecycle.label}</span>
              <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-5xl">
                {t.lifecycle.title}
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/65 md:text-lg">
                {t.lifecycle.subtitle}
              </p>
            </header>
          </HomeReveal>

          <div className="mt-8 flex flex-wrap gap-2">
            {(['lifecycle', 'domains'] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setMode(item)}
                className={`relative overflow-hidden rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition ${
                  mode === item ? 'text-white' : 'border border-white/15 text-white/55 hover:text-white'
                }`}
              >
                {mode === item && (
                  <motion.span
                    layoutId="home-stack-mode"
                    className="absolute inset-0 bg-[#00A8E8]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">
                  {item === 'lifecycle' ? t.homeKinetic.lifecycleTab : t.homeKinetic.domainsTab}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="relative">
        {cards.map((card, index) => (
          <StackCard
            key={`${mode}-${card.key}`}
            index={index}
            total={cards.length}
            title={card.title}
            body={card.body}
            image={card.image}
            deliverable={card.deliverable}
            specs={card.specs}
            badge={card.badge}
          />
        ))}
      </div>
    </section>
  );
}
