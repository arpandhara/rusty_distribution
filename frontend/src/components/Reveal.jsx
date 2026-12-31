import { motion, useReducedMotion } from 'motion/react';

export const EXPO_EASE = [0.16, 1, 0.3, 1];
export const CURTAIN_EASE = [0.76, 0, 0.24, 1];

export const SPRING_REVEAL = {
  type: 'spring',
  stiffness: 200,
  damping: 26,
  mass: 1,
};

export const SPRING_ARROW = {
  type: 'spring',
  stiffness: 380,
  damping: 24,
  mass: 1,
};

export default function Reveal({
  children,
  delay = 0,
  className = '',
  as = 'div',
  immediate = false,
  active,
}) {
  const prefersReduced = useReducedMotion();
  const Component = motion[as] || motion.div;

  if (prefersReduced) {
    const Plain = as;
    return <Plain className={className}>{children}</Plain>;
  }

  if (active !== undefined) {
    return (
      <Component
        className={className}
        initial={{ opacity: 0, y: 28 }}
        animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
        transition={{ ...SPRING_REVEAL, delay }}
      >
        {children}
      </Component>
    );
  }

  if (immediate) {
    return (
      <Component
        className={className}
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...SPRING_REVEAL, delay }}
      >
        {children}
      </Component>
    );
  }

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ ...SPRING_REVEAL, delay }}
    >
      {children}
    </Component>
  );
}

export function ClipReveal({
  lines,
  active = true,
  inView = false,
  className = '',
  lineClassName = '',
  wordClassName = '',
  delayStart = 0,
  stagger = 0.14,
  duration = 1.1,
}) {
  const prefersReduced = useReducedMotion();
  let wordIndex = 0;

  return (
    <span className={className}>
      {lines.map((line, lineIdx) => {
        const words = line.split(' ');
        return (
          <span
            key={`${line}-${lineIdx}`}
            className={lineClassName}
            style={{ display: 'block' }}
          >
            {words.map((word, wIdx) => {
              const currentIndex = wordIndex;
              wordIndex += 1;

              if (prefersReduced) {
                return (
                  <span key={`${word}-${wIdx}`} className={wordClassName}>
                    {word}
                    {wIdx < words.length - 1 ? '\u00A0' : ''}
                  </span>
                );
              }

              const motionProps = inView
                ? {
                    initial: { y: '115%' },
                    whileInView: { y: '0%' },
                    viewport: { once: true, amount: 0.2 },
                  }
                : {
                    initial: { y: '115%' },
                    animate: { y: active ? '0%' : '115%' },
                  };

              return (
                <span key={`${word}-${wIdx}`} className="clip-word-wrap">
                  <motion.span
                    className={`clip-word ${wordClassName}`.trim()}
                    {...motionProps}
                    transition={{
                      duration,
                      ease: EXPO_EASE,
                      delay: delayStart + currentIndex * stagger,
                    }}
                  >
                    {word}
                  </motion.span>
                  {wIdx < words.length - 1 ? '\u00A0' : ''}
                </span>
              );
            })}
          </span>
        );
      })}
    </span>
  );
}
