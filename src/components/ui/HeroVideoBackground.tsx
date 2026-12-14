import {
  useCallback,
  useEffect,
  useRef,
  type ReactNode,
  type VideoHTMLAttributes,
} from 'react';

interface HeroVideoBackgroundProps {
  src: string;
  poster: string;
  active: boolean;
  loop?: boolean;
  onEnded?: () => void;
  onTimeUpdate?: (currentTime: number, duration: number) => void;
  onMediaFallback?: () => void;
}

function unlockMutedPlayback(video: HTMLVideoElement) {
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', 'true');
  video.setAttribute('webkit-playsinline', 'true');
  video.setAttribute('x5-playsinline', 'true');
}

/** Always renders a real <video> with matching first-frame poster — never stock photos. */
export function HeroVideoBackground({
  src,
  poster,
  active,
  loop = true,
  onEnded,
  onTimeUpdate,
  onMediaFallback,
}: HeroVideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const tryPlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    unlockMutedPlayback(video);
    const playPromise = video.play();
    if (playPromise) {
      playPromise.catch(() => {
        // Keep the <video> mounted; never swap to an unrelated static image.
        onMediaFallback?.();
      });
    }
  }, [onMediaFallback]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    unlockMutedPlayback(video);
  }, [src]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (!active) {
      video.pause();
      return;
    }

    unlockMutedPlayback(video);

    const onReady = () => {
      try {
        video.currentTime = 0;
      } catch {
        /* ignore seek race on some mobile browsers */
      }
      tryPlay();
    };

    if (video.readyState >= 2) {
      onReady();
      return;
    }

    video.addEventListener('loadeddata', onReady, { once: true });
    video.load();
    return () => video.removeEventListener('loadeddata', onReady);
  }, [active, src, tryPlay]);

  // iOS Low Power Mode / deferred autoplay: unlock on first user gesture
  useEffect(() => {
    if (!active) return;

    const resume = () => {
      tryPlay();
    };

    window.addEventListener('touchstart', resume, { once: true, passive: true });
    window.addEventListener('scroll', resume, { once: true, passive: true });
    return () => {
      window.removeEventListener('touchstart', resume);
      window.removeEventListener('scroll', resume);
    };
  }, [active, tryPlay]);

  return (
    <video
      ref={videoRef}
      key={src}
      src={src}
      poster={poster}
      autoPlay
      loop={loop}
      muted
      playsInline
      preload="auto"
      {...({
        'webkit-playsinline': 'true',
        'x5-playsinline': 'true',
      } as VideoHTMLAttributes<HTMLVideoElement>)}
      onError={() => onMediaFallback?.()}
      onEnded={() => {
        if (active) onEnded?.();
      }}
      onTimeUpdate={() => {
        const video = videoRef.current;
        if (!video || !active) return;
        onTimeUpdate?.(video.currentTime, video.duration || 0);
      }}
      className="absolute inset-0 h-full w-full bg-[#0A121E] object-cover"
      aria-hidden
    />
  );
}

interface HeroVideoOverlayProps {
  className?: string;
}

export function HeroVideoOverlay({ className = '' }: HeroVideoOverlayProps) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-slate-950/85 via-slate-900/65 to-transparent ${className}`}
      aria-hidden
    />
  );
}

export function HeroVideoSlide({
  children,
  visible,
}: {
  children: ReactNode;
  visible: boolean;
}) {
  return (
    <div
      className={`absolute inset-0 bg-[#0A121E] transition-opacity duration-700 ease-out ${
        visible ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!visible}
    >
      {children}
    </div>
  );
}
