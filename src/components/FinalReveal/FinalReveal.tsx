import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import warmLibraryBg from '../../assets/images/warm-library-finale.webp';
import { celestialSfx } from '../../audio/celestialSfx';
import {
  LibraryStamp,
  OpenFolioGlyph,
  ReturnInkGlyph,
} from '../Icons/LibraryGlyphs';
import { recipientContent } from '../../content/recipient';
import './FinalReveal.css';

interface FinalRevealProps {
  onRestart: () => void;
  onRereadLetter: () => void;
}

const FINALE_EMBERS = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${12 + ((i * 61) % 76)}%`,
  delay: (i % 5) * 0.65,
  dur: 4.8 + (i % 4) * 1.1,
  size: 2.5 + (i % 3) * 1.3,
}));

export function FinalReveal({ onRestart, onRereadLetter }: FinalRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isRevealed, setIsRevealed] = useState(false);
  const copy = recipientContent.scenes.finale;

  return (
    <motion.section
      className="finale-scene"
      aria-label="The Final Page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="finale-scene__backdrop" aria-hidden="true">
        <img src={warmLibraryBg} alt="" className="finale-scene__image" />
        <div className="finale-scene__warm-overlay" />
        <div
          className={`finale-scene__dawn-glow ${
            isRevealed ? 'finale-scene__dawn-glow--bloom' : ''
          }`}
        />
        {isRevealed &&
          FINALE_EMBERS.map((e) => (
            <motion.span
              key={e.id}
              className="finale-ember"
              style={{
                left: e.left,
                width: e.size,
                height: e.size,
              }}
              initial={{ y: '86vh', opacity: 0 }}
              animate={{ y: '8vh', opacity: [0, 0.72, 0.45, 0] }}
              transition={{
                duration: e.dur,
                delay: e.delay,
                repeat: Infinity,
                ease: 'easeOut',
              }}
            />
          ))}
      </div>

      <div className="finale-scene__inner">
        <div className="finale-scene__lead">
        <motion.div
          className="eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          {copy.eyebrow}
        </motion.div>

        <motion.h2
          className="display-title finale-scene__heading"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
        >
          {copy.heading}
        </motion.h2>

        <motion.div
          className="finale-scene__messages"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45 }}
        >
          {copy.paragraphs.map((p, i) => (
            <p key={i} className="finale-scene__paragraph">
              {p}
            </p>
          ))}
        </motion.div>
        </div>

        <div className="finale-scene__reveal-col">
        {/* Interactive Final Keepsake Book / Signature Reveal */}
        <motion.div
          className="signature-card-stage"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.65 }}
        >
          {!isRevealed ? (
            <button
              type="button"
              className="final-seal-card"
              onMouseEnter={() => celestialSfx.playHover()}
              onClick={() => {
                celestialSfx.playSignatureReveal();
                setIsRevealed(true);
              }}
              aria-label="Open the final page to reveal who wrote this letter"
            >
              <span className="final-seal-card__ribbon" aria-hidden="true" />
              <span className="final-seal-card__seal" aria-hidden="true">
                ✦
              </span>
              <span className="final-seal-card__title">{copy.revealPrompt}</span>
              <span className="final-seal-card__hint">{copy.revealHint}</span>
            </button>
          ) : (
            <motion.div
              className="signature-parchment"
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.93, rotateX: 12 }
              }
              animate={{ opacity: 1, scale: 1, rotateX: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              aria-live="polite"
            >
              <span className="signature-parchment__corner signature-parchment__corner--tl" aria-hidden="true" />
              <span className="signature-parchment__corner signature-parchment__corner--tr" aria-hidden="true" />
              <span className="signature-parchment__corner signature-parchment__corner--bl" aria-hidden="true" />
              <span className="signature-parchment__corner signature-parchment__corner--br" aria-hidden="true" />
              <motion.button
                type="button"
                className="signature-stamp-wrap"
                aria-label="Press keepsake stamp"
                whileHover={{ scale: 0.78, rotate: -6 }}
                whileTap={{ scale: 0.66, rotate: -13 }}
                onClick={() => celestialSfx.playToggleTick()}
              >
                <LibraryStamp labelTop="KEPT FOR" labelMid="2027" labelBot="NEW YEAR" />
              </motion.button>

              <motion.p
                className="signature-parchment__prefix"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
              >
                {copy.signaturePrefix}
              </motion.p>

              {/* Fountain-pen ink-writing reveal of sender name */}
              <div className="signature-write-wrap">
                <motion.span
                  className="signature-handwritten"
                  initial={
                    prefersReducedMotion
                      ? { clipPath: 'inset(-24% -8% -34% -8%)', opacity: 1 }
                      : { clipPath: 'inset(-24% 100% -34% -8%)', opacity: 1 }
                  }
                  animate={{ clipPath: 'inset(-24% -8% -34% -8%)', opacity: 1 }}
                  transition={{
                    duration: prefersReducedMotion ? 0.05 : 2.1,
                    delay: prefersReducedMotion ? 0 : 0.45,
                    ease: [0.35, 0.08, 0.25, 1],
                  }}
                >
                  {recipientContent.senderName}
                </motion.span>

                {/* Glowing fountain-pen nib spark gently bobbing like handwriting */}
                {!prefersReducedMotion && (
                  <motion.span
                    className="signature-nib-spark"
                    aria-hidden="true"
                    initial={{ left: '6%', top: '48%', opacity: 0 }}
                    animate={{
                      left: ['6%', '22%', '40%', '58%', '76%', '92%'],
                      top: ['52%', '40%', '58%', '44%', '50%', '46%'],
                      opacity: [0, 1, 1, 1, 1, 0],
                    }}
                    transition={{
                      duration: 2.1,
                      delay: 0.45,
                      ease: [0.35, 0.08, 0.25, 1],
                    }}
                  />
                )}

                {/* Delicate hand-drawn ink flourish underline */}
                <svg
                  className="signature-flourish"
                  viewBox="0 0 260 22"
                  fill="none"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M18 14 C74 4, 178 4, 244 13"
                    stroke="#8f6d37"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.72 }}
                    transition={{ duration: 0.9, delay: 2.35, ease: 'easeOut' }}
                  />
                </svg>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Post-reveal reflection & final blessing */}
        {isRevealed && (
          <motion.div
            className="finale-scene__afterword"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: prefersReducedMotion ? 0.1 : 2.7 }}
          >
            <p className="finale-scene__reflection">{copy.reflection}</p>
            <p className="finale-scene__blessing">{copy.finalBlessing}</p>

            <div className="finale-scene__links">
              <button
                type="button"
                className="celestial-btn celestial-btn--ghost"
                onMouseEnter={() => celestialSfx.playHover()}
                onClick={() => {
                  celestialSfx.playPageTurn();
                  onRereadLetter();
                }}
              >
                <OpenFolioGlyph size={14} />
                <span>{copy.rereadCta}</span>
              </button>
              <button
                type="button"
                className="celestial-btn celestial-btn--ghost"
                onMouseEnter={() => celestialSfx.playHover()}
                onClick={() => {
                  celestialSfx.playPageTurn();
                  onRestart();
                }}
              >
                <ReturnInkGlyph size={14} />
                <span>{copy.revisitCta}</span>
              </button>
            </div>
          </motion.div>
        )}
        </div>
      </div>
    </motion.section>
  );
}
