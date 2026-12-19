import { CREDIBILITY_PROFILES, type CredibilityPartnerId } from '../../data/credibility';
import { images } from '../../data/images';
import { useI18n } from '../../i18n';
import { AnimateOnScroll } from '../ui/AnimateOnScroll';

const PARTNER_ORDER: CredibilityPartnerId[] = ['najami', 'zatout'];

const PARTNER_LOGOS: Record<CredibilityPartnerId, { src: string; alt: string }> = {
  najami: {
    src: '/images/sami-najami-logo.png',
    alt: 'Sami Najami Engineering and Projects',
  },
  zatout: {
    src: '/images/sami-zatout-logo.png',
    alt: 'Zatout Group',
  },
};

function RankingBadges() {
  return (
    <div className="inline-flex items-center gap-3 rounded-lg border border-slate-200/60 bg-slate-50 px-3 py-2">
      <img
        src={images.credibility.duns100}
        alt="DUNS 100 — The Standard of Achievement"
        className="h-9 w-auto object-contain object-left"
      />
      <img
        src={images.credibility.bdiCode2026}
        alt="BDi CODE 2026 — Leading Companies"
        className="h-9 w-auto object-contain object-left"
      />
    </div>
  );
}

const profileButtonBase =
  'focus-ring inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-center font-mono text-[10px] font-semibold uppercase tracking-widest transition-colors md:text-xs';

export function Credibility() {
  const { t } = useI18n();

  return (
    <section id="credibility" className="section-alt relative py-12 md:py-16">
      <div className="absolute inset-0 blueprint-grid opacity-50" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <AnimateOnScroll>
          <header className="mb-12 text-center md:mb-14">
            <span className="industrial-label mb-4 block">{t.credibility.label}</span>
            <h2 className="text-3xl font-black uppercase leading-tight tracking-wide text-[#1a2d4a] md:text-4xl">
              {t.credibility.title}
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-slate-600 md:text-lg">
              {t.credibility.subtitle}
            </p>
            <div className="mt-8 flex justify-center">
              <RankingBadges />
            </div>
          </header>
        </AnimateOnScroll>

        <div className="grid items-stretch gap-8 md:grid-cols-2">
          {PARTNER_ORDER.map((partnerId, i) => {
            const partner = t.credibility.partners[partnerId];
            const profiles = CREDIBILITY_PROFILES[partnerId];
            const logo = PARTNER_LOGOS[partnerId];

            return (
              <AnimateOnScroll key={partnerId} delay={i * 0.1} className="h-full">
                <article className="flex h-full flex-col border border-slate-100 border-s-4 border-s-[#1a2d4a] bg-white p-8 shadow-md md:p-10">
                  <div className="mb-6 border-b border-slate-100 pb-6">
                    <div className="mb-6 flex min-h-16 items-center rounded-lg border border-slate-100 bg-slate-50 px-4 py-3 text-left">
                      <img
                        src={logo.src}
                        alt={logo.alt}
                        className="h-16 w-auto max-w-full object-contain object-left"
                      />
                    </div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-voltix-600 rtl:font-sans rtl:text-xs rtl:tracking-normal">
                      {String(i + 1).padStart(2, '0')} — {t.credibility.principalPartner}
                    </p>
                    <h3 className="mt-3 text-2xl font-black uppercase tracking-wide text-[#1a2d4a] md:text-3xl">
                      {partner.name}
                    </h3>
                    <p className="mt-3 font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                      {partner.focus}
                    </p>
                  </div>

                  <p className="min-h-[5.5rem] text-sm leading-relaxed text-slate-600 md:min-h-[6rem] md:text-base">
                    {partner.description}
                  </p>

                  <ul className="mt-8 flex-1 space-y-3 border-t border-slate-100 pt-8">
                    {partner.capabilities.map((capability) => (
                      <li
                        key={capability}
                        className="flex gap-3 text-sm leading-relaxed text-slate-600 md:text-base"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-voltix-600" aria-hidden />
                        <span>{capability}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 grid grid-cols-2 gap-4 border-t border-slate-100 pt-8">
                    <a
                      href={profiles.duns}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${profileButtonBase} bg-[#1a2d4a] text-white hover:bg-[#152238]`}
                    >
                      {t.credibility.dunsProfile}
                      <span aria-hidden className="[dir=rtl]:rotate-180">
                        &rarr;
                      </span>
                    </a>
                    <a
                      href={profiles.bdi}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${profileButtonBase} border border-slate-200 bg-white text-[#1a2d4a] hover:border-[#1a2d4a] hover:bg-slate-50`}
                    >
                      {t.credibility.bdiProfile}
                      <span aria-hidden className="[dir=rtl]:rotate-180">
                        &rarr;
                      </span>
                    </a>
                  </div>
                </article>
              </AnimateOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
