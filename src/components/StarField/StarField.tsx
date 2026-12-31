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

export function StarField({ scene }: StarFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const warmthTargetRef = useRef(SCENE_WARMTH[scene]);

  useEffect(() => {
    warmthTargetRef.current = SCENE_WARMTH[scene];
  }, [scene]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const starCount = Math.min(180, Math.max(75, Math.floor((width * height) / 9200)));
    const stars: Star[] = Array.from({ length: starCount }, () => {
      const r = Math.random();
      const tint: Star['tint'] = r > 0.72 ? 'gold' : r > 0.42 ? 'lavender' : 'silver';
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.65 + 0.45,
        baseAlpha: Math.random() * 0.62 + 0.22,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.9 + 0.35,
        depth: Math.random() * 0.9 + 0.15,
        tint,
      };
    });

    const moteCount = Math.min(46, Math.max(22, Math.floor(width / 36)));
    const motes: DustMote[] = Array.from({ length: moteCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2.1 + 0.8,
      vx: (Math.random() - 0.5) * 0.16,
      vy: -(Math.random() * 0.24 + 0.08),
      alpha: Math.random() * 0.4 + 0.14,
      phase: Math.random() * Math.PI * 2,
    }));

    const ripples: TapRipple[] = [];
    const sparks: TapSpark[] = [];
    let shootingStar: ShootingStar | null = null;
    let nextShootTime = 3.8 + Math.random() * 5;
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let currentWarmth = warmthTargetRef.current;

    const handlePointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / Math.max(1, width) - 0.5) * 2;
      pointerY = (e.clientY / Math.max(1, height) - 0.5) * 2;
    };

    // Interactive stardust ripple + delicate sparks on every tap/click anywhere
    const handlePointerDown = (e: PointerEvent) => {
      ripples.push({ x: e.clientX, y: e.clientY, life: 0, maxLife: 0.95 });
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI * 2 * i) / 6 + (Math.random() - 0.5) * 0.5;
        const spd = 28 + Math.random() * 38;
        sparks.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * spd,
          vy: Math.sin(angle) * spd - 12,
          size: 1.4 + Math.random() * 1.4,
          life: 0,
          maxLife: 0.72 + Math.random() * 0.35,
          gold: i % 2 === 0,
        });
      }
      if (ripples.length > 8) ripples.shift();
      if (sparks.length > 48) sparks.splice(0, sparks.length - 48);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      elapsed += dt;

      currentWarmth += (warmthTargetRef.current - currentWarmth) * Math.min(1, dt * 1.4);
      smoothX += (pointerX - smoothX) * Math.min(1, dt * 2.4);
      smoothY += (pointerY - smoothY) * Math.min(1, dt * 2.4);

      ctx.clearRect(0, 0, width, height);

      // Subtle atmospheric warmth glow
      const grad = ctx.createRadialGradient(
        width * 0.5,
        height * (0.28 + currentWarmth * 0.12),
        0,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.72
      );
      grad.addColorStop(
        0,
        `rgba(${Math.round(110 + currentWarmth * 95)}, ${Math.round(
          92 + currentWarmth * 78
        )}, ${Math.round(162 - currentWarmth * 42)}, ${0.06 + currentWarmth * 0.075})`
      );
      grad.addColorStop(1, 'rgba(9, 13, 28, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Twinkling stars with gentle parallax
      for (const s of stars) {
        const twinkle = 0.6 + 0.4 * Math.sin(elapsed * s.speed + s.phase);
        const alpha = s.baseAlpha * twinkle;
        const px = (s.x - smoothX * 14 * s.depth + width) % width;
        const py = (s.y - smoothY * 10 * s.depth + height) % height;

        let rgb = '217, 215, 232';
        if (s.tint === 'lavender') rgb = '169, 155, 207';
        if (s.tint === 'gold') rgb = '227, 203, 152';

        ctx.beginPath();
        ctx.arc(px, py, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx.fill();

        if (s.radius > 1.38) {
          ctx.beginPath();
          ctx.arc(px, py, s.radius * 3.1, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb}, ${(alpha * 0.15).toFixed(3)})`;
          ctx.fill();
        }
      }

      // Floating warm dust motes
      for (const m of motes) {
        m.x += m.vx + Math.sin(elapsed * 0.35 + m.phase) * 0.09;
        m.y += m.vy;
        if (m.y < -16) {
          m.y = height + 16;
          m.x = Math.random() * width;
        }
        if (m.x < -16) m.x = width + 16;
        if (m.x > width + 16) m.x = -16;

        const pulse = 0.5 + 0.5 * Math.sin(elapsed * 0.9 + m.phase);
        const mx = (m.x - smoothX * 22 + width) % width;
        const my = (m.y - smoothY * 16 + height) % height;
        const g = ctx.createRadialGradient(mx, my, 0, mx, my, m.size * 2.8);
        const alpha = m.alpha * pulse * (0.68 + currentWarmth * 0.55);
        g.addColorStop(
          0,
          currentWarmth > 0.55
            ? `rgba(227, 203, 152, ${alpha.toFixed(3)})`
            : `rgba(206, 194, 232, ${alpha.toFixed(3)})`
        );
        g.addColorStop(1, 'rgba(201, 173, 121, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(mx, my, m.size * 2.8, 0, Math.PI * 2);
        ctx.fill();
      }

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
        nextShootTime = elapsed + 6.5 + Math.random() * 8.5;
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
        sg.addColorStop(0.35, `rgba(201, 173, 121, ${(fade * 0.45).toFixed(3)})`);
        sg.addColorStop(1, 'rgba(169, 155, 207, 0)');

        ctx.strokeStyle = sg;
        ctx.lineWidth = 1.4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(shootingStar.x, shootingStar.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(shootingStar.x, shootingStar.y, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 248, 232, ${(fade * 0.95).toFixed(3)})`;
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
        const radius = 8 + t * 52;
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
        const alpha = (1 - t) * 0.82;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size * (1 - t * 0.4), 0, Math.PI * 2);
        ctx.fillStyle = sp.gold
          ? `rgba(235, 210, 156, ${alpha.toFixed(3)})`
          : `rgba(196, 182, 232, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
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
      }}
    />
  );
}
