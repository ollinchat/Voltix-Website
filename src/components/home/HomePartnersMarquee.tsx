import { PARTNER_LOGOS } from '../../data/partners';
import { useI18n } from '../../i18n';
import { HomeReveal } from './HomeReveal';

const ROW = [...PARTNER_LOGOS, ...PARTNER_LOGOS];

export function HomePartnersMarquee() {
  const { t } = useI18n();

  return (
    <section
      id="partners"
      className="home-section-light relative overflow-hidden py-16 md:py-20"
      aria-label={t.homeKinetic.partnersLabel}
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent md:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent md:w-28" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <HomeReveal>
          <header className="mb-10 text-center">
            <span className="industrial-label mb-3 block text-[#002147]">
              {t.homeKinetic.partnersLabel}
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight text-[#002147] md:text-3xl">
              {t.homeKinetic.partnersTitle}
            </h2>
          </header>
        </HomeReveal>

        <div className="home-marquee group">
          <div className="home-marquee-track home-marquee-left flex-nowrap group-hover:[animation-play-state:paused]">
            {ROW.map((partner, index) => (
              <article
                key={`${partner.id}-${index}`}
                className="partners-logo-card border-[#002147]/10 bg-white/90 backdrop-blur-sm transition duration-300 grayscale hover:grayscale-0"
                aria-label={`${partner.name} logo`}
              >
                <img
                  src={partner.image}
                  alt={`${partner.name} logo`}
                  loading="lazy"
                  className="partners-logo-image"
                />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
