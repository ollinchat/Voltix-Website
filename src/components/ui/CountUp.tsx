import { useEffect, useState } from 'react';
import { useInView } from '../../hooks/useInView';

interface CountUpProps {
  target: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
  className?: string;
}

function formatNumber(value: number, target: number) {
  if (target >= 1000) {
    return Math.round(value).toLocaleString('en-US');
  }
  return String(Math.round(value));
}

export function CountUp({
  target,
  prefix = '',
  suffix = '',
  durationMs = 1600,
  className = '',
}: CountUpProps) {
  const { ref, isInView } = useInView(0.35);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(target * eased);
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [durationMs, isInView, target]);

  return (
    <div ref={ref} className={className}>
      {prefix}
      {formatNumber(display, target)}
      {suffix}
    </div>
  );
}
