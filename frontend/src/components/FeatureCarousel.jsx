import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EXPO_EASE } from './Reveal.jsx';

const SNIPPETS = [
  {
    label: '01 · Initialize',
    cmd: 'rusty init',
    hint: 'Create a new repository with .rusty/ metadata.',
  },
  {
    label: '02 · First commit',
    cmd: 'rusty add . && rusty commit -m "First commit"',
    hint: 'Stage files and record a SHA-256 commit object.',
  },
  {
    label: '03 · Code graph',
    cmd: 'rusty graph query impact hello',
    hint: 'Inspect downstream impact from the built-in graph.',
  },
];

export default function FeatureCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || paused) return undefined;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % SNIPPETS.length);
    }, 3800);
    return () => clearInterval(id);
  }, [prefersReduced, paused]);

  const current = SNIPPETS[index];

  return (
    <div
      className="hero-carousel on-dark"
      aria-label="Rusty command examples"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="hero-carousel-top">
        <span className="hero-carousel-label">{current.label}</span>
        <div className="hero-carousel-dots" role="tablist" aria-label="Snippet slides">
          {SNIPPETS.map((snippet, i) => (
            <button
              key={snippet.label}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show command ${i + 1}`}
              className={`hero-carousel-dot ${i === index ? 'hero-carousel-dot--active' : ''}`.trim()}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </div>

      <div className="hero-carousel-stage">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.cmd}
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: prefersReduced ? 0 : 0.35, ease: EXPO_EASE }}
          >
            <div className="hero-carousel-cmd">
              <span className="code-prompt">$ </span>
              {current.cmd}
            </div>
            <p className="hero-carousel-hint">{current.hint}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
