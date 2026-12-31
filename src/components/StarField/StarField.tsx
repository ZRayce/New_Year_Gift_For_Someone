import { useEffect, useRef } from 'react';

export type SceneId =
  | 'library'
  | 'discovery'
  | 'letter'
  | 'wishes'
  | 'memory'
  | 'finale';

interface StarFieldProps {
  scene: SceneId;
}

interface Star {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  depth: number;
  tint: 'silver' | 'lavender' | 'gold';
}

interface DustMote {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  length: number;
}

interface TapRipple {
  x: number;
  y: number;
  life: number;
  maxLife: number;
}

interface TapSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  gold: boolean;
}

const SCENE_WARMTH: Record<SceneId, number> = {
  library: 0.16,
  discovery: 0.45,
  letter: 0.65,
  wishes: 0.25,
  memory: 0.42,
  finale: 0.92,
};

/** Pre-renders a soft circular glow sprite once to avoid per-frame gradient allocations. */
function createGlowSprite(r: number, g: number, b: number): HTMLCanvasElement {
  const size = 48;
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const octx = off.getContext('2d');
  if (octx) {
    const half = size / 2;
    const grad = octx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 1)`);
    grad.addColorStop(0.42, `rgba(${r}, ${g}, ${b}, 0.34)`);
    grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
    octx.fillStyle = grad;
    octx.fillRect(0, 0, size, size);
  }
  return off;
}

export function StarField({ scene }: StarFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const warmthTargetRef = useRef(SCENE_WARMTH[scene]);

  useEffect(() => {
    warmthTargetRef.current = SCENE_WARMTH[scene];
  }, [scene]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    const goldSprite = createGlowSprite(227, 203, 152);
    const lavenderSprite = createGlowSprite(206, 194, 232);
    const silverSprite = createGlowSprite(224, 222, 238);

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, isCoarsePointer ? 1.5 : 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, isCoarsePointer ? 1.5 : 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const starCount = isCoarsePointer
      ? Math.min(90, Math.max(54, Math.floor((width * height) / 10500)))
      : Math.min(165, Math.max(75, Math.floor((width * height) / 9600)));

    const stars: Star[] = Array.from({ length: starCount }, () => {
      const r = Math.random();
      const tint: Star['tint'] = r > 0.72 ? 'gold' : r > 0.42 ? 'lavender' : 'silver';
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.6 + 0.45,
        baseAlpha: Math.random() * 0.62 + 0.22,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.85 + 0.32,
        depth: Math.random() * 0.85 + 0.15,
        tint,
      };
    });

    const moteCount = isCoarsePointer
      ? Math.min(20, Math.max(12, Math.floor(width / 46)))
      : Math.min(38, Math.max(20, Math.floor(width / 40)));

    const motes: DustMote[] = Array.from({ length: moteCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2.1 + 0.9,
      vx: (Math.random() - 0.5) * 0.14,
      vy: -(Math.random() * 0.22 + 0.08),
      alpha: Math.random() * 0.38 + 0.14,
      phase: Math.random() * Math.PI * 2,
    }));

    const ripples: TapRipple[] = [];
    const sparks: TapSpark[] = [];
    let shootingStar: ShootingStar | null = null;
    let nextShootTime = 4.2 + Math.random() * 6;
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let currentWarmth = warmthTargetRef.current;

    const handlePointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / Math.max(1, width) - 0.5) * 2;
      pointerY = (e.clientY / Math.max(1, height) - 0.5) * 2;
    };

    const handlePointerDown = (e: PointerEvent) => {
      ripples.push({ x: e.clientX, y: e.clientY, life: 0, maxLife: 0.9 });
      const count = isCoarsePointer ? 4 : 6;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
        const spd = 28 + Math.random() * 34;
        sparks.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * spd,
          vy: Math.sin(angle) * spd - 12,
          size: 1.5 + Math.random() * 1.2,
          life: 0,
          maxLife: 0.68 + Math.random() * 0.3,
          gold: i % 2 === 0,
        });
      }
      if (ripples.length > 5) ripples.shift();
      if (sparks.length > 32) sparks.splice(0, sparks.length - 32);
    };

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let isPaused = document.hidden;

    const tick = (now: number) => {
      if (isPaused) {
        rafId = 0;
        return;
      }

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      elapsed += dt;

      currentWarmth += (warmthTargetRef.current - currentWarmth) * Math.min(1, dt * 1.4);
      if (!isCoarsePointer) {
        smoothX += (pointerX - smoothX) * Math.min(1, dt * 2.4);
        smoothY += (pointerY - smoothY) * Math.min(1, dt * 2.4);
      }

      ctx.clearRect(0, 0, width, height);

      // Twinkling stars with cached soft halo sprites
      for (const s of stars) {
        const twinkle = 0.6 + 0.4 * Math.sin(elapsed * s.speed + s.phase);
        const alpha = s.baseAlpha * twinkle;
        const px = isCoarsePointer ? s.x : (s.x - smoothX * 12 * s.depth + width) % width;
        const py = isCoarsePointer ? s.y : (s.y - smoothY * 9 * s.depth + height) % height;

        if (s.radius > 1.35) {
          const haloSize = s.radius * 6.2;
          ctx.globalAlpha = alpha * 0.34;
          const sprite =
            s.tint === 'gold'
              ? goldSprite
              : s.tint === 'lavender'
                ? lavenderSprite
                : silverSprite;
          ctx.drawImage(sprite, px - haloSize / 2, py - haloSize / 2, haloSize, haloSize);
        }

        ctx.globalAlpha = alpha;
        ctx.fillStyle =
          s.tint === 'gold'
            ? '#e3cb98'
            : s.tint === 'lavender'
              ? '#a99bcf'
              : '#d9d7e8';
        ctx.beginPath();
        ctx.arc(px, py, s.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Floating warm dust motes using cached offscreen sprites (zero gradient allocs!)
      const moteSprite = currentWarmth > 0.5 ? goldSprite : lavenderSprite;
      for (const m of motes) {
        m.x += m.vx + Math.sin(elapsed * 0.35 + m.phase) * 0.08;
        m.y += m.vy;
        if (m.y < -16) {
          m.y = height + 16;
          m.x = Math.random() * width;
        }
        if (m.x < -16) m.x = width + 16;
        if (m.x > width + 16) m.x = -16;

        const pulse = 0.52 + 0.48 * Math.sin(elapsed * 0.9 + m.phase);
        const mx = isCoarsePointer ? m.x : (m.x - smoothX * 18 + width) % width;
        const my = isCoarsePointer ? m.y : (m.y - smoothY * 14 + height) % height;
        const drawSize = m.size * 5.8;
        ctx.globalAlpha = m.alpha * pulse * (0.68 + currentWarmth * 0.52);
        ctx.drawImage(moteSprite, mx - drawSize / 2, my - drawSize / 2, drawSize, drawSize);
      }

      ctx.globalAlpha = 1;

      // Occasional shooting star
      if (!shootingStar && elapsed >= nextShootTime) {
        const startX = Math.random() * width * 0.7 + width * 0.08;
        const startY = Math.random() * height * 0.3 + 12;
        const speed = 340 + Math.random() * 140;
        const angle = Math.PI * (0.16 + Math.random() * 0.14);
        shootingStar = {
          x: startX,
          y: startY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 1.2 + Math.random() * 0.45,
          length: 0.28 + Math.random() * 0.14,
        };
        nextShootTime = elapsed + 7.5 + Math.random() * 9;
      }

      if (shootingStar) {
        shootingStar.x += shootingStar.vx * dt;
        shootingStar.y += shootingStar.vy * dt;
        shootingStar.life += dt;
        const progress = shootingStar.life / shootingStar.maxLife;
        const fade = Math.sin(Math.min(1, progress) * Math.PI);
        const tailX = shootingStar.x - shootingStar.vx * shootingStar.length;
        const tailY = shootingStar.y - shootingStar.vy * shootingStar.length;

        const sg = ctx.createLinearGradient(shootingStar.x, shootingStar.y, tailX, tailY);
        sg.addColorStop(0, `rgba(244, 236, 218, ${(fade * 0.85).toFixed(3)})`);
        sg.addColorStop(0.35, `rgba(201, 173, 121, ${(fade * 0.42).toFixed(3)})`);
        sg.addColorStop(1, 'rgba(169, 155, 207, 0)');

        ctx.strokeStyle = sg;
        ctx.lineWidth = 1.4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(shootingStar.x, shootingStar.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        ctx.fillStyle = `rgba(255, 248, 232, ${(fade * 0.95).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(shootingStar.x, shootingStar.y, 1.8, 0, Math.PI * 2);
        ctx.fill();

        if (shootingStar.life >= shootingStar.maxLife) {
          shootingStar = null;
        }
      }

      // Tap stardust ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.life += dt;
        if (rp.life >= rp.maxLife) {
          ripples.splice(i, 1);
          continue;
        }
        const t = rp.life / rp.maxLife;
        const radius = 8 + t * 50;
        const alpha = (1 - t) * (1 - t) * 0.45;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(228, 204, 154, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Tap starlight sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.life += dt;
        if (sp.life >= sp.maxLife) {
          sparks.splice(i, 1);
          continue;
        }
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.vx *= 0.96;
        sp.vy *= 0.96;
        const t = sp.life / sp.maxLife;
        ctx.globalAlpha = (1 - t) * 0.82;
        ctx.fillStyle = sp.gold ? '#ebd29c' : '#c4b6e8';
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size * (1 - t * 0.4), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(tick);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        isPaused = true;
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else {
        isPaused = false;
        lastTime = performance.now();
        if (!rafId) rafId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);
    if (!isCoarsePointer) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
    }

    if (!isPaused) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
        transform: 'translateZ(0)',
      }}
    />
  );
}
