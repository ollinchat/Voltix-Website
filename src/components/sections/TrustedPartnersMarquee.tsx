import { PARTNER_LOGOS, PARTNER_LOGO_CAPACITY } from '../../data/partners';
import { AnimateOnScroll } from '../ui/AnimateOnScroll';

const MARQUEE_ITEMS = [...PARTNER_LOGOS, ...PARTNER_LOGOS];

export function TrustedPartnersMarquee() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-14 md:py-16" aria-label="Trusted partners">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-slate-50 to-transparent md:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-slate-50 to-transparent md:w-24" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <AnimateOnScroll>
          <header className="mb-8 text-center md:mb-10">
            <span className="industrial-label mb-3 block">Trusted Partners</span>
            <h2 className="text-2xl font-black uppercase tracking-wide text-[#1a2d4a] md:text-3xl">
              Industrial Delivery Network
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-sm text-slate-600 md:text-base">
              Infinite marquee configured for up to {PARTNER_LOGO_CAPACITY} partner logos. First batch is now
              mapped and live.
            </p>
          </header>
        </AnimateOnScroll>

        <div className="partners-marquee">
          <div className="partners-marquee-track">
            {MARQUEE_ITEMS.map((partner, index) => (
              <article
                key={`${partner.id}-${index}`}
                className="partners-logo-card"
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
