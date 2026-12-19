import { motion } from 'framer-motion';
import { useEffect } from 'react';
import { ProjectHeader } from '../components/layout/ProjectHeader';
import { getProjectById, getProjectMediaItems, type ProjectMedia } from '../data/projects';
import { useI18n } from '../i18n';
import { navigateToProjects } from '../lib/navigation';
import { localizeProject } from '../lib/projectCopy';

interface ProjectPageProps {
  id: string;
}

function ProjectDetailMedia({ media, alt, className }: { media: ProjectMedia; alt: string; className: string }) {
  if (media.mediaType === 'video') {
    return (
      <video
        src={media.mediaUrl}
        controls
        playsInline
        className={className}
        aria-label={alt}
      />
    );
  }

  return <img src={media.mediaUrl} alt={alt} className={className} />;
}

export function ProjectPage({ id }: ProjectPageProps) {
  const { t } = useI18n();
  const project = getProjectById(id);
  const copy = project ? localizeProject(project, t.projects) : null;

  useEffect(() => {
    if (copy) {
      window.document.title = `${copy.title} — VOLTIX`;
    }
  }, [copy?.title]);

  useEffect(() => {
    window.scrollTo(0, 0);
    return () => {
      window.document.title = 'VOLTIX — Industrial EPC Joint Venture';
    };
  }, [project]);

  if (!project || !copy) {
    return (
      <>
        <ProjectHeader />
        <main className="flex min-h-screen items-center justify-center bg-white px-6 pt-20">
          <div className="text-center">
            <p className="mb-6 font-mono text-sm uppercase tracking-widest text-slate-500">
              Project not found
            </p>
            <button
              type="button"
              onClick={navigateToProjects}
              className="focus-ring font-mono text-xs uppercase tracking-widest text-[#1a2d4a]"
            >
              {t.projects.backToProjects}
            </button>
          </div>
        </main>
      </>
    );
  }

  const mediaItems = getProjectMediaItems(project);
  const [hero, ...gallery] = mediaItems;

  const rows = [
    { label: t.projects.detail.projectName, value: copy.title },
    { label: t.projects.detail.client, value: project.clientName },
    { label: t.projects.detail.timeline, value: copy.year },
    { label: t.projects.detail.location, value: project.location },
    ...(project.fullDetails
      ? [{ label: t.projects.detail.scope, value: project.fullDetails }]
      : []),
  ];

  return (
    <>
      <ProjectHeader />

      <main className="min-h-screen bg-white pt-20">
        <div className="absolute inset-0 blueprint-grid opacity-50" />

        <div className="relative mx-auto max-w-7xl px-6 pb-20 md:px-12 md:pb-28">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="py-8 md:py-10"
          >
            <button
              type="button"
              onClick={navigateToProjects}
              className="focus-ring mb-8 font-mono text-[10px] uppercase tracking-widest text-slate-500 transition hover:text-[#1a2d4a]"
            >
              {t.projects.backToProjects}
            </button>

            <span className="industrial-label mb-4 block">{t.projects.label}</span>
            <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#1a2d4a]">
              {copy.category}
            </p>
            <h1 className="text-3xl font-black uppercase leading-tight tracking-wide text-[#1a2d4a] md:text-4xl lg:text-5xl rtl:tracking-normal">
              {copy.title}
            </h1>
            <div className="mt-6 flex max-w-md items-start gap-3 border border-slate-100 bg-slate-50 p-4">
              <img
                src={project.executedBy === 'najami' ? '/images/sami-najami-logo.png' : '/images/sami-zatout-logo.png'}
                className="h-6 w-auto shrink-0 object-contain"
                alt=""
              />
              <p className="text-xs font-medium leading-relaxed text-slate-600">
                This project was executed by{' '}
                {project.executedBy === 'najami'
                  ? 'Sami Najami Engineering & Projects L.T.D'
                  : 'Zatout Group'}
                .
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mb-12 md:mb-16"
          >
            <div className="grid gap-3 md:gap-4">
              <div className="overflow-hidden border border-slate-100 bg-slate-100 shadow-md">
                <ProjectDetailMedia
                  media={hero}
                  alt={copy.title}
                  className="aspect-[21/9] w-full object-cover"
                />
              </div>
              {gallery.length > 0 && (
                <div className="grid gap-3 sm:grid-cols-2 md:gap-4">
                  {gallery.map((media) => (
                    <div
                      key={`${media.mediaType}-${media.mediaUrl}`}
                      className="overflow-hidden border border-slate-100 bg-slate-100 shadow-md"
                    >
                      <ProjectDetailMedia
                        media={media}
                        alt={copy.title}
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="border border-slate-100 border-s-4 border-s-[#1a2d4a] bg-white p-6 shadow-md md:p-10"
          >
            <span className="industrial-label mb-6 block">{t.projects.detail.datasheet}</span>

            <table className="w-full border-collapse text-start">
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label} className="border-b border-slate-100 last:border-0">
                    <th className="w-[34%] py-5 pe-6 align-top font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-500 md:w-[30%] md:text-xs">
                      {row.label}
                    </th>
                    <td className="py-5 text-sm leading-relaxed text-slate-800 md:text-base">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {project.phases && project.phases.length > 0 && (
              <div className="mt-10 border-t border-slate-100 pt-8">
                <p className="mb-5 font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                  Engineering Lifecycle
                </p>
                <ul className="space-y-3">
                  {project.phases.map((phase) => (
                    <li key={phase} className="text-sm leading-relaxed text-slate-700 md:text-base">
                      {phase}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {(project.materials?.length || project.keyPartners?.length) && (
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {project.materials && project.materials.length > 0 && (
                  <div className="border border-slate-100 bg-slate-50 p-5">
                    <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                      Technical Materials
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.materials.map((material) => (
                        <span
                          key={material}
                          className="border border-slate-200 bg-white px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-[#1a2d4a]"
                        >
                          {material}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {project.keyPartners && project.keyPartners.length > 0 && (
                  <div className="border border-slate-100 bg-slate-50 p-5">
                    <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                      Key Partners
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.keyPartners.map((partner) => (
                        <span
                          key={partner}
                          className="border border-slate-200 bg-white px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-[#1a2d4a]"
                        >
                          {partner}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </div>
      </main>
    </>
  );
}
