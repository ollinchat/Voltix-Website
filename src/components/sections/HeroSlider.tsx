import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { heroPosters, heroVideos } from '../../data/videos';
import { useI18n } from '../../i18n';
import { MagneticButton } from '../home/MagneticButton';
import {
  HeroVideoBackground,
  HeroVideoSlide,
} from '../ui/HeroVideoBackground';

const SLIDE_DURATION = 8000;
const FIRST_SLIDE_INDEX = 0;

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '3%' : '-3%',
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({
    x: direction > 0 ? '-3%' : '3%',
    opacity: 0,
  }),
};

function KineticHeadline({ text }: { text: string }) {
  const lines = text.split('\n');
  return (
    <h1 className="mb-7 text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-white md:text-6xl lg:text-7xl">
      {lines.map((line, index) => (
        <span key={`${line}-${index}`} className="block overflow-hidden py-1">
          <motion.span
            className="block"
            initial={{ y: '110%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.08 + index * 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

export function HeroSlider() {
  const { t } = useI18n();
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [videoProgress, setVideoProgress] = useState(0);
  const [slide0UseTimer, setSlide0UseTimer] = useState(true);
  const slides = t.hero.slides;
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const videoY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);

  const goTo = useCallback(
    (index: number) => {
      setDirection(index > current ? 1 : -1);
      setCurrent(index);
      setVideoProgress(0);
      setSlide0UseTimer(true);
    },
    [current],
  );

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % slides.length);
    setVideoProgress(0);
    setSlide0UseTimer(true);
  }, [slides.length]);

  const handleVideoEnded = useCallback(() => {
    if (current === FIRST_SLIDE_INDEX && !slide0UseTimer) {
      next();
    }
  }, [current, next, slide0UseTimer]);

  const handleVideoTimeUpdate = useCallback((currentTime: number, duration: number) => {
    if (duration > 0) {
      setVideoProgress(Math.min(currentTime / duration, 1));
    }
  }, []);

  const handleVideoFallback = useCallback(() => {
    setSlide0UseTimer(true);
  }, []);

  useEffect(() => {
    if (current === FIRST_SLIDE_INDEX && !slide0UseTimer) {
      return;
    }

    const timer = setInterval(next, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [current, next, slide0UseTimer]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-[#050D1A]"
    >
      <motion.div className="absolute inset-0" style={{ scale: videoScale, y: videoY }}>
        {heroVideos.map((src, i) => (
          <HeroVideoSlide key={src} visible={i === current}>
            <HeroVideoBackground
              src={src}
              poster={heroPosters[i]}
              active={i === current}
              loop
              onEnded={i === FIRST_SLIDE_INDEX ? handleVideoEnded : undefined}
              onTimeUpdate={i === FIRST_SLIDE_INDEX ? handleVideoTimeUpdate : undefined}
              onMediaFallback={i === FIRST_SLIDE_INDEX ? handleVideoFallback : undefined}
            />
          </HeroVideoSlide>
        ))}
      </motion.div>
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#050D1A]/88 via-[#00152E]/55 to-transparent" />

      <div className="relative z-20 section-padding pb-16 pt-32">
        <div className="mx-auto max-w-[1600px]">
          <div className="max-w-3xl">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#00A8E8]">
                  {slides[current].tag}
                </p>
                <KineticHeadline text={slides[current].title} />
                <p className="max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
                  {slides[current].subtitle}
                </p>
                <MagneticButton
                  onClick={() => scrollTo(current === 2 ? 'flagship' : 'about')}
                  className="group relative mt-8 overflow-hidden rounded-xl border border-white/30 bg-white px-8 py-3.5 text-sm font-semibold tracking-tight text-[#002147]"
                >
                  <span className="absolute inset-0 origin-left scale-x-0 bg-[#00A8E8] transition-transform duration-500 group-hover:scale-x-100" />
                  <span className="relative z-10 transition-colors group-hover:text-white">
                    {slides[current].cta}
                  </span>
                </MagneticButton>
              </motion.div>
            </AnimatePresence>

            <div className="mt-14 flex gap-3">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className="focus-ring group flex-1"
                  aria-label={`Slide ${i + 1}`}
                >
                  <div className="mb-2">
                    <span className="text-[11px] font-medium text-white/55">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="relative h-0.5 overflow-hidden bg-white/20">
                    {i === current ? (
                      i === FIRST_SLIDE_INDEX && !slide0UseTimer ? (
                        <div
                          className="absolute inset-y-0 start-0 bg-white transition-[width] duration-150 ease-linear"
                          style={{ width: `${videoProgress * 100}%` }}
                        />
                      ) : (
                        <motion.div
                          key={`progress-${current}-${slide0UseTimer}`}
                          className="absolute inset-y-0 start-0 bg-white"
                          initial={{ width: '0%' }}
                          animate={{ width: '100%' }}
                          transition={{ duration: SLIDE_DURATION / 1000, ease: 'linear' }}
                        />
                      )
                    ) : (
                      <div
                        className={`absolute inset-y-0 start-0 ${i < current ? 'w-full bg-white/40' : 'w-0'}`}
                      />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <motion.button
        onClick={() => scrollTo('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="focus-ring absolute bottom-8 start-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-3 [dir=rtl]:translate-x-1/2"
        aria-label={t.hero.scroll}
      >
        <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-white/55">
          {t.hero.scroll}
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-1"
        >
          <div className="h-6 w-px bg-white/50" />
          <div className="h-1.5 w-1.5 bg-white" />
        </motion.div>
      </motion.button>
    </section>
  );
}
