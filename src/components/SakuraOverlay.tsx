import React, { useEffect, useRef } from 'react';

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  angle: number;
  spin: number;
  opacity: number;
}

interface SakuraOverlayProps {
  tint?: 'sakura' | 'golden' | 'warm' | 'rain';
}

export const SakuraOverlay: React.FC<SakuraOverlayProps> = ({
  tint = 'sakura',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery =
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;

    let animId = 0;
    let isRunning = false;
    const isRain = tint === 'rain';
    const petals: Petal[] = [];
    const COUNT = isRain ? 34 : 16;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(rect.width, 320);
      canvas.height = Math.max(rect.height, 200);
    };
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < COUNT; i++) {
      if (isRain) {
        petals.push({
          x: Math.random() * (canvas.width + 60),
          y: Math.random() * canvas.height,
          size: 11 + Math.random() * 13,
          speedY: 2.1 + Math.random() * 1.7,
          speedX: -0.45 - Math.random() * 0.3,
          angle: 0,
          spin: 0.9 + Math.random() * 0.6,
          opacity: 0.2 + Math.random() * 0.24,
        });
      } else {
        petals.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: 4 + Math.random() * 4.5,
          speedY: 0.32 + Math.random() * 0.42,
          speedX: -0.25 - Math.random() * 0.35,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.025,
          opacity: 0.35 + Math.random() * 0.4,
        });
      }
    }

    const colorMap: Record<'sakura' | 'golden' | 'warm' | 'rain', string> = {
      sakura: '247, 198, 208',
      golden: '255, 224, 178',
      warm: '252, 232, 204',
      rain: '218, 234, 248',
    };
    const rgb = colorMap[tint];

    const render = () => {
      if (!isRunning) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (isRain) {
        ctx.lineCap = 'round';
        for (const drop of petals) {
          drop.x += drop.speedX;
          drop.y += drop.speedY;

          if (drop.y > canvas.height + 24) {
            drop.y = -20 - Math.random() * 30;
            drop.x = Math.random() * (canvas.width + 80);
          }
          if (drop.x < -24) {
            drop.x = canvas.width + 20;
          }

          ctx.strokeStyle = `rgba(${rgb}, ${drop.opacity})`;
          ctx.lineWidth = drop.spin;
          ctx.beginPath();
          ctx.moveTo(drop.x, drop.y);
          ctx.lineTo(drop.x + drop.size * 0.22, drop.y - drop.size);
          ctx.stroke();
        }
      } else {
        for (const p of petals) {
          p.x += p.speedX + Math.sin(p.angle) * 0.28;
          p.y += p.speedY;
          p.angle += p.spin;

          if (p.y > canvas.height + 12) {
            p.y = -12;
            p.x = Math.random() * (canvas.width + 80);
          }
          if (p.x < -12) {
            p.x = canvas.width + 12;
          }

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.fillStyle = `rgba(${rgb}, ${p.opacity})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      animId = requestAnimationFrame(render);
    };

    const startAnimation = () => {
      if (isRunning) return;
      isRunning = true;
      animId = requestAnimationFrame(render);
    };

    const stopAnimation = () => {
      isRunning = false;
      if (animId) {
        cancelAnimationFrame(animId);
        animId = 0;
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        stopAnimation();
      } else {
        startAnimation();
      }
    };

    if (!motionQuery?.matches) {
      startAnimation();
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    motionQuery?.addEventListener('change', handleMotionChange);

    return () => {
      stopAnimation();
      window.removeEventListener('resize', resize);
      motionQuery?.removeEventListener('change', handleMotionChange);
    };
  }, [tint]);

  return <canvas ref={canvasRef} className="sakura-canvas" aria-hidden="true" />;
};
