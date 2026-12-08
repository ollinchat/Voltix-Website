import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import type { CareerPosition } from '../../data/careers';
import { useI18n } from '../../i18n';
import { JobApplicationForm } from './JobApplicationForm';

interface JobDetailModalProps {
  position: CareerPosition | null;
  onClose: () => void;
  onSubmitted: () => void;
}

export function JobDetailModal({ position, onClose, onSubmitted }: JobDetailModalProps) {
  const { t } = useI18n();

  useEffect(() => {
    if (!position) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [position, onClose]);

  return (
    <AnimatePresence>
      {position && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-end justify-center bg-[#1a2d4a]/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={onClose}
          role="presentation"
        >
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto border border-slate-200 bg-white shadow-2xl sm:rounded-sm"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="job-detail-title"
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-100 bg-white px-6 py-5 md:px-8">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-voltix-600">
                  {position.department}
                </p>
                <h2
                  id="job-detail-title"
                  className="mt-2 text-xl font-black uppercase leading-tight tracking-wide text-[#1a2d4a] md:text-2xl"
                >
                  {position.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="focus-ring shrink-0 border border-slate-200 px-3 py-2 font-mono text-xs uppercase tracking-widest text-slate-500 transition-colors hover:border-voltix-600 hover:text-voltix-600"
                aria-label={t.careers.close}
              >
                {t.careers.close}
              </button>
            </div>

            <div className="px-6 py-6 md:px-8 md:py-8">
              <section className="mb-8">
                <h3 className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                  {t.careers.overview}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 md:text-base">
                  {position.description}
                </p>
              </section>

              <section>
                <h3 className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                  {t.careers.requirements}
                </h3>
                <ul className="space-y-2">
                  {position.requirements.map((requirement) => (
                    <li
                      key={requirement}
                      className="flex gap-3 text-sm leading-relaxed text-slate-600 md:text-base"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-voltix-600" aria-hidden />
                      <span>{requirement}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <JobApplicationForm
                positionLabel={position.title}
                onSubmitted={() => {
                  onSubmitted();
                  onClose();
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
