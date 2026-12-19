import { navigate } from '../../lib/navigation';
import { useI18n } from '../../i18n';
import { HomeReveal } from '../home/HomeReveal';
import { MagneticButton } from '../home/MagneticButton';
import { SectionEyebrow } from '../home/SectionEyebrow';
import { TechText } from '../home/TechText';

const PILLAR_STANDARDS: string[][] = [
  ['ISO 3834-2', 'EN 1090'],
  ['ISO 45001'],
  ['ISO 9001', 'ISO 14001'],
];

export function AcademyPreview() {
  const { t } = useI18n();
  const preview = t.academy.preview;

  return (
    <section id="academy" className="relative bg-[#F7F8FA]">
      <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <HomeReveal>
          <header className="mb-12 max-w-3xl md:mb-16">
            <SectionEyebrow label={preview.label} />
            <h2 className="text-[1.75rem] font-extrabold leading-tight text-[#0B1B33] md:text-4xl lg:text-[2.6rem]">
              <TechText text={preview.title} />
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600 md:text-lg">
              <TechText text={preview.subtitle} />
            </p>
          </header>
        </HomeReveal>

        <HomeReveal delay={0.05}>
          <div className="grid grid-cols-1 gap-px border border-[#D8DFE6] bg-[#D8DFE6] md:grid-cols-3">
            {preview.pillars.map((pillar, index) => (
              <article key={pillar.title} className="group relative flex flex-col bg-white p-7 md:p-9">
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-[2px] bg-[#0B1B33] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <span className="font-mono text-[12px] font-medium tabular-nums text-slate-400">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-8 text-lg font-bold leading-snug text-[#0B1B33] md:text-xl">
                  <TechText text={pillar.title} />
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 md:text-[15px]">
                  <TechText text={pillar.description} />
                </p>
                <p className="mt-8 border-t border-[#D8DFE6] pt-4 font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[#0B1B33]">
                  {(PILLAR_STANDARDS[index] ?? []).map((code, codeIndex) => (
                    <span key={code}>
                      {codeIndex > 0 && <span className="mx-2 text-slate-300">/</span>}
                      <span dir="ltr" className="inline-block whitespace-nowrap">
                        {code}
                      </span>
                    </span>
                  ))}
                </p>
              </article>
            ))}
          </div>
        </HomeReveal>
      </div>

      <div className="relative border-t border-[#1F2937] bg-[#111820] text-white">
        <span aria-hidden className="vx-steel-rule absolute inset-x-0 top-0 h-px" />
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-10 px-6 py-16 md:flex-row md:items-end md:px-12 md:py-20">
          <HomeReveal className="max-w-3xl">
            <h3 className="text-[1.75rem] font-extrabold leading-tight text-white md:text-4xl">
              <TechText text={preview.supportTitle} />
            </h3>
            <p className="mt-5 text-base leading-relaxed text-slate-400 md:text-lg">
              <TechText text={preview.supportBody} />
            </p>
          </HomeReveal>
          <MagneticButton
            onClick={() => navigate('/academy')}
            className="shrink-0 border border-white bg-white px-8 py-4 text-sm font-semibold text-[#0B1B33] transition-colors hover:bg-transparent hover:text-white"
          >
            {preview.cta}
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
