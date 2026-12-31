import type { SceneId } from '../StarField/StarField';
import { celestialSfx } from '../../audio/celestialSfx';
import './SceneNav.css';

interface SceneNavProps {
  currentScene: SceneId;
  unlockedIndex: number;
  onSelect: (scene: SceneId) => void;
}

const CHAPTERS: { id: SceneId; label: string }[] = [
  { id: 'library', label: 'The Library' },
  { id: 'discovery', label: 'Discovery' },
  { id: 'letter', label: 'The Letter' },
  { id: 'wishes', label: 'Star Wishes' },
  { id: 'memory', label: 'Beginning' },
  { id: 'finale', label: 'Final Page' },
];

export function SceneNav({ currentScene, unlockedIndex, onSelect }: SceneNavProps) {
  if (currentScene === 'library') {
    return null;
  }

  return (
    <nav className="scene-nav" aria-label="Story chapters">
      <ol className="scene-nav__list">
        {CHAPTERS.map((chapter, idx) => {
          const isCurrent = chapter.id === currentScene;
          const isUnlocked = idx <= unlockedIndex;

          return (
            <li key={chapter.id} className="scene-nav__item">
              <button
                type="button"
                className={[
                  'scene-nav__dot',
                  isCurrent ? 'scene-nav__dot--active' : '',
                  isUnlocked ? 'scene-nav__dot--unlocked' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => {
                  if (!isUnlocked) return;
                  if (chapter.id !== currentScene) {
                    celestialSfx.playPageTurn();
                  }
                  onSelect(chapter.id);
                }}
                disabled={!isUnlocked}
                aria-current={isCurrent ? 'step' : undefined}
                aria-label={`${chapter.label}${!isUnlocked ? ' (locked)' : ''}`}
                title={isUnlocked ? chapter.label : 'Continue reading to unlock'}
              >
                <span className="scene-nav__star" aria-hidden="true" />
                <span className="scene-nav__tooltip" aria-hidden="true">
                  {chapter.label}
                </span>
              </button>
              {idx < CHAPTERS.length - 1 && (
                <span
                  className={`scene-nav__connector ${
                    idx < unlockedIndex ? 'scene-nav__connector--lit' : ''
                  }`}
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
