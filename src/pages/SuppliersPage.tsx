import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { SupplierRegistrationForm } from '../components/suppliers/SupplierRegistrationForm';
import { Footer } from '../components/layout/Footer';
import { Header } from '../components/layout/Header';
import { Toast } from '../components/ui/Toast';
import { useI18n } from '../i18n';
import { navigate } from '../lib/navigation';

export function SuppliersPage() {
  const { t } = useI18n();
  const [toastVisible, setToastVisible] = useState(false);

  useEffect(() => {
    window.document.title = t.suppliers.documentTitle;
    window.scrollTo(0, 0);

    return () => {
      window.document.title = t.suppliers.cleanupTitle;
    };
  }, [t.suppliers.documentTitle, t.suppliers.cleanupTitle]);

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
              {t.suppliers.backToHome}
            </button>
          </div>

          <motion.section
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-10 border border-slate-100 bg-slate-50 p-8 shadow-md md:mb-14 md:p-12"
          >
            <span className="industrial-label mb-4 block">{t.suppliers.label}</span>
            <h1 className="text-3xl font-black uppercase leading-tight tracking-wide text-[#1a2d4a] md:text-5xl">
              {t.suppliers.title}
            </h1>
            <p className="mt-5 max-w-4xl text-base leading-relaxed text-slate-600 md:text-lg">
              {t.suppliers.subtitle}
            </p>
          </motion.section>

          <section className="mb-10 md:mb-14">
            <div className="mb-8 flex items-end justify-between gap-4">
              <h2 className="font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                {t.suppliers.partnerTypes.title}
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {t.suppliers.partnerTypes.items.map((partner, index) => (
                <motion.article
                  key={partner.title}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="flex h-full flex-col border border-slate-100 bg-white p-6 shadow-md md:p-7"
                >
                  <p className="font-mono text-[10px] uppercase tracking-widest text-voltix-600">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-3 text-base font-black uppercase leading-snug tracking-wide text-[#1a2d4a] md:text-lg">
                    {partner.title}
                  </h3>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600 md:text-base">
                    {partner.description}
                  </p>
                </motion.article>
              ))}
            </div>
          </section>

          <section>
            <SupplierRegistrationForm onSubmitted={() => setToastVisible(true)} />
          </section>
        </div>
      </main>

      <Footer />

      <Toast
        visible={toastVisible}
        title={t.suppliers.toast.title}
        message={t.suppliers.toast.message}
        onDismiss={() => setToastVisible(false)}
      />
    </>
  );
}
