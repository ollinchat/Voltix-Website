import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Footer } from '../components/layout/Footer';
import { Header } from '../components/layout/Header';
import { Credibility } from '../components/sections/Credibility';
import { Portfolio } from '../components/sections/Portfolio';
import { Projects } from '../components/sections/Projects';
import { Synergy } from '../components/sections/Synergy';
import { TrustedPartnersMarquee } from '../components/sections/TrustedPartnersMarquee';
import { heroPosters, heroVideos } from '../data/videos';
import { navigate, subscribeToPath } from '../lib/navigation';
import { HeroVideoBackground } from '../components/ui/HeroVideoBackground';

const HISTORY_MILESTONES = [
  {
    year: '1980s',
    leader: 'Sami Najami',
    title: 'Structural Steel Origins',
    body: 'Sami Najami launches a fabrication-led industrial platform built on structural steel, disciplined welding, and accountable field execution for national infrastructure programs.',
  },
  {
    year: '1980s — 1990s',
    leader: 'Sami Zatout',
    title: 'Heavy Lift & Logistics Command',
    body: 'Sami Zatout establishes a complementary execution engine specializing in heavy lifting, engineered transport, and live-plant mechanical works across energy and refining assets.',
  },
  {
    year: '2000s',
    leader: 'Sami Najami',
    title: 'Fabrication Scale Expansion',
    body: 'Expanded in-house manufacturing, ISO-aligned quality systems, and recurring mandates with refineries, railways, and public authorities cement Najami as a national fabrication leader.',
  },
  {
    year: '2010s',
    leader: 'Sami Zatout',
    title: 'Modular & EPC Field Integration',
    body: 'Zatout advances modular assembly logistics, high-pressure piping integration, and complex site coordination for power, aviation, and heavy industrial programs.',
  },
  {
    year: 'Present',
    leader: 'VOLTIX Alliance',
    title: 'Unified Industrial Command',
    body: 'Sami Najami and Sami Zatout unite under VOLTIX — one alliance, one accountability chain, and one execution front for mega-scale EPC and fabrication mandates.',
  },
];

const PREMIER_CLIENTS = [
  { name: 'Intel', sector: 'Semiconductor', logo: '/images/projects/clients/fab38-roof-structural-lift.png' },
  { name: 'Bazan Group', sector: 'Refining', logo: '/images/projects/clients/bazan-group-ongoing-maintenance.png' },
  { name: 'Israel Railways', sector: 'Rail Infrastructure', logo: '/images/partners/israel-railways.png' },
  { name: 'Chevron', sector: 'Energy', logo: '/images/projects/clients/noble-energy-chevron-leviathan-terminal.png' },
  { name: 'IEC', sector: 'Power Generation', logo: '/images/projects/clients/iec-orot-rabin-fire-protection-upgrade.png' },
  { name: 'ICL Dead Sea', sector: 'Industrial Processing', logo: '/images/projects/clients/icl-dead-sea-works-industrial.png' },
  { name: 'H2Pro', sector: 'Clean Energy', logo: '/images/projects/clients/h2pro-hydrogen-production-facility.png' },
  { name: 'Airports Authority', sector: 'Aviation Logistics', logo: '/images/projects/clients/airport-baggage-conveyor-reinforcement.png' },
];

const TESTIMONIALS = [
  {
    id: 't1',
    quote:
      'VOLTIX delivered modular roof assembly with weld traceability and site discipline that exceeded every structural verification gate on a live mega-fab program.',
    author: 'Senior Technical Inspector',
    role: 'Lead Structural Verification Authority',
  },
  {
    id: 't2',
    quote:
      'Single-point accountability eliminated interface risk across a complex refinery maintenance scope. Reporting was transparent and safety performance was flawless.',
    author: 'Lead Infrastructure Project Manager',
    role: 'Operations & Maintenance Directorate',
  },
  {
    id: 't3',
    quote:
      'From boiler relocation to live-plant piping tie-ins, execution was methodical, precise, and fully aligned with our operational safety envelope.',
    author: 'Chief Mechanical Engineer',
    role: 'Energy Assets Division',
  },
  {
    id: 't4',
    quote:
      'Modular fabrication reduced on-site assembly risk dramatically. Engineering, logistics, and field teams operated as one integrated command unit.',
    author: 'Director of Capital Projects',
    role: 'National Transport Infrastructure',
  },
];

function scrollToAboutHash() {
  const hash = window.location.hash.replace('#', '');
  if (!hash) return false;
  const el = document.getElementById(hash);
  if (!el) return false;
  el.scrollIntoView({ behavior: 'smooth' });
  return true;
}

