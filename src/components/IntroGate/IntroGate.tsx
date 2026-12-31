import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { celestialSfx } from '../../audio/celestialSfx';
import { musicManager } from '../../audio/musicManager';
import { InkArrowRight, PianoNoteGlyph, VolumeWaveGlyph } from '../Icons/LibraryGlyphs';
import { recipientContent } from '../../content/recipient';
import './IntroGate.css';

interface IntroGateProps {
  onComplete: () => void;
}

type GatePhase = 'rotate' | 'intro' | 'done';

function shouldAskToRotate(): boolean {
  if (typeof window === 'undefined') return false;
  return window.innerWidth < 768 && window.innerHeight > window.innerWidth;
}

const INTRO_MOTES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: `${7 + ((i * 53) % 86)}%`,
  top: `${14 + ((i * 37) % 74)}%`,
  size: (i % 3) * 1.15 + 1.8,
  delay: (i % 6) * 0.42,
  dur: 5.2 + (i % 4) * 1.1,
}));

const DEGREE_TICKS = Array.from({ length: 24 }, (_, i) => {
  const angle = (i * 360) / 24;
  const rad = (angle * Math.PI) / 180;
  const isCardinal = i % 6 === 0;
  const rInner = isCardinal ? 131 : 135;
  const rOuter = 143;
  return {
    id: i,
    x1: 180 + Math.cos(rad) * rInner,
    y1: 180 + Math.sin(rad) * rInner,
    x2: 180 + Math.cos(rad) * rOuter,
    y2: 180 + Math.sin(rad) * rOuter,
    isCardinal,
  };
});

