import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useI18n } from '../../i18n';

const IMAGES = [
  '/images/portfolio-energy.jpg',
  '/images/projects/alon-tavor-power-plant-bop-electrical.jpg',
] as const;

/** Full-bleed cinematic scroll-zoom between About and Lifecycle. */
export function ScrollZoomReveal() {
  const { t } = useI18n();
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });

  const scale = useTransform(scrollYProgress, [0, 0.72], [0.85, 1]);
  const radius = useTransform(scrollYProgress, [0, 0.72], [24, 0]);
  const frameWidth = useTransform(scrollYProgress, [0, 0.72], ['88vw', '100vw']);
  const frameHeight = useTransform(scrollYProgress, [0, 0.72], ['72vh', '100vh']);
  const textOpacity = useTransform(scrollYProgress, [0.38, 0.68], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.38, 0.68], [72, 0]);
  const textScale = useTransform(scrollYProgress, [0.38, 0.72], [0.94, 1]);
  const imgParallax = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const overlay = useTransform(scrollYProgress, [0.2, 0.7], [0.25, 0.55]);
  const secondaryY = useTransform(scrollYProgress, [0, 1], ['0%', '-8%']);

  const lines = t.homeKinetic.scrollZoom.headline.split('\n');

  return (
    <section
      ref={ref}
      className="relative z-10 h-[240vh] bg-[#050D1A]"
      aria-label={t.homeKinetic.scrollZoom.headline.replace('\n', ' ')}
    >
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <motion.div
          className="relative overflow-hidden will-change-transform"
          style={{
            scale,
            borderRadius: radius,
            width: frameWidth,
            height: frameHeight,
          }}
        >
          <motion.img
            src={IMAGES[0]}
            alt=""
            className="absolute inset-0 h-[120%] w-full object-cover"
            style={{ y: imgParallax }}
          />
          <motion.img
            src={IMAGES[1]}
            alt=""
            className="absolute inset-y-0 end-0 h-full w-[70%] object-cover opacity-40 mix-blend-luminosity [mask-image:linear-gradient(90deg,transparent,black_40%)]"
            style={{ y: secondaryY }}
          />
          <motion.div
            className="absolute inset-0 bg-[#050D1A]"
            style={{ opacity: overlay }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050D1A]/80 via-transparent to-[#00152E]/35" />

          <motion.div
            className="absolute inset-0 flex items-end px-6 pb-16 md:items-center md:px-16 md:pb-0 lg:px-24"
            style={{ opacity: textOpacity, y: textY, scale: textScale }}
          >
            <h2 className="max-w-5xl text-[clamp(2.5rem,7vw,5.75rem)] font-extrabold uppercase leading-[0.92] tracking-tight text-white">
              {lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