export function AboutPage() {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    window.document.title = 'About VOLTIX';

    const timer = window.setTimeout(() => {
      if (!scrollToAboutHash()) {
        window.scrollTo(0, 0);
      }
    }, 150);

    const unsubscribe = subscribeToPath(() => {
      window.setTimeout(scrollToAboutHash, 150);
    });

    return () => {
      window.clearTimeout(timer);
      unsubscribe();
      window.document.title = 'VOLTIX — Industrial EPC Joint Venture';
    };
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlide((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, []);

  const activeTestimonial = TESTIMONIALS[slide];

  return (
    <>
      <Header />

      <main className="bg-white">
        <section className="relative flex min-h-[75vh] flex-col justify-center overflow-hidden bg-slate-950 md:min-h-screen">
          <div className="absolute inset-0">
            <HeroVideoBackground
              src={heroVideos[0]}
              poster={heroPosters[0]}
              active
              loop
            />
            <div className="absolute inset-0 z-10 bg-gradient-to-r from-slate-950/85 via-slate-900/65 to-transparent" />
          </div>

          <div className="relative z-20 section-padding pb-16 pt-32">
            <div className="mx-auto max-w-5xl">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="mb-10 font-mono text-[10px] uppercase tracking-widest text-white/60 transition-colors hover:text-white"
              >
                Back to Home
              </button>
              <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
                About VOLTIX
              </p>
              <h1 className="whitespace-pre-line text-4xl font-black uppercase leading-[0.95] tracking-wide text-white md:text-5xl lg:text-6xl">
                ENGINEERING THE FUTURE,{'\n'}PRESERVING THE LEGACY
              </h1>
              <p className="mt-8 max-w-3xl text-base leading-relaxed text-white/75 md:text-lg">
                The VOLTIX alliance unites Sami Najami fabrication mastery with Sami Zatout heavy-lift
                and EPC execution power — delivering one accountable command for national-scale energy,
                infrastructure, and industrial mandates.
              </p>
            </div>
          </div>
        </section>

        <Synergy />
        <Credibility />
        <TrustedPartnersMarquee />
        <Projects />
        <Portfolio />

        <section className="px-6 py-20 md:px-12 md:py-28">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-12 text-center text-2xl font-black uppercase tracking-wide text-[#1a2d4a] md:text-3xl">
              History Timeline
            </h2>
            <div className="relative border-s-2 border-[#1a2d4a] ps-8">
              {HISTORY_MILESTONES.map((item, index) => (
                <article key={item.title} className={`relative ${index > 0 ? 'mt-12' : ''}`}>
                  <span className="absolute -start-[41px] top-1 flex h-5 w-5 items-center justify-center border-2 border-[#1a2d4a] bg-white">
                    <span className="h-2 w-2 bg-[#1a2d4a]" />
                  </span>
                  <p className="text-xl font-bold text-[#1E293B]">{item.year}</p>
                  <p className="mt-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-voltix-600">
                    {item.leader}
                  </p>
                  <h3 className="mt-2 text-lg font-black uppercase tracking-wide text-[#1a2d4a]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 md:text-base">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-slate-100 bg-slate-50 px-6 py-20 md:px-12 md:py-28">
          <div className="mx-auto max-w-7xl">
            <h2 className="mb-12 text-center text-2xl font-black uppercase tracking-wide text-[#1a2d4a] md:text-3xl">
              Premier Clients
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PREMIER_CLIENTS.map((client) => (
                <div
                  key={client.name}
                  className="border border-slate-100 bg-white p-5 shadow-md"
                >
                  <div className="flex h-14 items-center justify-center border border-slate-200 bg-white p-2">
                    <img
                      src={client.logo}
                      alt={client.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <h3 className="mt-4 text-sm font-black uppercase text-[#1a2d4a]">{client.name}</h3>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-slate-500">
                    {client.sector}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-20 md:px-12 md:py-28">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-10 text-center text-2xl font-black uppercase tracking-wide text-[#1a2d4a] md:text-3xl">
              Testimonials
            </h2>

            <div className="relative min-h-[16rem] overflow-hidden border border-slate-200 bg-white p-8 shadow-lg md:min-h-[14rem] md:p-10">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={activeTestimonial.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 flex flex-col justify-between p-8 md:p-10"
                >
                  <p className="text-base leading-relaxed text-slate-700 md:text-lg">
                    &ldquo;{activeTestimonial.quote}&rdquo;
                  </p>
                  <footer className="mt-6 border-t border-slate-100 pt-4">
                    <p className="text-sm font-bold uppercase text-[#1a2d4a]">
                      {activeTestimonial.author}
                    </p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-slate-500">
                      {activeTestimonial.role}
                    </p>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>

            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setSlide((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                className="h-9 w-9 border border-slate-200 bg-white text-[#1a2d4a] hover:bg-slate-50"
                aria-label="Previous testimonial"
              >
                ‹
              </button>
              {TESTIMONIALS.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSlide(index)}
                  className={`h-2 transition-all ${
                    index === slide ? 'w-8 bg-[#1a2d4a]' : 'w-2 bg-slate-300'
                  }`}
                  aria-label={`Testimonial ${index + 1}`}
                />
              ))}
              <button
                type="button"
                onClick={() => setSlide((prev) => (prev + 1) % TESTIMONIALS.length)}
                className="h-9 w-9 border border-slate-200 bg-white text-[#1a2d4a] hover:bg-slate-50"
                aria-label="Next testimonial"
              >
                ›
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
