import { motion, type Variants } from 'framer-motion';
import { type ReactNode } from 'react';
import { useInView } from '../../hooks/useInView';

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface HomeRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
}

const directionOffset = {
  up: { y: 48 },
  down: { y: -48 },
  left: { x: 48 },
  right: { x: -48 },
  none: {},
};

/** Home-only scroll reveal — Apple/Polestar ease curve. */
export function HomeReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: HomeRevealProps) {
  const { ref, isInView } = useInView();

  const variants: Variants = {
    hidden: { opacity: 0, ...directionOffset[direction] },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.9, delay, ease: EASE },
    },
  };

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      className={className}
    >
      {children}
    </motion.div>
  );
}
