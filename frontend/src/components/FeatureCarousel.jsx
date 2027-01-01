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
    <>
      <style href="rusty-feature-carousel" precedence="default">{STYLES}</style>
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
    </>
  );
}

const STYLES = `
/* Hero Feature Carousel (frosted card) */
.hero-carousel {
  width: min(26rem, 40vw);
  background: rgba(26, 14, 6, 0.86);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: var(--radius-card);
  padding: 1.15rem 1.25rem;
  color: var(--white);
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  flex-shrink: 0;
}

@media (max-width: 768px) {
  .hero-carousel {
    display: none;
  }
}

.hero-carousel-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.hero-carousel-label {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.16em;
  color: var(--brand-light);
}

.hero-carousel-dots {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}

.hero-carousel-dot {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.3);
  transition: width 260ms cubic-bezier(0.16, 1, 0.3, 1), background-color 220ms ease;
}

.hero-carousel-dot--active {
  width: 1.35rem;
  border-radius: var(--radius-pill);
  background: var(--brand-light);
}

.hero-carousel-stage {
  min-height: 3.6rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.45rem;
}

.hero-carousel-cmd {
  font-family: var(--font-mono);
  font-size: 0.875rem;
  line-height: 1.45;
  color: var(--white);
  overflow-wrap: anywhere;
}

.hero-carousel-hint {
  font-size: 0.8125rem;
  color: rgba(255, 255, 255, 0.74);
  line-height: 1.35;
}
`;
