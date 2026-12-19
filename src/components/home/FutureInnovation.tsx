import { type ReactNode } from 'react';
import { useI18n } from '../../i18n';
import { HomeReveal } from './HomeReveal';
import { SectionEyebrow } from './SectionEyebrow';
import { TechText } from './TechText';

const ICONS: ReactNode[] = [
  <path key="power" d="M3 12h4l3-8 4 16 3-8h4" />,
  <>
    <path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3z" />
    <path d="M4 7.5 12 12l8-4.5M12 12v9" />
  </>,
  <>
    <path d="M12 3 3 8l9 5 9-5-9-5z" />
    <path d="M3 12.5l9 5 9-5M3 17l9 5 9-5" />
  </>,
];

export function FutureInnovation() {
  const { t } = useI18n();
  const section = t.homeKinetic.future;

  return (
    <section
      id="future"
      className="relative border-t border-[#E2E8F0] bg-white py-20 text-[#0B1B33] md:py-28"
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
          <div className="relative">
            <span aria-hidden className="vx-steel-rule absolute inset-x-0 top-0 z-10 h-px" />
            <div className="grid grid-cols-1 gap-px border border-[#E2E8F0] bg-[#E2E8F0] md:grid-cols-3">
              {section.cards.map((card, index) => (
                <article key={card.title} className="flex flex-col bg-[#F8FAFC] p-7 md:p-9">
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
                    className="mt-8 h-6 w-6 text-[#0F766E]"
                    aria-hidden
                  >
                    {ICONS[index]}
                  </svg>
                  <h3 className="mt-5 text-lg font-bold leading-snug text-[#0B1B33] md:text-xl">
                    <TechText text={card.title} />
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 md:text-[15px]">
                    <TechText text={card.description} />
                  </p>
                </article>
              ))}
            </div>
          </div>
        </HomeReveal>
      </div>
    </section>
  );
}
