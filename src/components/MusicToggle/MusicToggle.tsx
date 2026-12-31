import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { musicManager } from '../../audio/musicManager';
import { celestialSfx } from '../../audio/celestialSfx';
import {
  BrassChimeGlyph,
  PianoMutedGlyph,
  PianoNoteGlyph,
  VolumeWaveGlyph,
} from '../Icons/LibraryGlyphs';
import type { SceneId } from '../StarField/StarField';
import './MusicToggle.css';

interface MusicToggleProps {
  scene: SceneId;
}

export function MusicToggle({ scene }: MusicToggleProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isPlaying, setIsPlaying] = useState(() => musicManager.isPlaying());
  const [sfxEnabled, setSfxEnabled] = useState(() => celestialSfx.isEnabled());
  const [hintDismissed, setHintDismissed] = useState(false);

  useEffect(() => {
    return musicManager.subscribe((playing) => {
      setIsPlaying(playing);
      if (playing) {
        setHintDismissed(true);
      }
    });
  }, []);

  const toggleMusic = async () => {
    celestialSfx.playToggleTick();
    await musicManager.toggle();
  };

  const toggleSfx = () => {
    const next = !sfxEnabled;
    celestialSfx.setEnabled(next);
    setSfxEnabled(next);
    if (next) {
      celestialSfx.playToggleTick();
    }
  };

  // Show gentle floating whisper hint pointing up at Soft Piano on Scene 1 while muted
  const showHint = scene === 'library' && !isPlaying && !hintDismissed;

  return (
    <div className="audio-dock">
      <div className="audio-controls" role="group" aria-label="Audio controls">
        <button
          type="button"
          className={`sfx-toggle ${sfxEnabled ? 'sfx-toggle--on' : ''}`}
          onClick={toggleSfx}
          aria-pressed={sfxEnabled}
          aria-label={sfxEnabled ? 'Mute subtle interaction chimes' : 'Enable subtle interaction chimes'}
          title={sfxEnabled ? 'Chimes on' : 'Chimes off'}
        >
          <BrassChimeGlyph size={15} muted={!sfxEnabled} />
        </button>

        <button
          type="button"
          className={`music-toggle ${isPlaying ? 'music-toggle--playing' : ''}`}
          onClick={toggleMusic}
          aria-pressed={isPlaying}
          aria-label={
            isPlaying ? 'Pause soft piano background music' : 'Play soft piano background music'
          }
          title={isPlaying ? 'Pause piano' : 'Play soft piano'}
        >
          <span className="music-toggle__icon" aria-hidden="true">
            {isPlaying ? <PianoNoteGlyph size={15} /> : <PianoMutedGlyph size={15} />}
          </span>
          <span className="music-toggle__bars" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="music-toggle__label">
            {isPlaying ? 'Piano On' : 'Soft Piano'}
          </span>
        </button>
      </div>

      {/* Gentle one-time phone & desktop audio hint pointing up at the Soft Piano button */}
      <AnimatePresence>
        {showHint && (
          <motion.button
            key="audio-hint"
            type="button"
            className="audio-hint"
            onClick={toggleMusic}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.55, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Tap to turn on soft piano music and remember to turn your volume up"
          >
            <span className="audio-hint__notch" aria-hidden="true" />
            <VolumeWaveGlyph size={13} className="audio-hint__icon" />
            <span>Volume up · tap for soft piano</span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
