import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import libraryBg from '../../assets/images/celestial-library-bg.webp';
import { celestialSfx } from '../../audio/celestialSfx';
import {
  InkArrowRight,
  LibraryStamp,
  PressedSprigEtching,
} from '../Icons/LibraryGlyphs';
import { letterContent } from '../../content/letter';
import { recipientContent } from '../../content/recipient';
import './LetterScene.css';

interface LetterSceneProps {
  onContinue: () => void;
  onReplayOpen?: () => void;
}

export function LetterScene({ onContinue, onReplayOpen }: LetterSceneProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const readingProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });
  const copy = recipientContent.scenes.letter;

  return (
    <motion.section
      className="letter-scene"
      aria-label="A Letter for Princess"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Subtle golden reading-progress hairline along the very top edge */}
      <motion.div
        className="letter-progress-rail"
        style={{ scaleX: readingProgress }}
        aria-hidden="true"
      />
      <div className="letter-scene__backdrop" aria-hidden="true">
        <img src={libraryBg} alt="" className="letter-scene__image" />
        <div className="letter-scene__wash" />
      </div>

      <div className="letter-scene__container">
        <motion.div
          className="letter-scene__header"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="eyebrow">{copy.eyebrow}</span>
        </motion.div>

        <div className="parchment-perspective">
        <motion.article
          className="parchment-sheet"
          initial={{ opacity: 0, rotateX: 28, scaleY: 0.72, y: 42 }}
          animate={{ opacity: 1, rotateX: 0, scaleY: 1, y: 0 }}
          transition={{ duration: 1.15, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Soft realistic folded-letter crease shadows fading as the paper flattens */}
          <motion.span
            className="parchment-fold-shadow parchment-fold-shadow--top"
            initial={{ opacity: 0.65 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 1.6, delay: 0.55, ease: 'easeOut' }}
            aria-hidden="true"
          />
          <motion.span
            className="parchment-fold-shadow parchment-fold-shadow--mid"
            initial={{ opacity: 0.5 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 1.8, delay: 0.65, ease: 'easeOut' }}
            aria-hidden="true"
          />

          {/* Interactive burgundy silk bookmark ribbon — drapes smoothly into place */}
          <motion.button
            type="button"
            className="parchment-ribbon"
            aria-label="Rustle bookmark ribbon"
            initial={{ y: -48, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 180, damping: 16, delay: 0.78 }}
            whileHover={{ y: 7, scaleY: 1.08 }}
            whileTap={{ y: 12, rotate: -3, scaleY: 1.12 }}
            onClick={() => celestialSfx.playPageTurn()}
          />

          {/* Interactive tilted antique ex-libris stamp — gently stamps itself onto the corner */}
          <motion.button
            type="button"
            className="parchment-stamp-wrap"
            aria-label="Press library stamp"
            initial={{ scale: 1.38, opacity: 0, rotate: 4 }}
            animate={{ scale: 1, opacity: 0.72, rotate: 9 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 1.12 }}
            whileHover={{ scale: 1.06, rotate: 6 }}
            whileTap={{ scale: 0.94, rotate: 11 }}
            onClick={() => celestialSfx.playToggleTick()}
          >
            <LibraryStamp labelTop="KEPT QUIETLY" labelMid="12 · 31" labelBot="FOR 2027" />
          </motion.button>

          {/* Decorative pressed border & corners */}
          <div className="parchment-sheet__frame" aria-hidden="true">
            <span className="corner-flourish corner-flourish--tl" />
            <span className="corner-flourish corner-flourish--tr" />
            <span className="corner-flourish corner-flourish--bl" />
            <span className="corner-flourish corner-flourish--br" />
          </div>

          {/* Pressed botanical sprig etching watermark */}
          <PressedSprigEtching className="parchment-sheet__sprig" />

          {/* Header Date & Crescent */}
          <header className="parchment-sheet__top">
            <div className="parchment-sheet__emblem" aria-hidden="true">
              <span className="parchment-sheet__rule" />
              <span className="parchment-sheet__emblem-mark">dec. 31</span>
              <span className="parchment-sheet__rule" />
            </div>
            <p className="parchment-sheet__date">{recipientContent.dateLabel}</p>
          </header>

          {/* Letter Salutation & Complete Verbatim Body */}
          <div className="parchment-sheet__body">
            <motion.h2
              className="parchment-sheet__salutation"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.32 }}
            >
              {letterContent.salutation}
            </motion.h2>

            <motion.p
              className="parchment-sheet__greeting"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.44 }}
            >
              {letterContent.openingGreeting}
            </motion.p>

            {letterContent.paragraphs.map((paragraph, index) => {
              const isShortEmphasis =
                paragraph.startsWith('And one more thing,');
              return (
                <motion.p
                  key={index}
                  className={`parchment-sheet__paragraph ${
                    isShortEmphasis ? 'parchment-sheet__paragraph--emphasis' : ''
                  }`}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{
                    duration: 0.72,
                    delay: index < 2 ? 0.12 + index * 0.08 : 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {paragraph}
                </motion.p>
              );
            })}

            <motion.div
              className="parchment-sheet__closing"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.85 }}
            >
              <p className="parchment-sheet__closing-heading">
                {letterContent.closingHeading}
              </p>
              <p className="parchment-sheet__signoff">{letterContent.signOff}</p>
              <p className="parchment-sheet__anon-sig">
                {letterContent.anonymousSignature}
              </p>
              <p className="parchment-sheet__heart" aria-label="Heart">
                {letterContent.closingHeart}
              </p>
            </motion.div>
          </div>
        </motion.article>
        </div>

        {/* Next Chapter Action */}
        <motion.div
          className="letter-scene__footer"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.75 }}
        >
          <p className="letter-scene__hint">
            There is more waiting above the bookshelves.
          </p>
          <button
            type="button"
            className="celestial-btn"
            onMouseEnter={() => celestialSfx.playHover()}
            onClick={() => {
              celestialSfx.playPageTurn();
              onContinue();
            }}
          >
            <span>{copy.nextCta}</span>
            <InkArrowRight size={15} />
          </button>
          {onReplayOpen && (
            <button
              type="button"
              className="letter-replay-link"
              onClick={() => {
                celestialSfx.playPageTurn();
                onReplayOpen();
              }}
            >
              Fold &amp; open the envelope again
            </button>
          )}
        </motion.div>
      </div>
    </motion.section>
  );
}
