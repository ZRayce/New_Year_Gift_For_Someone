import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import readingTableBg from '../../assets/images/reading-table-bg.webp';
import { celestialSfx } from '../../audio/celestialSfx';
import { recipientContent } from '../../content/recipient';
import { letterContent } from '../../content/letter';
import './DiscoveryScene.css';

interface DiscoverySceneProps {
  onOpened: () => void;
}

type Stage = 'idle' | 'opening' | 'cracked' | 'rising' | 'unfolding';

export function DiscoveryScene({ onOpened }: DiscoverySceneProps) {
  const [stage, setStage] = useState<Stage>('idle');
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const copy = recipientContent.scenes.discovery;

  const burstParticles = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => {
        const angle = (Math.PI * 2 * i) / 28 + (i % 3) * 0.12;
        const dist = 68 + (i % 6) * 32;
        return {
          id: i,
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist - 22,
          size: 2.6 + (i % 4) * 1.4,
          tone: i % 3 === 0 ? 'cream' : i % 2 === 0 ? 'gold' : 'lavender',
          delay: (i % 5) * 0.04,
        };
      }),
    []
  );

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  // Direct DOM transform avoids React re-renders per pointer move (silky 60fps!)
  const handleTiltMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (stage !== 'idle' || e.pointerType === 'touch' || !buttonRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    buttonRef.current.style.transform = `rotate(-1.1deg) rotateX(${(-ny * 10).toFixed(2)}deg) rotateY(${(nx * 12).toFixed(2)}deg)`;
  };

  const resetTilt = () => {
    if (buttonRef.current && stage === 'idle') {
      buttonRef.current.style.transform = '';
    }
  };

  const triggerOpen = () => {
    if (stage !== 'idle') return;
    resetTilt();
    celestialSfx.playWaxSealBreak();

    setStage('opening');
    timersRef.current.push(
      window.setTimeout(() => setStage('cracked'), 380),
      window.setTimeout(() => setStage('rising'), 920),
      window.setTimeout(() => setStage('unfolding'), 1680),
      window.setTimeout(() => onOpened(), 2620)
    );
  };

  const isStarted = stage !== 'idle';

  const stageLabel =
    stage === 'idle'
      ? copy.prompt
      : stage === 'opening' || stage === 'cracked'
        ? 'Breaking the seal...'
        : stage === 'rising'
          ? 'Slipping the letter free...'
          : copy.openingText;

  return (
    <motion.section
      className="discovery-scene"
      aria-label="The Discovery"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="discovery-scene__backdrop" aria-hidden="true">
        <img src={readingTableBg} alt="" className="discovery-scene__image" />
        <div className="discovery-scene__overlay" />
        <div className="discovery-scene__candle-halo" />
      </div>

      {/* Warm page-bloom veil just before transitioning into the full letter */}
      <motion.div
        className="letter-bloom-veil"
        aria-hidden="true"
        initial={false}
        animate={{ opacity: stage === 'unfolding' ? 0.22 : 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      />

      <div className="discovery-scene__inner">
        <motion.div
          className="eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: stage === 'rising' || stage === 'unfolding' ? 0 : isStarted ? 0.55 : 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08 }}
        >
          {copy.eyebrow}
        </motion.div>

        <motion.h2
          className="display-title discovery-scene__heading"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: stage === 'rising' || stage === 'unfolding' ? 0 : isStarted ? 0.45 : 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.14 }}
        >
          {copy.heading}
        </motion.h2>

        {/* Interactive Enchanted Folio & Wax-Sealed Envelope with subtle 3D tilt */}
        <motion.div
          className="artifact-stage"
          onPointerMove={handleTiltMove}
          onPointerLeave={resetTilt}
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
        >
          <button
            ref={buttonRef}
            type="button"
            className={`folio-button folio-button--${stage}`}
            onMouseEnter={() => {
              if (!isStarted) celestialSfx.playHover();
            }}
            onClick={triggerOpen}
            disabled={isStarted}
            aria-label={copy.prompt}
          >
            {/* Ambient warm light beneath */}
            <span className="folio-aura" aria-hidden="true" />

            {/* Open Leather Folio Backing */}
            <span className="folio-book" aria-hidden="true">
              <span className="folio-book__wing folio-book__wing--left" />
              <span className="folio-book__wing folio-book__wing--right" />
              <span className="folio-book__spine" />
            </span>

            {/* Parchment Envelope */}
            <span className="envelope" aria-hidden="true">
              {/* Warm golden light spilling up out of the open pocket */}
              <span className="envelope__light-spill" />

              {/* Rising real-looking parchment letter peeking "To Princess," */}
              <span className="envelope__letter-slip">
                <span className="envelope__slip-crease envelope__slip-crease--top" />
                <span className="envelope__slip-date">dec. 31</span>
                <span className="envelope__slip-salutation">
                  {letterContent.salutation}
                </span>
                <span className="envelope__slip-line" />
                <span className="envelope__slip-line envelope__slip-line--med" />
                <span className="envelope__slip-line envelope__slip-line--short" />
                <span className="envelope__slip-crease envelope__slip-crease--bot" />
              </span>

              {/* Envelope body & corner gold flourishes */}
              <span className="envelope__back" />
              <span className="envelope__front" />
              <span className="envelope__border" />

              {/* Animated upper triangular flap */}
              <span className="envelope__flap">
                <span className="envelope__flap-inner" />
              </span>

              {/* Shockwave ring when wax cracks */}
              {isStarted && (
                <motion.span
                  className="seal-shockwave"
                  initial={{ scale: 0.4, opacity: 0.9 }}
                  animate={{ scale: 3.1, opacity: 0 }}
                  transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                />
              )}

              {/* Wax Seal (presses in, splits cleanly into two tumbling halves) */}
              <span className={`wax-seal wax-seal--${stage}`}>
                <span className="wax-seal__half wax-seal__half--left">
                  <svg viewBox="0 0 64 64" width="64" height="64">
                    <defs>
                      <radialGradient id="waxGradL" cx="35%" cy="32%" r="70%">
                        <stop offset="0%" stopColor="#a64a60" />
                        <stop offset="55%" stopColor="#722639" />
                        <stop offset="100%" stopColor="#421220" />
                      </radialGradient>
                    </defs>
                    <path
                      d="M32 4 C20 3, 12 9, 8 18 C3 26, 4 38, 10 47 C15 56, 24 61, 32 60 L30 42 L34 32 L29 19 Z"
                      fill="url(#waxGradL)"
                      stroke="#310d17"
                      strokeWidth="0.8"
                    />
                    <path
                      d="M32 10 A22 22 0 0 0 32 54"
                      fill="none"
                      stroke="#e3cb98"
                      strokeWidth="0.9"
                      opacity="0.62"
                    />
                    <path
                      d="M32 19 L29 29 L19 32 L29 35 L32 45"
                      fill="none"
                      stroke="#f0dbaa"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="wax-seal__half wax-seal__half--right">
                  <svg viewBox="0 0 64 64" width="64" height="64">
                    <defs>
                      <radialGradient id="waxGradR" cx="35%" cy="32%" r="70%">
                        <stop offset="0%" stopColor="#9c4258" />
                        <stop offset="58%" stopColor="#6a2234" />
                        <stop offset="100%" stopColor="#3c101d" />
                      </radialGradient>
                    </defs>
                    <path
                      d="M32 4 C44 4, 52 10, 56 19 C61 28, 60 40, 53 49 C47 57, 39 61, 32 60 L30 42 L34 32 L29 19 Z"
                      fill="url(#waxGradR)"
                      stroke="#310d17"
                      strokeWidth="0.8"
                    />
                    <path
                      d="M32 10 A22 22 0 0 1 32 54"
                      fill="none"
                      stroke="#e3cb98"
                      strokeWidth="0.9"
                      opacity="0.62"
                    />
                    <path
                      d="M32 19 L35 29 L45 32 L35 35 L32 45"
                      fill="none"
                      stroke="#f0dbaa"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="wax-seal__gleam" />
              </span>
            </span>

            {/* Golden, Cream & Lavender Particle Burst */}
            {isStarted && (
              <span className="seal-burst" aria-hidden="true">
                {burstParticles.map((p) => (
                  <motion.span
                    key={p.id}
                    className={`seal-burst__dot seal-burst__dot--${p.tone}`}
                    style={{ width: p.size, height: p.size }}
                    initial={{ x: 0, y: 0, opacity: 0, scale: 0.35 }}
                    animate={{
                      x: p.x,
                      y: p.y,
                      opacity: [0, 1, 0.88, 0],
                      scale: [0.35, 1.35, 0.9, 0.1],
                    }}
                    transition={{
                      duration: 1.55,
                      delay: p.delay,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  />
                ))}
              </span>
            )}
          </button>
        </motion.div>

        <motion.p
          className="discovery-scene__prompt"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.72 }}
          aria-live="polite"
        >
          <span className={isStarted ? 'discovery-scene__opening' : ''}>
            {stageLabel}
          </span>
        </motion.p>
      </div>
    </motion.section>
  );
}
