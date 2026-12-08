import { useEffect, useRef, type ReactNode, type VideoHTMLAttributes } from 'react';

interface HeroVideoBackgroundProps {
  src: string;
  poster: string;
  active: boolean;
  loop?: boolean;
  onEnded?: () => void;
  onTimeUpdate?: (currentTime: number, duration: number) => void;
  onMediaFallback?: () => void;
}

/** Always renders a real <video> (never swaps to <img>) for reliable mobile autoplay. */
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

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', 'true');
    video.setAttribute('webkit-playsinline', 'true');
  }, [src]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (!active) {
      video.pause();
      return;
    }

    video.muted = true;
    const tryPlay = () => {
      video.muted = true;
      const playPromise = video.play();
      if (playPromise) {
        playPromise.catch(() => {
          // Keep the <video> mounted; retry once after a tick for iOS quirks.
          window.setTimeout(() => {
            video.muted = true;
            video.play().catch(() => onMediaFallback?.());
          }, 120);
        });
      }
    };

    try {
      if (video.readyState >= 2) {
        video.currentTime = 0;
        tryPlay();
      } else {
        const onReady = () => {
          video.currentTime = 0;
          tryPlay();
        };
        video.addEventListener('loadeddata', onReady, { once: true });
        video.load();
        return () => video.removeEventListener('loadeddata', onReady);
      }
    } catch {
      tryPlay();
    }
  }, [active, src, onMediaFallback]);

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
      {...({ 'webkit-playsinline': 'true' } as VideoHTMLAttributes<HTMLVideoElement>)}
      onError={() => onMediaFallback?.()}
      onEnded={() => {
        if (active) onEnded?.();
      }}
      onTimeUpdate={() => {
        const video = videoRef.current;
        if (!video || !active) return;
        onTimeUpdate?.(video.currentTime, video.duration || 0);
      }}
      className="absolute inset-0 h-full w-full object-cover"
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
      className={`absolute inset-0 transition-opacity duration-700 ease-out ${
        visible ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!visible}
    >
      {children}
    </div>
  );
}
