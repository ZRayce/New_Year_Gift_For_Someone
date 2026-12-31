import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { celestialSfx } from '../../audio/celestialSfx';
import {
  ChevronInkLeft,
  ChevronInkRight,
  InkArrowRight,
} from '../Icons/LibraryGlyphs';
import { recipientContent } from '../../content/recipient';
import { wishConstellations, type WishConstellation } from '../../content/wishes';
import './WishesScene.css';

interface WishesSceneProps {
  onContinue: () => void;
}

const CHART_WIDTH = 1000;
const CHART_HEIGHT = 470;

function getStarCoords(c: WishConstellation, idx: number) {
  const star = c.stars[idx];
  const half = c.boxSize / 2;
  return {
    x: c.chartX - half + (star.x / 100) * c.boxSize,
    y: c.chartY - half + (star.y / 100) * c.boxSize,
    size: star.size,
  };
}

export function WishesScene({ onContinue }: WishesSceneProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [discoveredIds, setDiscoveredIds] = useState<string[]>([]);
  const copy = recipientContent.scenes.wishes;

  const ambientChartStars = useMemo(
    () =>
      Array.from({ length: 48 }, (_, i) => ({
        id: i,
        x: ((i * 197 + 43) % 940) + 30,
        y: ((i * 131 + 29) % 410) + 30,
        r: (i % 3) * 0.55 + 0.65,
        o: 0.16 + ((i * 23) % 40) / 100,
      })),
    []
  );

  const activeIndex = activeId
    ? wishConstellations.findIndex((c) => c.id === activeId)
    : -1;
  const activeWish = activeIndex >= 0 ? wishConstellations[activeIndex] : null;
  const allDiscovered = discoveredIds.length === wishConstellations.length;

  const selectConstellation = (id: string) => {
    const idx = wishConstellations.findIndex((c) => c.id === id);
    const alreadyDiscovered = discoveredIds.includes(id);
    const nextDiscovered = alreadyDiscovered ? discoveredIds : [...discoveredIds, id];

    setActiveId(id);
    setDiscoveredIds(nextDiscovered);

    celestialSfx.playConstellationChime(idx >= 0 ? idx : 0);
    if (!alreadyDiscovered && nextDiscovered.length === wishConstellations.length) {
      window.setTimeout(() => celestialSfx.playAllWishesComplete(), 380);
    }
  };

  const stepWish = (delta: number) => {
    const base = activeIndex >= 0 ? activeIndex : 0;
    const nextIdx =
      (base + delta + wishConstellations.length) % wishConstellations.length;
    selectConstellation(wishConstellations[nextIdx].id);
  };

  return (
    <motion.section
      className="wishes-scene"
      aria-label="Five Constellations of Wishes"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="wishes-scene__inner">
        <header className="wishes-scene__header">
          <span className="eyebrow">{copy.eyebrow}</span>
          <h2 className="display-title wishes-scene__heading">{copy.heading}</h2>
          <p className="wishes-scene__subtitle">{copy.subtitle}</p>

          <div className="wishes-scene__counter" aria-live="polite">
            <span className="wishes-scene__counter-star" aria-hidden="true">
              {allDiscovered ? '✦' : '✧'}
            </span>
            <span>
              {allDiscovered
                ? 'All 5 wishes discovered'
                : `${discoveredIds.length} of ${wishConstellations.length} discovered`}
            </span>
          </div>
        </header>

        {/* Panoramic Interactive Celestial Chart */}
        <div className="wishes-layout">
        <div className="star-chart" role="group" aria-label="Interactive star chart">
          <svg
            className="star-chart__svg"
            viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="activeHalo" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(227, 203, 152, 0.24)" />
                <stop offset="55%" stopColor="rgba(169, 155, 207, 0.1)" />
                <stop offset="100%" stopColor="rgba(9, 13, 28, 0)" />
              </radialGradient>
            </defs>

            {/* Subtle astrolabe celestial rings */}
            <circle
              cx="500"
              cy="235"
              r="210"
              fill="none"
              stroke="rgba(201,173,121,0.12)"
              strokeWidth="1"
              strokeDasharray="4 8"
            />
            <circle
              cx="500"
              cy="235"
              r="345"
              fill="none"
              stroke="rgba(169,155,207,0.1)"
              strokeWidth="1"
            />
            <ellipse
              cx="500"
              cy="235"
              rx="455"
              ry="188"
              fill="none"
              stroke="rgba(201,173,121,0.08)"
              strokeWidth="1"
              strokeDasharray="2 10"
            />
            <line
              x1="45"
              y1="235"
              x2="955"
              y2="235"
              stroke="rgba(217,215,232,0.06)"
              strokeWidth="1"
            />
            <line
              x1="500"
              y1="16"
              x2="500"
              y2="454"
              stroke="rgba(217,215,232,0.06)"
              strokeWidth="1"
            />

            {/* Faint background chart stars */}
            {ambientChartStars.map((s) => (
              <circle
                key={s.id}
                cx={s.x}
                cy={s.y}
                r={s.r}
                fill="#d9d7e8"
                opacity={s.o}
              />
            ))}

            {/* Soft whisper lines connecting constellations faintly */}
            <path
              d="M165 165 L390 325 L505 132 L690 320 L838 158"
              fill="none"
              stroke="rgba(169,155,207,0.1)"
              strokeWidth="1"
              strokeDasharray="3 10"
            />

            {/* Five Constellations */}
            {wishConstellations.map((c) => {
              const isActive = activeId === c.id;
              const isDiscovered = discoveredIds.includes(c.id);
              const lineColor = isActive
                ? '#e3cb98'
                : isDiscovered
                  ? 'rgba(201,173,121,0.68)'
                  : 'rgba(217,215,232,0.34)';

              return (
                <g key={c.id}>
                  {/* Halo + expanding starlight ripple when active */}
                  {(isActive || isDiscovered) && (
                    <motion.circle
                      cx={c.chartX}
                      cy={c.chartY}
                      r={isActive ? 98 : 76}
                      fill="url(#activeHalo)"
                      animate={
                        isActive && !prefersReducedMotion
                          ? { opacity: [0.75, 1, 0.75], scale: [0.96, 1.05, 0.96] }
                          : { opacity: isActive ? 1 : 0.48, scale: 1 }
                      }
                      transition={{
                        duration: isActive ? 3.2 : 0.45,
                        repeat: isActive ? Infinity : 0,
                        ease: 'easeInOut',
                      }}
                      style={{ transformOrigin: `${c.chartX}px ${c.chartY}px` }}
                    />
                  )}
                  {isActive && (
                    <motion.circle
                      key={`ripple-${c.id}-${activeId}`}
                      cx={c.chartX}
                      cy={c.chartY}
                      r={36}
                      fill="none"
                      stroke="rgba(227, 203, 152, 0.65)"
                      strokeWidth="1.2"
                      initial={{ r: 22, opacity: 0.78 }}
                      animate={{ r: 108, opacity: 0 }}
                      transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}

                  {/* Constellation edges */}
                  {c.edges.map(([from, to], edgeIdx) => {
                    const p1 = getStarCoords(c, from);
                    const p2 = getStarCoords(c, to);
                    return (
                      <motion.line
                        key={`${c.id}-edge-${edgeIdx}`}
                        x1={p1.x}
                        y1={p1.y}
                        x2={p2.x}
                        y2={p2.y}
                        stroke={lineColor}
                        strokeWidth={isActive ? 2.1 : isDiscovered ? 1.45 : 1.05}
                        initial={false}
                        animate={{
                          opacity: isActive ? 1 : isDiscovered ? 0.8 : 0.48,
                          pathLength: 1,
                        }}
                        transition={{
                          duration: prefersReducedMotion ? 0.05 : 0.45,
                          delay: isActive ? edgeIdx * 0.03 : 0,
                        }}
                      />
                    );
                  })}

                  {/* Constellation stars (lightweight halo circle instead of GPU Gaussian filter) */}
                  {c.stars.map((_, starIdx) => {
                    const p = getStarCoords(c, starIdx);
                    const baseR = p.size === 'lg' ? 4.3 : p.size === 'md' ? 3.2 : 2.3;
                    return (
                      <g key={`${c.id}-star-${starIdx}`}>
                        {(isActive || isDiscovered) && (
                          <circle
                            cx={p.x}
                            cy={p.y}
                            r={isActive ? baseR * 2.8 : baseR * 2.2}
                            fill={isActive ? '#e3cb98' : '#c9ad79'}
                            opacity={isActive ? 0.28 : 0.14}
                          />
                        )}
                        <motion.circle
                          cx={p.x}
                          cy={p.y}
                          r={isActive ? baseR * 1.35 : baseR}
                          fill={
                            isActive
                              ? '#fff5dd'
                              : isDiscovered
                                ? '#e3cb98'
                                : '#e4e2f0'
                          }
                          initial={false}
                          animate={{
                            opacity: isActive ? 1 : isDiscovered ? 0.92 : 0.72,
                          }}
                          transition={{ duration: 0.35 }}
                        />
                        {isActive && p.size === 'lg' && (
                          <path
                            d={`M${p.x} ${p.y - 10} L${p.x + 1.8} ${p.y - 1.8} L${p.x + 10} ${p.y} L${p.x + 1.8} ${p.y + 1.8} L${p.x} ${p.y + 10} L${p.x - 1.8} ${p.y + 1.8} L${p.x - 10} ${p.y} L${p.x - 1.8} ${p.y - 1.8} Z`}
                            fill="#f6e8c7"
                            opacity="0.88"
                          />
                        )}
                      </g>
                    );
                  })}
                </g>
              );
            })}
          </svg>

          {/* Accessible HTML button hotspots positioned precisely over each constellation */}
          <div className="star-chart__hotspots">
            {wishConstellations.map((c) => {
              const isActive = activeId === c.id;
              const isDiscovered = discoveredIds.includes(c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  className={[
                    'constellation-hotspot',
                    isActive ? 'constellation-hotspot--active' : '',
                    isDiscovered ? 'constellation-hotspot--discovered' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  style={{
                    left: `${(c.chartX / CHART_WIDTH) * 100}%`,
                    top: `${(c.chartY / CHART_HEIGHT) * 100}%`,
                  }}
                  onMouseEnter={() => celestialSfx.playHover()}
                  onClick={() => selectConstellation(c.id)}
                  aria-pressed={isActive}
                  aria-label={`${c.title}${isDiscovered ? ' (discovered)' : ''}`}
                >
                  <span className="constellation-hotspot__label">
                    <span className="constellation-hotspot__roman">{c.roman}</span>
                    <span>{c.title}</span>
                    {isDiscovered && (
                      <span className="constellation-hotspot__mark" aria-hidden="true">
                        ✦
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Side Column on Mobile Landscape / Bottom Stack on Desktop & Portrait */}
        <div className="wishes-side">
        {/* Compact Mobile Pill Selector (shown below 768px or short landscape) */}
        <div className="wishes-mobile-picker" role="tablist" aria-label="Choose a constellation">
          {wishConstellations.map((c) => {
            const isActive = activeId === c.id;
            const isDiscovered = discoveredIds.includes(c.id);
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={[
                  'wishes-pill',
                  isActive ? 'wishes-pill--active' : '',
                  isDiscovered ? 'wishes-pill--discovered' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => selectConstellation(c.id)}
              >
                <span className="wishes-pill__roman">{c.roman}</span>
                <span>{c.title.replace('THE ', '')}</span>
                {isDiscovered && <span aria-hidden="true">✦</span>}
              </button>
            );
          })}
        </div>

        {/* Revealed Wish Reading Panel */}
        <div className="wish-panel-slot" aria-live="polite">
          <AnimatePresence mode="wait">
            {activeWish ? (
              <motion.article
                key={activeWish.id}
                className="wish-note"
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.985 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Miniature Constellation Crest */}
                <svg
                  className="wish-note__mini-svg"
                  viewBox="0 0 100 100"
                  aria-hidden="true"
                >
                  {activeWish.edges.map(([a, b], i) => (
                    <motion.line
                      key={i}
                      x1={activeWish.stars[a].x}
                      y1={activeWish.stars[a].y}
                      x2={activeWish.stars[b].x}
                      y2={activeWish.stars[b].y}
                      stroke="#e3cb98"
                      strokeWidth="1.5"
                      initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.85 }}
                      transition={{ duration: 0.55, delay: i * 0.05 }}
                    />
                  ))}
                  {activeWish.stars.map((s, i) => (
                    <motion.circle
                      key={i}
                      cx={s.x}
                      cy={s.y}
                      r={s.size === 'lg' ? 3.8 : s.size === 'md' ? 2.8 : 2}
                      fill="#fff4da"
                      initial={prefersReducedMotion ? false : { scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.4, delay: 0.08 + i * 0.04 }}
                    />
                  ))}
                </svg>

                <div className="wish-note__text">
                  <div className="wish-note__meta">
                    <span>Constellation {activeWish.roman}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeWish.subtitle}</span>
                  </div>
                  <h3 className="wish-note__title">{activeWish.title}</h3>
                  <p className="wish-note__message">“{activeWish.message}”</p>
                </div>

                <div className="wish-note__nav">
                  <button
                    type="button"
                    className="wish-note__step"
                    onClick={() => stepWish(-1)}
                    aria-label="Previous constellation"
                  >
                    <ChevronInkLeft size={15} />
                  </button>
                  <span className="wish-note__index">
                    {activeIndex + 1} / {wishConstellations.length}
                  </span>
                  <button
                    type="button"
                    className="wish-note__step"
                    onClick={() => stepWish(1)}
                    aria-label="Next constellation"
                  >
                    <ChevronInkRight size={15} />
                  </button>
                </div>
              </motion.article>
            ) : (
              <motion.p
                key="placeholder"
                className="wish-placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                Select any constellation above to read its wish ✦
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Proceed to Scene 5 */}
        <div className="wishes-scene__footer">
          <button
            type="button"
            className={`celestial-btn ${allDiscovered ? 'celestial-btn--warm' : ''}`}
            onMouseEnter={() => celestialSfx.playHover()}
            onClick={() => {
              celestialSfx.playPageTurn();
              onContinue();
            }}
          >
            <span>{copy.nextCta}</span>
            <InkArrowRight size={15} />
          </button>
        </div>
        </div>
        </div>
      </div>
    </motion.section>
  );
}