export function IntroGate({ onComplete }: IntroGateProps) {
  const [phase, setPhase] = useState<GatePhase>(() =>
    shouldAskToRotate() ? 'rotate' : 'intro'
  );
  // 0=starlight, 1=astrolabe draws, 2=title & interactive Open buttons, 3=doors open
  const [beat, setBeat] = useState(0);
  const [doorsOpen, setDoorsOpen] = useState(false);
  const finishTimerRef = useRef<number | null>(null);
  const motes = useMemo(() => INTRO_MOTES, []);

  // Auto-proceed from rotate prompt to intro when phone rotates to landscape
  useEffect(() => {
    if (phase !== 'rotate') return;
    const handleResize = () => {
      if (!shouldAskToRotate()) {
        setPhase('intro');
      }
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, [phase]);

  // Always play the full slow, unhurried opening title choreography!
  useEffect(() => {
    if (phase !== 'intro') return;

    const timers = [
      window.setTimeout(() => setBeat(1), 900),  // brass astrolabe & crescent draw
      window.setTimeout(() => setBeat(2), 2600), // title, whisper & interactive CTA appear
    ];

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [phase]);

  useEffect(() => {
    return () => {
      if (finishTimerRef.current !== null) {
        window.clearTimeout(finishTimerRef.current);
      }
    };
  }, []);

  const openLibraryDoors = async (withMusic: boolean) => {
    if (doorsOpen) return;
    setDoorsOpen(true);
    setBeat(3);
    celestialSfx.playEnterLibrary();

    if (withMusic) {
      musicManager.start().catch(() => {});
    }

    finishTimerRef.current = window.setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 2450);
  };

  const continuePortrait = () => {
    celestialSfx.playPageTurn();
    setPhase('intro');
  };

  return (
    <AnimatePresence>
      {phase === 'rotate' && (
        <motion.div
          key="rotate-overlay"
          className="intro-gate intro-gate--rotate"
          role="dialog"
          aria-modal="true"
          aria-label="Rotate phone for best experience"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="rotate-card">
            <span className="eyebrow">Before we begin</span>

            <div className="rotate-glyph" aria-hidden="true">
              <svg viewBox="0 0 96 96" width="84" height="84" fill="none">
                <circle
                  cx="48"
                  cy="48"
                  r="40"
                  stroke="rgba(201, 173, 121, 0.24)"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                />
                <path
                  d="M66 22 A30 30 0 0 1 76 52"
                  stroke="#e3cb98"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  opacity="0.76"
                />
                <path
                  d="M73 48.5L76.3 53.2L79.8 48.8"
                  stroke="#e3cb98"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.76"
                />
              </svg>

              <motion.div
                className="rotate-phone-icon"
                animate={{ rotate: [0, 0, 90, 90, 0] }}
                transition={{
                  duration: 3.6,
                  times: [0, 0.2, 0.5, 0.82, 1],
                  repeat: Infinity,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <svg viewBox="0 0 36 56" width="32" height="50" fill="none">
                  <rect
                    x="3"
                    y="3"
                    width="30"
                    height="50"
                    rx="5"
                    stroke="#e3cb98"
                    strokeWidth="1.45"
                    fill="rgba(23, 21, 46, 0.88)"
                  />
                  <line
                    x1="14"
                    y1="8.5"
                    x2="22"
                    y2="8.5"
                    stroke="#c9ad79"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    opacity="0.72"
                  />
                  <circle cx="18" cy="46.5" r="1.5" fill="#c9ad79" opacity="0.78" />
                  <circle cx="18" cy="27" r="1.4" fill="#f5eee0" opacity="0.75" />
                </svg>
              </motion.div>
            </div>

            <h1 className="display-title rotate-card__title">
              Turn your phone sideways
            </h1>
            <p className="rotate-card__text">
              This little library looks best in landscape mode.
            </p>
            <p className="rotate-card__sound-note">
              <VolumeWaveGlyph size={14} className="rotate-card__sound-icon" />
              <span>Turn your volume up a little for soft piano</span>
            </p>

            <button
              type="button"
              className="rotate-card__continue"
              onClick={continuePortrait}
            >
              Continue in portrait anyway
            </button>
          </div>
        </motion.div>
      )}

      {phase === 'intro' && (
        <motion.div
          key="intro-overlay"
          className="intro-gate intro-gate--cinema"
          aria-label="Opening A Letter Across the Stars"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Antique midnight-navy double doors with brass filigree parting over 2.4s */}
          <motion.div
            className="intro-door intro-door--left"
            initial={{ x: '0%' }}
            animate={{ x: doorsOpen ? '-103%' : '0%' }}
            transition={{ duration: 2.35, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          >
            <div className="intro-door__panel" />
            <div className="intro-door__filigree" />
          </motion.div>
          <motion.div
            className="intro-door intro-door--right"
            initial={{ x: '0%' }}
            animate={{ x: doorsOpen ? '103%' : '0%' }}
            transition={{ duration: 2.35, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          >
            <div className="intro-door__panel" />
            <div className="intro-door__filigree" />
          </motion.div>

          {/* Drifting golden dust motes floating across the closed doors */}
          <motion.div
            className="intro-motes"
            animate={{ opacity: doorsOpen ? 0 : 1 }}
            transition={{ duration: 1.2 }}
            aria-hidden="true"
          >
            {motes.map((m) => (
              <motion.span
                key={m.id}
                className="intro-mote"
                style={{
                  left: m.left,
                  top: m.top,
                  width: m.size,
                  height: m.size,
                }}
                animate={{
                  y: [0, -24, -44],
                  opacity: [0, 0.6, 0],
                }}
                transition={{
                  duration: m.dur,
                  delay: m.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </motion.div>

          {/* Warm vertical golden light seam blooming as doors swing open */}
          <motion.div
            className="intro-seam-glow"
            initial={{ opacity: 0, scaleY: 0.1 }}
            animate={{
              opacity: doorsOpen ? [0.95, 0.68, 0] : beat >= 1 ? 0.32 : 0,
              scaleY: beat >= 1 ? 1 : 0.1,
            }}
            transition={{ duration: doorsOpen ? 2.1 : 2.0, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          />

          {/* Center Opening Title Plate & Slowly Orbiting Brass Astrolabe */}
          <motion.div
            className="intro-center"
            animate={{
              scale: doorsOpen ? 1.07 : 1,
              opacity: doorsOpen ? 0 : 1,
            }}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Opening pinpoint North Star */}
            <motion.div
              className="intro-north-star"
              initial={{ opacity: 0, scale: 0.35 }}
              animate={{
                opacity: beat === 0 ? [0, 1, 0.85] : 0.22,
                scale: beat === 0 ? [0.35, 1.2, 0.95] : 0.7,
              }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden="true"
            />

            {/* Hand-inked celestial astrolabe wrapped in a CSS-centered frame so rotation stays dead-center */}
            <div className="intro-astrolabe-frame" aria-hidden="true">
            <motion.svg
              className="intro-astrolabe"
              viewBox="0 0 360 360"
              fill="none"
              animate={{ rotate: beat >= 1 ? 18 : 0 }}
              transition={{ duration: 16, ease: 'linear', repeat: Infinity, repeatType: 'reverse' }}
            >
              <motion.circle
                cx="180"
                cy="180"
                r="142"
                stroke="rgba(201, 173, 121, 0.42)"
                strokeWidth="1.05"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: beat >= 1 ? 1 : 0, opacity: beat >= 1 ? 1 : 0 }}
                transition={{ duration: 2.3, ease: [0.22, 1, 0.36, 1] }}
              />

              {DEGREE_TICKS.map((tick) => (
                <motion.line
                  key={tick.id}
                  x1={tick.x1}
                  y1={tick.y1}
                  x2={tick.x2}
                  y2={tick.y2}
                  stroke={
                    tick.isCardinal
                      ? 'rgba(227, 203, 152, 0.68)'
                      : 'rgba(201, 173, 121, 0.28)'
                  }
                  strokeWidth={tick.isCardinal ? 1.2 : 0.8}
                  strokeLinecap="round"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: beat >= 1 ? 1 : 0 }}
                  transition={{ duration: 0.6, delay: tick.id * 0.04 }}
                />
              ))}

              <motion.circle
                cx="180"
                cy="180"
                r="116"
                stroke="rgba(227, 203, 152, 0.26)"
                strokeWidth="0.9"
                strokeDasharray="3 8"
                initial={{ opacity: 0, rotate: -10 }}
                animate={{ opacity: beat >= 1 ? 0.95 : 0, rotate: 36 }}
                transition={{ duration: 18, ease: 'linear', repeat: Infinity }}
                style={{ transformOrigin: '180px 180px' }}
              />

              <motion.ellipse
                cx="180"
                cy="180"
                rx="142"
                ry="48"
                stroke="rgba(169, 155, 207, 0.32)"
                strokeWidth="0.9"
                transform="rotate(-22 180 180)"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: beat >= 1 ? 1 : 0, opacity: beat >= 1 ? 0.92 : 0 }}
                transition={{ duration: 2.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              />

              <motion.ellipse
                cx="180"
                cy="180"
                rx="142"
                ry="48"
                stroke="rgba(201, 173, 121, 0.2)"
                strokeWidth="0.75"
                transform="rotate(24 180 180)"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: beat >= 1 ? 1 : 0, opacity: beat >= 1 ? 0.85 : 0 }}
                transition={{ duration: 2.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              />

              <motion.path
                d="M180 28 A9 9 0 1 0 187 42 A7 7 0 0 1 180 28 Z"
                fill="#e4cc9a"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: beat >= 1 ? 0.94 : 0, scale: beat >= 1 ? 1 : 0.6 }}
                transition={{ duration: 1.0, delay: 0.55 }}
                style={{ transformOrigin: '180px 36px' }}
              />

              <motion.circle
                cx="314"
                cy="132"
                r="2.4"
                fill="#f5eee0"
                initial={{ opacity: 0 }}
                animate={{ opacity: beat >= 1 ? [0.4, 1, 0.55, 1] : 0 }}
                transition={{ duration: 3.2, repeat: Infinity }}
              />
              <motion.circle
                cx="48"
                cy="232"
                r="2.1"
                fill="#d4c9f0"
                initial={{ opacity: 0 }}
                animate={{ opacity: beat >= 1 ? [0.35, 0.95, 0.45, 0.9] : 0 }}
                transition={{ duration: 3.6, delay: 0.4, repeat: Infinity }}
              />
            </motion.svg>
            </div>

            <motion.p
              className="intro-kicker"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: beat >= 1 ? 0.92 : 0, y: beat >= 1 ? 0 : 10 }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              A New Year&apos;s Keepsake
            </motion.p>

            <motion.h1
              className="intro-title"
              initial={{ opacity: 0, y: 16, letterSpacing: '0.09em' }}
              animate={{
                opacity: beat >= 2 ? 1 : 0,
                y: beat >= 2 ? 0 : 16,
                letterSpacing: beat >= 2 ? '0.02em' : '0.09em',
              }}
              transition={{ duration: 1.65, ease: [0.22, 1, 0.36, 1] }}
            >
              {recipientContent.projectTitle}
            </motion.h1>

            <motion.span
              className="intro-rule"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: beat >= 2 ? 1 : 0, opacity: beat >= 2 ? 0.88 : 0 }}
              transition={{ duration: 1.35, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden="true"
            />

            <motion.p
              className="intro-whisper"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: beat >= 2 ? 0.92 : 0, y: beat >= 2 ? 0 : 8 }}
              transition={{ duration: 1.2, delay: 0.4 }}
            >
              Prepared quietly for New Year 2027
            </motion.p>

            {/* Interactive Door Opener: unlocks soft piano smoothly on tap */}
            <motion.div
              className="intro-actions"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: beat >= 2 ? 1 : 0, y: beat >= 2 ? 0 : 14 }}
              transition={{ duration: 1.1, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
              style={{ pointerEvents: beat >= 2 && !doorsOpen ? 'auto' : 'none' }}
            >
              <button
                type="button"
                className="celestial-btn intro-open-btn"
                onClick={() => openLibraryDoors(true)}
              >
                <PianoNoteGlyph size={14} />
                <span>Open with Soft Piano</span>
                <InkArrowRight size={14} />
              </button>

              <button
                type="button"
                className="intro-quiet-link"
                onClick={() => openLibraryDoors(false)}
              >
                Open quietly instead
              </button>
            </motion.div>

            <motion.p
              className="intro-sound-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: beat >= 2 ? 0.78 : 0 }}
              transition={{ duration: 1.0, delay: 1.1 }}
            >
              <VolumeWaveGlyph size={13} />
              <span>Turn your phone volume up gently</span>
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
