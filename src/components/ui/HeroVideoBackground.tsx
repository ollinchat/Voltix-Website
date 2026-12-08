import {
  useEffect,
  useRef,
  useState,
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
  const [usePoster, setUsePoster] = useState(false);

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

    if (active) {
      setUsePoster(false);
      video.muted = true;
      video.currentTime = 0;
      const playPromise = video.play();
      if (playPromise) {
        playPromise.catch(() => {
          setUsePoster(true);
          onMediaFallback?.();
        });
      }
    } else {
      video.pause();
    }
  }, [active, src, onMediaFallback]);

  useEffect(() => {
    if (usePoster && active) {
      onMediaFallback?.();
    }
  }, [usePoster, active, onMediaFallback]);

  if (usePoster) {
    return (
      <img
        src={poster}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        aria-hidden
      />
    );
  }

  return (
    <video
      ref={videoRef}
      key={src}
      autoPlay
      loop={loop}
      muted
      playsInline
      // Legacy iOS Safari autoplay attribute
      {...({ 'webkit-playsinline': 'true' } as VideoHTMLAttributes<HTMLVideoElement>)}
      poster={poster}
      preload="metadata"
      onError={() => {
        setUsePoster(true);
        onMediaFallback?.();
      }}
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
    >
      <source src={src} type="video/mp4" />
    </video>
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
      className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {children}
    </div>
  );
}
