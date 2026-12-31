import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import libraryBg from '../../assets/images/celestial-library-bg.webp';
import { celestialSfx } from '../../audio/celestialSfx';
import { musicManager } from '../../audio/musicManager';
import {
  InkArrowRight,
  PianoNoteGlyph,
  VolumeWaveGlyph,
} from '../Icons/LibraryGlyphs';
import { recipientContent } from '../../content/recipient';
import './LibraryScene.css';

interface LibrarySceneProps {
  onEnter: () => void;
}

// Soft candle-glow bokeh drifting subtly inside the painted library alcoves
const CANDLE_ORBS = [
  { id: 'c1', x: '17%', y: '34%', size: 120, delay: 0, dur: 8.4 },
  { id: 'c2', x: '83%', y: '38%', size: 110, delay: 1.9, dur: 9.2 },
  { id: 'c3', x: '24%', y: '62%', size: 95, delay: 3.1, dur: 10.1 },
  { id: 'c4', x: '77%', y: '60%', size: 100, delay: 2.2, dur: 9.6 },
] as const;

export function LibraryScene({ onEnter }: LibrarySceneProps) {
  const prefersReducedMotion = useReducedMotion();
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [musicOn, setMusicOn] = useState(() => musicManager.isPlaying());
  const copy = recipientContent.scenes.library;

  useEffect(() => {
    return musicManager.subscribe(setMusicOn);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || window.matchMedia('(pointer: coarse)').matches) return;
    const onMove = (e: PointerEvent) => {
      const x = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 14;
      const y = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 10;
      setParallax({ x, y });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [prefersReducedMotion]);

  return (
    <motion.section
      className="library-scene"
      aria-label="The Celestial Library"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Full-bleed hand-painted library with gentle breathing parallax */}
      <div className="library-scene__backdrop" aria-hidden="true">
        <img
          src={libraryBg}
          alt=""
          decoding="async"
          fetchPriority="high"
          className="library-scene__image"
          style={
            prefersReducedMotion
              ? undefined
              : {
                  transform: `scale(1.06) translate3d(${(-parallax.x * 0.65).toFixed(2)}px, ${(-parallax.y * 0.65).toFixed(2)}px, 0)`,
                }
          }
        />
        <div className="library-scene__moonlight" />
        <div className="library-scene__vignette" />
        <div className="library-scene__lectern-glow" />

        {/* Subtle warm candlelight bokeh blending with the painting's alcoves */}
        {CANDLE_ORBS.map((orb) => (
          <motion.span
            key={orb.id}
            className="candle-orb"
            style={{
              left: orb.x,
              top: orb.y,
              width: orb.size,
              height: orb.size,
            }}
            animate={
              prefersReducedMotion
                ? undefined
                : { opacity: [0.24, 0.5, 0.28, 0.44, 0.24], y: [0, -8, 2, -5, 0] }
            }
            transition={{
              duration: orb.dur,
              delay: orb.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Centered Editorial Title & Entry */}
      <div className="library-scene__content">
        <motion.div
          className="eyebrow"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          {copy.eyebrow}
        </motion.div>

        <motion.h1
          className="display-title library-scene__heading"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.05, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
          {copy.heading}
        </motion.h1>

        <motion.p
          className="library-scene__subtitle"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.7 }}
        >
          {copy.subtitle}
        </motion.p>

        <motion.div
          className="library-scene__divider"
          initial={{ opacity: 0, scaleX: 0.55 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.85, delay: 0.9 }}
          aria-hidden="true"
        >
          <span className="ornament-rule__line" />
          <span className="library-scene__diamond" />
          <span className="ornament-rule__line" />
        </motion.div>

        <motion.div
          className="library-scene__cta-stack"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 1.08 }}
        >
          <button
            type="button"
            className="celestial-btn library-scene__cta"
            onMouseEnter={() => celestialSfx.playHover()}
            onClick={() => {
              celestialSfx.playEnterLibrary();
              onEnter();
            }}
          >
            <span>{copy.cta}</span>
            <InkArrowRight size={15} />
          </button>

          {/* Easy thumb-zone volume & soft piano button for phone users */}
          <button
            type="button"
            className={`library-sound-nudge ${musicOn ? 'library-sound-nudge--on' : ''}`}
            onClick={async () => {
              celestialSfx.playToggleTick();
              await musicManager.toggle();
            }}
            aria-pressed={musicOn}
          >
            {musicOn ? <PianoNoteGlyph size={14} /> : <VolumeWaveGlyph size={14} />}
            <span>
              {musicOn
                ? 'Soft piano is playing · turn volume up to enjoy'
                : 'Best with sound · turn volume up & play piano'}
            </span>
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
}
