import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { JobDetailModal } from '../components/careers/JobDetailModal';
import { Footer } from '../components/layout/Footer';
import { Header } from '../components/layout/Header';
import { Toast } from '../components/ui/Toast';
import {
  CAREER_POSITIONS,
  GENERAL_APPLICATION_ID,
  type CareerPosition,
} from '../data/careers';
import { useI18n } from '../i18n';
import { navigate } from '../lib/navigation';

const GENERAL_APPLICATION: CareerPosition = {
  id: GENERAL_APPLICATION_ID,
  title: 'General Application',
  department: 'Human Resources',
  description:
    'Submit your CV for consideration across Voltix departments. Our HR team reviews general applications against current and upcoming industrial mandates including structural steel, piping, EPC, and site execution roles.',
  requirements: [
    'Relevant experience in heavy industrial, EPC, or fabrication environments',
    'Valid work authorization in Israel',
    'Professional CV outlining technical certifications and project history',
    'Willingness to deploy to fabrication facilities and active construction sites',
  ],
};

export function CareersPage() {
  const { t } = useI18n();
  const [selectedPosition, setSelectedPosition] = useState<CareerPosition | null>(null);
  const [toastVisible, setToastVisible] = useState(false);

  useEffect(() => {
    window.document.title = t.careers.documentTitle;
    window.scrollTo(0, 0);

    return () => {
      window.document.title = t.careers.cleanupTitle;
    };
  }, [t.careers.documentTitle, t.careers.cleanupTitle]);

  return (
    <>
      <Header />
      <main className="relative min-h-screen bg-white pt-24">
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
              {t.careers.backToHome}
            </button>
          </div>

          <motion.section
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-10 border border-slate-100 bg-slate-50 p-8 shadow-md md:mb-14 md:p-12"
          >
            <span className="industrial-label mb-4 block">{t.careers.label}</span>
            <h1 className="text-3xl font-black uppercase leading-tight tracking-wide text-[#1a2d4a] md:text-5xl">
              {t.careers.title}
            </h1>
            <p className="mt-5 max-w-4xl text-base leading-relaxed text-slate-600 md:text-lg">
              {t.careers.subtitle}
            </p>
          </motion.section>

          <section className="mb-10 md:mb-14">
            <button
              type="button"
              onClick={() =>
                setSelectedPosition({
                  ...GENERAL_APPLICATION,
                  title: t.careers.generalApplication.title,
                  description: t.careers.generalApplication.description,
                })
              }
              className="focus-ring group flex w-full flex-col items-start gap-4 border border-voltix-200 bg-white p-6 text-start shadow-md transition-all hover:border-voltix-600 hover:shadow-lg md:flex-row md:items-center md:justify-between md:p-8"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-voltix-600">
                  {GENERAL_APPLICATION.department}
                </p>
                <h2 className="mt-2 text-lg font-black uppercase tracking-wide text-[#1a2d4a] md:text-xl">
                  {t.careers.generalApplication.title}
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 md:text-base">
                  {t.careers.generalApplication.description}
                </p>
              </div>
              <span className="shrink-0 border border-voltix-600 bg-voltix-600 px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-widest text-white transition-colors group-hover:border-voltix-hover group-hover:bg-voltix-hover">
                {t.careers.generalApplication.cta}
              </span>
            </button>
          </section>

          <section>
            <div className="mb-8 flex items-end justify-between gap-4">
              <h2 className="font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                {t.careers.openPositions}
              </h2>
              <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                {CAREER_POSITIONS.length} {t.careers.positionsAvailable}
              </span>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {CAREER_POSITIONS.map((position, index) => (
                <motion.button
                  key={position.id}
                  type="button"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  onClick={() => setSelectedPosition(position)}
                  className="focus-ring group flex h-full flex-col border border-slate-100 bg-white p-6 text-start shadow-md transition-all hover:border-voltix-300 hover:shadow-lg md:p-7"
                >
                  <p className="font-mono text-[10px] uppercase tracking-widest text-voltix-600">
                    {position.department}
                  </p>
                  <h3 className="mt-3 min-h-[3.5rem] text-base font-black uppercase leading-snug tracking-wide text-[#1a2d4a] md:min-h-[4rem] md:text-lg">
                    {position.title}
                  </h3>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600 line-clamp-3">
                    {position.description}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-voltix-600 transition-colors group-hover:text-voltix-800">
                    {t.careers.applyNow}
                    <span aria-hidden className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </motion.button>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />

      <JobDetailModal
        position={selectedPosition}
        onClose={() => setSelectedPosition(null)}
        onSubmitted={() => setToastVisible(true)}
      />

      <Toast
        visible={toastVisible}
        title={t.careers.toast.title}
        message={t.careers.toast.message}
        onDismiss={() => setToastVisible(false)}
      />
    </>
  );
}
