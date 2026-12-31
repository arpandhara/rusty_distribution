import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { EXPO_EASE } from './Reveal.jsx';

const MAIN_NODES = [60, 190, 450, 710, 850];
const BRANCH_NODES = [360, 530];

export default function CommitGraph({ containerRef, ready = true }) {
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);

  return (
    <motion.div
      className="hero-graph-layer"
      aria-hidden="true"
      style={prefersReduced ? undefined : { y }}
    >
      <svg
        className="hero-graph-svg"
        viewBox="0 0 900 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.path
          d="M10 130H890"
          stroke="#ffffff"
          strokeWidth="3"
          strokeLinecap="round"
          initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: ready ? 1 : 0 }}
          transition={
            prefersReduced
              ? { duration: 0 }
              : { duration: 1.25, ease: EXPO_EASE, delay: 0.1 }
          }
        />
        <motion.path
          d="M190 130C260 130 250 40 330 40H570C650 40 640 130 710 130"
          stroke="#ffffff"
          strokeWidth="3"
          strokeLinecap="round"
          initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: ready ? 1 : 0 }}
          transition={
            prefersReduced
              ? { duration: 0 }
              : { duration: 1.35, ease: EXPO_EASE, delay: 0.25 }
          }
        />
        {MAIN_NODES.map((cx, index) => (
          <motion.circle
            key={`main-${cx}`}
            cx={cx}
            cy="130"
            r="9"
            fill="#ff6a00"
            stroke="#ffffff"
            strokeWidth="3"
            initial={prefersReduced ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
            animate={{
              scale: ready ? 1 : 0,
              opacity: ready ? 1 : 0,
            }}
            transition={
              prefersReduced
                ? { duration: 0 }
                : {
                    type: 'spring',
                    stiffness: 280,
                    damping: 22,
                    delay: 0.25 + index * 0.1,
                  }
            }
          />
        ))}
        {BRANCH_NODES.map((cx, index) => (
          <motion.circle
            key={`branch-${cx}`}
            cx={cx}
            cy="40"
            r="9"
            fill="#ff6a00"
            stroke="#ffffff"
            strokeWidth="3"
            initial={prefersReduced ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
            animate={{
              scale: ready ? 1 : 0,
              opacity: ready ? 1 : 0,
            }}
            transition={
              prefersReduced
                ? { duration: 0 }
                : {
                    type: 'spring',
                    stiffness: 280,
                    damping: 22,
                    delay: 0.55 + index * 0.12,
                  }
            }
          />
        ))}
      </svg>
    </motion.div>
  );
}
