import { type ReactNode } from 'react';
import { useI18n } from '../../i18n';
import { HomeReveal } from './HomeReveal';
import { SectionEyebrow } from './SectionEyebrow';
import { TechText } from './TechText';

const ICONS: ReactNode[] = [
  <path key="oem" d="M13 2 4 14h7l-1 8 9-12h-7l1-8z" />,
  <path key="steel" d="M5 4h14M5 20h14M12 4v16" />,
  <>
    <path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z" />
    <path d="M9 12l2 2 4-4" />
  </>,
  <>
    <path d="M12 21s-7-6.1-7-11a7 7 0 1 1 14 0c0 4.9-7 11-7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </>,
];

export function ExecutionNetwork() {
  const { t } = useI18n();
  const section = t.homeKinetic.network;

  return (
    <section
      id="network"
      className="vx-net-section relative py-20 md:py-28"
      aria-label={section.label}
    >
      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <HomeReveal>
          <header className="mb-12 max-w-3xl md:mb-16">
            <SectionEyebrow label={section.label} />
            <h2 className="text-[1.75rem] font-extrabold leading-tight text-[#0B1B33] md:text-4xl lg:text-[2.6rem]">
              <TechText text={section.title} />
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600 md:text-lg">
              <TechText text={section.subtitle} />
            </p>
          </header>
        </HomeReveal>

        <HomeReveal delay={0.05}>
          <div className="grid grid-cols-1 gap-px border border-[#D8DFE6] bg-[#D8DFE6] sm:grid-cols-2 lg:grid-cols-4">
            {section.cards.map((card, index) => (
              <article key={card.title} className="group relative flex flex-col bg-white p-7 md:p-8">
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-[2px] bg-[#0B1B33] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <span className="font-mono text-[12px] font-medium tabular-nums text-slate-400">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                  className="mt-8 h-6 w-6 text-[#0B1B33]"
                  aria-hidden
                >
                  {ICONS[index]}
                </svg>
                <h3 className="mt-5 text-lg font-bold leading-snug text-[#0B1B33]">
                  <TechText text={card.title} />
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  <TechText text={card.description} />
                </p>
              </article>
            ))}
          </div>
        </HomeReveal>
      </div>
    </section>
  );
}
