import { motion } from 'framer-motion';
import { useEffect } from 'react';
import { Footer } from '../components/layout/Footer';
import { Header } from '../components/layout/Header';
import { images } from '../data/images';
import { useI18n } from '../i18n';
import { navigate } from '../lib/navigation';

export function AcademyPage() {
  const { t } = useI18n();

  useEffect(() => {
    window.document.title = t.academy.page.documentTitle;
    window.scrollTo(0, 0);

    return () => {
      window.document.title = t.academy.page.cleanupTitle;
    };
  }, [t.academy.page.documentTitle, t.academy.page.cleanupTitle]);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white pt-24">
        <div className="absolute inset-0 blueprint-grid opacity-45" />

        <div className="relative mx-auto max-w-7xl px-6 pb-20 md:px-12 md:pb-28">
          <div className="mb-8 md:mb-12">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="focus-ring inline-flex items-center gap-2 text-sm font-medium uppercase tracking-wide text-slate-500 transition-colors hover:text-[#1a2d4a]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
              {t.academy.page.backToHome}
            </button>
          </div>

          <motion.section
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-12 border border-slate-100 bg-slate-50 p-8 shadow-md md:mb-16 md:p-12"
          >
            <span className="industrial-label mb-4 block">{t.academy.page.label}</span>
            <h1 className="text-3xl font-extrabold uppercase leading-tight tracking-tight text-[#1a2d4a] md:text-5xl">
              {t.academy.page.title}
            </h1>
            <p className="mt-5 max-w-4xl text-base leading-relaxed text-slate-600 md:text-lg">
              {t.academy.page.subtitle}
            </p>
          </motion.section>

          <section className="mb-12 grid gap-6 md:mb-16 md:grid-cols-2">
            {t.academy.page.pillars.map((pillar, index) => (
              <article
                key={pillar.title}
                className="border border-slate-100 border-s-4 border-s-[#1a2d4a] bg-white p-6 shadow-md md:p-8"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                  {t.academy.page.pillarLabel} {String(index + 1).padStart(2, '0')}
                </p>
                <h2 className="mt-3 text-xl font-extrabold leading-tight tracking-tight text-[#1a2d4a] md:text-2xl">
                  {pillar.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 md:text-base">
                  {pillar.description}
                </p>
              </article>
            ))}
          </section>

          <section className="mb-12 overflow-hidden border border-slate-100 bg-white shadow-md md:mb-16">
            <div className="grid items-stretch lg:grid-cols-[1.15fr_0.85fr]">
              <div className="relative min-h-[280px] bg-slate-100 md:min-h-[360px]">
                <img
                  src={images.academyWorkers}
                  alt={t.academy.page.recognitionAlt}
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
              </div>
              <div className="flex flex-col justify-center p-8 md:p-10">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#00A8E8]">
                  {t.academy.page.recognitionLabel}
                </p>
                <h2 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-[#1a2d4a] md:text-3xl">
                  {t.academy.page.recognitionTitle}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 md:text-base md:leading-[1.85]">
                  {t.academy.page.recognitionBody}
                </p>
              </div>
            </div>
          </section>

          <section className="mb-10 border border-slate-100 bg-[#F8FAFC] p-8 md:p-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              {t.academy.page.certificationsLabel}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {t.academy.page.certifications.map((standard) => (
                <span
                  key={standard}
                  className="border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#1a2d4a]"
                >
                  {standard}
                </span>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <button
              type="button"
              onClick={() => navigate('/careers')}
              className="focus-ring rounded-xl bg-[#1a2d4a] px-6 py-3.5 text-sm font-semibold tracking-tight text-white transition hover:bg-[#152238]"
            >
              {t.academy.page.careersCta}
            </button>
            <button
              type="button"
              onClick={() => navigate('/#contact')}
              className="focus-ring rounded-xl border border-[#1a2d4a] bg-white px-6 py-3.5 text-sm font-semibold tracking-tight text-[#1a2d4a] transition hover:bg-slate-50"
            >
              {t.academy.page.contactCta}
            </button>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
