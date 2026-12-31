/**
 * Editable Five Constellations of Wishes
 *
 * Each star point is in normalized percentages (0..100) within its constellation box,
 * paired with edges referencing vertex indices. Chart coordinates (`chartX`, `chartY`)
 * place each constellation harmoniously on the desktop celestial star map SVG (1000 × 470).
 */
export interface StarPoint {
  x: number;
  y: number;
  size: 'sm' | 'md' | 'lg';
}

export interface WishConstellation {
  id: string;
  roman: string;
  title: string;
  subtitle: string;
  message: string;
  chartX: number;
  chartY: number;
  boxSize: number;
  stars: StarPoint[];
  edges: [number, number][];
}

export const wishConstellations: WishConstellation[] = [
  {
    id: 'dreamer',
    roman: 'I',
    title: 'THE DREAMER',
    subtitle: 'Quiet courage & rising wings',
    message:
      'May you find the courage to pursue the things your heart has been quietly wishing for.',
    chartX: 165,
    chartY: 165,
    boxSize: 165,
    stars: [
      { x: 14, y: 74, size: 'md' },
      { x: 32, y: 50, size: 'sm' },
      { x: 52, y: 38, size: 'lg' },
      { x: 76, y: 18, size: 'lg' },
      { x: 46, y: 66, size: 'sm' },
      { x: 66, y: 72, size: 'md' },
      { x: 86, y: 52, size: 'sm' },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [1, 4],
      [4, 5],
      [5, 6],
      [2, 4],
    ],
  },
  {
    id: 'light',
    roman: 'II',
    title: 'THE LIGHT',
    subtitle: 'Ordinary days made luminous',
    message:
      'May this year give you countless little reasons to smile, even on ordinary days.',
    chartX: 390,
    chartY: 325,
    boxSize: 160,
    stars: [
      { x: 50, y: 14, size: 'lg' },
      { x: 78, y: 46, size: 'md' },
      { x: 50, y: 84, size: 'md' },
      { x: 22, y: 46, size: 'md' },
      { x: 50, y: 48, size: 'lg' },
      { x: 88, y: 20, size: 'sm' },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
      [0, 4],
      [2, 4],
      [1, 4],
      [3, 4],
      [0, 5],
    ],
  },
  {
    id: 'journey',
    roman: 'III',
    title: 'THE JOURNEY',
    subtitle: 'Strength along the winding path',
    message:
      'May you discover just how capable you are, even when you doubt yourself.',
    chartX: 505,
    chartY: 132,
    boxSize: 170,
    stars: [
      { x: 10, y: 78, size: 'md' },
      { x: 28, y: 60, size: 'sm' },
      { x: 40, y: 32, size: 'md' },
      { x: 60, y: 46, size: 'lg' },
      { x: 74, y: 24, size: 'md' },
      { x: 92, y: 14, size: 'lg' },
      { x: 48, y: 72, size: 'sm' },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [1, 6],
      [6, 3],
    ],
  },
  {
    id: 'mirror',
    roman: 'IV',
    title: 'THE MIRROR',
    subtitle: 'Kindness reflected inward',
    message:
      'May you learn to see yourself with a little more kindness, because your insecurities do not define your worth.',
    chartX: 690,
    chartY: 320,
    boxSize: 162,
    stars: [
      { x: 26, y: 18, size: 'md' },
      { x: 74, y: 18, size: 'md' },
      { x: 50, y: 48, size: 'lg' },
      { x: 26, y: 80, size: 'md' },
      { x: 74, y: 80, size: 'md' },
      { x: 14, y: 48, size: 'sm' },
      { x: 86, y: 48, size: 'sm' },
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 2],
      [2, 3],
      [2, 4],
      [3, 4],
      [0, 5],
      [5, 3],
      [1, 6],
      [6, 4],
    ],
  },
  {
    id: 'destiny',
    roman: 'V',
    title: 'THE DESTINY',
    subtitle: 'Open doors & written starlight',
    message:
      'May new opportunities, beautiful experiences, and wonderful people find their way into your life.',
    chartX: 838,
    chartY: 158,
    boxSize: 165,
    stars: [
      { x: 16, y: 66, size: 'md' },
      { x: 30, y: 34, size: 'md' },
      { x: 50, y: 16, size: 'lg' },
      { x: 70, y: 34, size: 'md' },
      { x: 84, y: 66, size: 'md' },
      { x: 50, y: 64, size: 'sm' },
      { x: 50, y: 86, size: 'lg' },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [0, 5],
      [5, 4],
      [2, 5],
      [5, 6],
    ],
  },
];
