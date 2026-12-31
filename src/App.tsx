import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { StarField, type SceneId } from './components/StarField/StarField';
import { IntroGate } from './components/IntroGate/IntroGate';
import { MusicToggle } from './components/MusicToggle/MusicToggle';
import { SceneNav } from './components/SceneNav/SceneNav';
import { LibraryScene } from './components/LibraryScene/LibraryScene';
import { DiscoveryScene } from './components/DiscoveryScene/DiscoveryScene';
import { LetterScene } from './components/LetterScene/LetterScene';
import { WishesScene } from './components/WishesScene/WishesScene';
import { MemoryScene } from './components/MemoryScene/MemoryScene';
import { FinalReveal } from './components/FinalReveal/FinalReveal';

const SCENE_ORDER: SceneId[] = [
  'library',
  'discovery',
  'letter',
  'wishes',
  'memory',
  'finale',
];

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [scene, setScene] = useState<SceneId>('library');
  const [unlockedIndex, setUnlockedIndex] = useState(0);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  const goToScene = useCallback((next: SceneId) => {
    const nextIdx = SCENE_ORDER.indexOf(next);
    setScene(next);
    setUnlockedIndex((prev) => Math.max(prev, nextIdx));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Gentle Left/Right arrow navigation between already-unlocked chapters
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      const idx = SCENE_ORDER.indexOf(scene);
      if (e.key === 'ArrowRight' && idx < unlockedIndex) {
        goToScene(SCENE_ORDER[idx + 1]);
      } else if (e.key === 'ArrowLeft' && idx > 0) {
        goToScene(SCENE_ORDER[idx - 1]);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [scene, unlockedIndex, goToScene]);

  return (
    <div className="app-shell">
      <StarField scene={scene} />

      {!introDone && <IntroGate onComplete={handleIntroComplete} />}

      {introDone && scene !== 'library' && (
        <div className="top-chrome-scrim" aria-hidden="true" />
      )}
      {introDone && (
        <>
          <SceneNav
            currentScene={scene}
            unlockedIndex={unlockedIndex}
            onSelect={goToScene}
          />
          <MusicToggle scene={scene} />
        </>
      )}

      <main className="scene-stage">
        <AnimatePresence mode="wait">
          {scene === 'library' && (
            <LibraryScene key="library" onEnter={() => goToScene('discovery')} />
          )}

          {scene === 'discovery' && (
            <DiscoveryScene
              key="discovery"
              onOpened={() => goToScene('letter')}
            />
          )}

          {scene === 'letter' && (
            <LetterScene
              key="letter"
              onContinue={() => goToScene('wishes')}
              onReplayOpen={() => goToScene('discovery')}
            />
          )}

          {scene === 'wishes' && (
            <WishesScene key="wishes" onContinue={() => goToScene('memory')} />
          )}

          {scene === 'memory' && (
            <MemoryScene key="memory" onContinue={() => goToScene('finale')} />
          )}

          {scene === 'finale' && (
            <FinalReveal
              key="finale"
              onRereadLetter={() => goToScene('letter')}
              onRestart={() => goToScene('library')}
            />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
