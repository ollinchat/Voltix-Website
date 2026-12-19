import { PARTNER_LOGOS } from '../../data/partners';
import { useI18n } from '../../i18n';
import { AnimateOnScroll } from '../ui/AnimateOnScroll';

const MARQUEE_ITEMS = [...PARTNER_LOGOS, ...PARTNER_LOGOS];

export function TrustedPartnersMarquee() {
  const { t } = useI18n();

  return (
    <section className="relative overflow-hidden bg-slate-50 py-14 md:py-16" aria-label={t.partners.label}>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-slate-50 to-transparent md:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-slate-50 to-transparent md:w-24" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <AnimateOnScroll>
          <header className="mb-8 text-center md:mb-10">
            <span className="industrial-label mb-3 block">{t.partners.label}</span>
            <h2 className="text-2xl font-black uppercase tracking-wide text-[#1a2d4a] md:text-3xl rtl:tracking-normal">
              {t.partners.title}
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-sm text-slate-600 md:text-base">{t.partners.subtitle}</p>
          </header>
        </AnimateOnScroll>

        {/* The scroll keyframes assume left-to-right flow; logos carry no text. */}
        <div className="partners-marquee" dir="ltr">
          <div className="partners-marquee-track">
            {MARQUEE_ITEMS.map((partner, index) => (
              <article
                key={`${partner.id}-${index}`}
                className="partners-logo-card"
                aria-hidden={index >= PARTNER_LOGOS.length}
              >
                <img src={partner.image} alt={partner.name} loading="lazy" className="partners-logo-image" />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
