import { AnimatePresence, motion } from 'framer-motion';
import { useState, type MouseEvent } from 'react';
import { getProjectMediaItems, PROJECTS, type ProjectMedia } from '../../data/projects';
import { useI18n } from '../../i18n';
import { navigate } from '../../lib/navigation';
import { localizeProject } from '../../lib/projectCopy';
import { AnimateOnScroll } from '../ui/AnimateOnScroll';

const LOGO_BADGE_CLASSNAME =
  'flex h-14 w-24 shrink-0 items-center justify-center overflow-hidden border border-slate-200 bg-white p-2 shadow-sm md:h-16 md:w-28 md:p-2.5';

function ClientLogo({ client, logoUrl }: { client: string; logoUrl?: string }) {
  const [failed, setFailed] = useState(!logoUrl);
  const initials = client
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  if (failed || !logoUrl) {
    return (
      <div
        className={`${LOGO_BADGE_CLASSNAME} bg-slate-50 font-mono text-[11px] font-bold text-[#1a2d4a] md:text-xs`}
      >
        {initials}
      </div>
    );
  }

  return (
    <div className={LOGO_BADGE_CLASSNAME}>
      <img
        src={logoUrl}
        alt={client}
        className="h-full w-full object-contain"
        onError={() => setFailed(true)}
      />
    </div>
  );
}

function ExecutorLogo({ executedBy }: { executedBy: 'najami' | 'zatout' }) {
  return (
    <div className={LOGO_BADGE_CLASSNAME}>
      <img
        src={executedBy === 'najami' ? '/images/sami-najami-logo.png' : '/images/sami-zatout-logo.png'}
        alt=""
        className="h-full w-full object-contain"
      />
    </div>
  );
}

function ProjectMediaSlide({ media, alt }: { media: ProjectMedia; alt: string }) {
  if (media.mediaType === 'video') {
    return (
      <video
        src={media.mediaUrl}
        muted
        loop
        playsInline
        autoPlay
        className="absolute inset-0 h-full w-full object-cover"
        aria-label={alt}
      />
    );
  }

  return (
    <img
      src={media.mediaUrl}
      alt={alt}
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}

function ProjectMediaSlider({ mediaItems, alt }: { mediaItems: ProjectMedia[]; alt: string }) {
  const { t } = useI18n();
  const [index, setIndex] = useState(0);

  const go = (e: MouseEvent, direction: -1 | 1) => {
    e.preventDefault();
    e.stopPropagation();
    setIndex((prev) => (prev + direction + mediaItems.length) % mediaItems.length);
  };

  return (
    <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-slate-100">
      <AnimatePresence mode="wait">
        <motion.div
          key={`${mediaItems[index].mediaType}-${mediaItems[index].mediaUrl}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0"
        >
          <ProjectMediaSlide media={mediaItems[index]} alt={alt} />
        </motion.div>
      </AnimatePresence>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
      {mediaItems.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => go(e, -1)}
            className="focus-ring absolute start-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center bg-white/90 text-[#1a2d4a] shadow-sm transition hover:bg-white"
            aria-label={t.projects.previousMedia}
          >
            ‹
          </button>
          <button
            type="button"
            onClick={(e) => go(e, 1)}
            className="focus-ring absolute end-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center bg-white/90 text-[#1a2d4a] shadow-sm transition hover:bg-white"
            aria-label={t.projects.nextMedia}
          >
            ›
          </button>
        </>
      )}
    </div>
  );
}

export function Projects() {
  const { t } = useI18n();

  return (
    <section id="projects" className="section-alt relative py-16 md:py-20">
      <div className="absolute inset-0 blueprint-grid opacity-50" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <AnimateOnScroll>
          <header className="mb-12 text-center md:mb-14">
            <span className="industrial-label mb-4 block">{t.projects.label}</span>
            <h2 className="mb-4 text-3xl font-black uppercase leading-tight tracking-wide text-[#1a2d4a] md:mb-5 md:text-4xl">
              {t.projects.title}
            </h2>
            <p className="mx-auto max-w-3xl text-sm leading-relaxed text-slate-600 md:text-base">
              {t.projects.subtitle}
            </p>
          </header>
        </AnimateOnScroll>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {PROJECTS.map((project, i) => {
            const copy = localizeProject(project, t.projects);
            return (
            <AnimateOnScroll key={project.id} delay={i * 0.06} className="h-full">
              <motion.a
                href={`/projects/${project.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/projects/${project.id}`);
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.25 }}
                className="focus-ring group flex h-full w-full flex-col overflow-hidden border border-slate-100 bg-white text-start shadow-md transition-shadow hover:shadow-lg"
              >
                <ProjectMediaSlider
                  mediaItems={getProjectMediaItems(project)}
                  alt={copy.title}
                />
                <div className="flex flex-1 flex-col justify-between p-5 md:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#1a2d4a] rtl:font-sans rtl:text-[11px] rtl:tracking-normal">
                        {copy.category}
                      </p>
                      <h3 className="mb-2 text-xs font-bold tracking-tight md:text-sm">
                        {copy.title}
                      </h3>
                      <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500 rtl:font-sans rtl:text-[11px] rtl:tracking-normal">
                        {copy.year}
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-2">
                      <ClientLogo client={project.clientName} logoUrl={project.clientLogo} />
                      <ExecutorLogo executedBy={project.executedBy} />
                    </div>
                  </div>
                  <p className="mt-auto truncate pt-4 font-mono text-[10px] uppercase tracking-widest text-slate-400 rtl:font-sans rtl:text-[11px] rtl:tracking-normal">
                    {copy.city}
                  </p>
                </div>
              </motion.a>
            </AnimateOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
