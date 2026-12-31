import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import storybookBg from '../../assets/images/storybook-window.webp';
import { celestialSfx } from '../../audio/celestialSfx';
import { InkArrowRight, MemoryEtching } from '../Icons/LibraryGlyphs';
import { recipientContent } from '../../content/recipient';
import './MemoryScene.css';

interface MemorySceneProps {
  onContinue: () => void;
}

const BEAT_ETCHINGS: Array<'moon' | 'note' | 'quill' | 'spark'> = [
  'moon',
  'note',
  'quill',
  'spark',
];

export function MemoryScene({ onContinue }: MemorySceneProps) {
  const prefersReducedMotion = useReducedMotion();
  const copy = recipientContent.scenes.memory;
  const totalBeats = copy.beats.length;
  const [revealedCount, setRevealedCount] = useState(1);

  const allRevealed = revealedCount >= totalBeats;

  const revealNext = () => {
    celestialSfx.playPageTurn();
    setRevealedCount((prev) => Math.min(totalBeats, prev + 1));
  };

  return (
    <motion.section
      className="memory-scene"
      aria-label="How It All Began"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="memory-scene__backdrop" aria-hidden="true">
        <img src={storybookBg} alt="" className="memory-scene__image" />
        <div className="memory-scene__overlay" />
      </div>

      <div className="memory-scene__inner">
        <header className="memory-scene__header">
          <span className="eyebrow">{copy.eyebrow}</span>
          <h2 className="display-title memory-scene__heading">{copy.heading}</h2>
        </header>

        {/* Subtle two-stars-crossing-paths motif */}
        <div className="star-bridge" aria-hidden="true">
          <svg viewBox="0 0 600 68" className="star-bridge__svg" fill="none">
            <motion.path
              d="M72 44 C190 10, 410 10, 528 44"
              stroke="url(#bridgeGrad)"
              strokeWidth="1.5"
              strokeDasharray="4 6"
              initial={false}
              animate={{
                pathLength: allRevealed ? 1 : revealedCount / totalBeats,
                opacity: 0.35 + (revealedCount / totalBeats) * 0.65,
              }}
              transition={{ duration: prefersReducedMotion ? 0.05 : 0.85 }}
            />
            <defs>
              <linearGradient id="bridgeGrad" x1="72" y1="0" x2="528" y2="0">
                <stop offset="0%" stopColor="#a99bcf" />
                <stop offset="50%" stopColor="#e3cb98" />
                <stop offset="100%" stopColor="#a99bcf" />
              </linearGradient>
            </defs>
            <motion.circle
              cx={allRevealed ? 268 : 72 + (revealedCount - 1) * 44}
              cy={allRevealed ? 19 : 44 - (revealedCount - 1) * 6}
              r="5.5"
              fill="#f3e7ca"
              animate={{ scale: allRevealed ? [1, 1.35, 1] : 1 }}
              transition={{ duration: 2.2, repeat: allRevealed ? Infinity : 0 }}
            />
            <motion.circle
              cx={allRevealed ? 332 : 528 - (revealedCount - 1) * 44}
              cy={allRevealed ? 19 : 44 - (revealedCount - 1) * 6}
              r="5.5"
              fill="#cfc3ee"
              animate={{ scale: allRevealed ? [1, 1.35, 1] : 1 }}
              transition={{ duration: 2.2, delay: 0.5, repeat: allRevealed ? Infinity : 0 }}
            />
          </svg>
        </div>

        {/* Storybook Beats */}
        <ol className="story-sequence" aria-live="polite">
          {copy.beats.map((beat, idx) => {
            const isVisible = idx < revealedCount;
            if (!isVisible) return null;
            const kind = BEAT_ETCHINGS[idx] ?? 'spark';
            const isHighlight = 'isHighlight' in beat && beat.isHighlight;

            return (
              <motion.li
                key={beat.id}
                className={`story-beat ${isHighlight ? 'story-beat--highlight' : ''}`}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.985 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="story-beat__etching" aria-hidden="true">
                  <MemoryEtching kind={kind} />
                </div>
                <div className="story-beat__content">
                  <span className="story-beat__num">p. {beat.label}</span>
                  <p className="story-beat__text">{beat.text}</p>
                  <p className="story-beat__detail">{beat.detail}</p>
                </div>
              </motion.li>
            );
          })}
        </ol>

        {/* Closing line once all beats appear */}
        {allRevealed && (
          <motion.div
            className="memory-scene__epilogue"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2 }}
          >
            <span className="memory-scene__epilogue-rule" aria-hidden="true" />
            <p className="memory-scene__closing">{copy.closingLine}</p>
          </motion.div>
        )}

        {/* Interactive reveal control or Next Chapter */}
        <div className="memory-scene__actions">
          {!allRevealed ? (
            <>
              <button
                type="button"
                className="celestial-btn"
                onMouseEnter={() => celestialSfx.playHover()}
                onClick={revealNext}
              >
                <span>Turn the Page</span>
                <InkArrowRight size={15} />
              </button>
              <button
                type="button"
                className="memory-scene__skip"
                onClick={() => {
                  celestialSfx.playPageTurn();
                  setRevealedCount(totalBeats);
                }}
              >
                Reveal all pages
              </button>
            </>
          ) : (
            <button
              type="button"
              className="celestial-btn celestial-btn--warm"
              onMouseEnter={() => celestialSfx.playHover()}
              onClick={() => {
                celestialSfx.playPageTurn();
                onContinue();
              }}
            >
              <span>{copy.nextCta}</span>
              <InkArrowRight size={15} />
            </button>
          )}
        </div>
      </div>
    </motion.section>
  );
}
