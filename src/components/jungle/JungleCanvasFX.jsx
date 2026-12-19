import { useEffect, useRef } from 'react';

const LEAF_SOURCES = ['/images/jungle/leaf-1.png', '/images/jungle/leaf-2.png'];

function createFirefly(width, height, index) {
  const palettes = [
    { core: '#FFF3C4', glow: 'rgba(233, 196, 106, ' },
    { core: '#F0CF7A', glow: 'rgba(214, 168, 79, ' },
    { core: '#DCF2AE', glow: 'rgba(199, 232, 139, ' },
  ];
  const palette = palettes[index % palettes.length];
  // Early-indexed fireflies sit naturally near foliage edges & lower shade pockets
  const nearEdge = index < 14;
  const x = nearEdge
    ? Math.random() < 0.5
      ? Math.random() * width * 0.28
      : width - Math.random() * width * 0.28
    : Math.random() * width;
  const y = nearEdge
    ? height * 0.28 + Math.random() * height * 0.68
    : Math.random() * height;

  return {
    x,
    y,
    vx: (Math.random() - 0.5) * 0.22,
    vy: (Math.random() - 0.5) * 0.16 - 0.03,
    radius: 1.3 + Math.random() * 2.1,
    glowRadius: 10 + Math.random() * 14,
    phase: Math.random() * Math.PI * 2,
    pulseSpeed: 0.009 + Math.random() * 0.015,
    driftPhase: Math.random() * Math.PI * 2,
    driftSpeed: 0.006 + Math.random() * 0.01,
    palette,
    threshold: index < 14 ? 0 : (index - 12) / 34, // scroll threshold where it emerges
  };
}

function createPollenMote(width, height) {
  return {
    x: Math.random() * width,
    y: Math.random() * height * 0.85,
    vx: 0.08 + Math.random() * 0.18,
    vy: -0.06 - Math.random() * 0.12,
    radius: 0.7 + Math.random() * 1.4,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.16 + Math.random() * 0.34,
  };
}

function createFallingLeaf(width, height, initial = false) {
  return {
    x: Math.random() * width,
    y: initial ? Math.random() * height : -60 - Math.random() * 160,
    vy: 0.42 + Math.random() * 0.38,
    swayAmp: 0.45 + Math.random() * 0.65,
    swayFreq: 0.012 + Math.random() * 0.014,
    swayPhase: Math.random() * Math.PI * 2,
    rotation: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.016,
    flipPhase: Math.random() * Math.PI * 2,
    flipSpeed: 0.016 + Math.random() * 0.02,
    size: 20 + Math.random() * 18,
    variant: Math.random() < 0.5 ? 0 : 1,
    breezeVx: 0,
    alpha: 0.62 + Math.random() * 0.24,
    delay: initial ? 0 : Math.random() * 260,
  };
}

function drawFallbackLeaf(ctx, size, variant) {
  ctx.beginPath();
  ctx.moveTo(0, -size * 0.5);
  ctx.bezierCurveTo(size * 0.48, -size * 0.25, size * 0.44, size * 0.35, 0, size * 0.52);
  ctx.bezierCurveTo(-size * 0.44, size * 0.35, -size * 0.48, -size * 0.25, 0, -size * 0.5);
  ctx.closePath();

  const grad = ctx.createLinearGradient(0, -size * 0.5, 0, size * 0.5);
  if (variant === 0) {
    grad.addColorStop(0, '#4f7a38');
    grad.addColorStop(1, '#1d4026');
  } else {
    grad.addColorStop(0, '#8baf55');
    grad.addColorStop(1, '#4c652f');
  }
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(0, -size * 0.44);
  ctx.lineTo(0, size * 0.46);
  ctx.strokeStyle = 'rgba(214, 168, 79, 0.28)';
  ctx.lineWidth = 0.8;
  ctx.stroke();
}

export default function JungleCanvasFX() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = mq.matches;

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

    // Load leaf sprites gracefully
    const leafImages = LEAF_SOURCES.map((src) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
      return img;
    });

    const fireflyCount = width < 640 ? 28 : 44;
    const pollenCount = width < 640 ? 14 : 26;
    const leafCount = width < 640 ? 2 : 3;

    const fireflies = Array.from({ length: fireflyCount }, (_, i) =>
      createFirefly(width, height, i)
    );
    const pollens = Array.from({ length: pollenCount }, () =>
      createPollenMote(width, height)
    );
    const leaves = Array.from({ length: leafCount }, () =>
      createFallingLeaf(width, height, true)
    );

    const pointer = { x: -9999, y: -9999 };
    const getScrollProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) return 0;
      return Math.max(0, Math.min(1, window.scrollY / max));
    };
    let smoothScroll = getScrollProgress();

    const handleMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    const handleLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    let rafId = null;
    let isPaused = document.hidden;

    const renderFrame = (staticOnly = false) => {
      ctx.clearRect(0, 0, width, height);

      const targetScroll = getScrollProgress();
      smoothScroll += (targetScroll - smoothScroll) * 0.06;

      // 1. Sunlit dust motes / forest pollen (strong in Hero, fade toward twilight)
      const pollenFactor = Math.max(0.12, 1 - smoothScroll * 1.15);
      for (let i = 0; i < pollens.length; i += 1) {
        const m = pollens[i];
        if (!staticOnly) {
          m.phase += 0.015;
          m.x += m.vx + Math.sin(m.phase) * 0.08;
          m.y += m.vy;
          if (m.x > width + 10) m.x = -10;
          if (m.y < -10) {
            m.y = height * 0.9;
            m.x = Math.random() * width;
          }
        }
        const a = m.alpha * pollenFactor * (0.65 + 0.35 * Math.sin(m.phase));
        if (a <= 0.01) continue;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(246, 226, 163, ${a.toFixed(3)})`;
        ctx.fill();
      }

      // 2. Warm golden-amber fireflies (subtle in Hero, richer in twilight)
      for (let i = 0; i < fireflies.length; i += 1) {
        const f = fireflies[i];
        const emergence = Math.max(
          0,
          Math.min(1, (smoothScroll - f.threshold + 0.22) / 0.28)
        );
        if (emergence <= 0.01) continue;

        if (!staticOnly) {
          f.phase += f.pulseSpeed;
          f.driftPhase += f.driftSpeed;
          f.x += f.vx + Math.sin(f.driftPhase) * 0.22;
          f.y += f.vy + Math.cos(f.driftPhase * 0.8) * 0.14;

          if (f.x < -30) f.x = width + 30;
          if (f.x > width + 30) f.x = -30;
          if (f.y < -30) f.y = height + 30;
          if (f.y > height + 30) f.y = -30;
        }

        const pulse = 0.28 + 0.72 * Math.pow(0.5 + 0.5 * Math.sin(f.phase), 1.6);
        const alpha = emergence * pulse * (0.48 + smoothScroll * 0.42);
        if (alpha <= 0.02) continue;

        const r = f.glowRadius * (0.82 + pulse * 0.28);
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, r);
        grad.addColorStop(0, `${f.palette.glow}${(alpha * 0.92).toFixed(3)})`);
        grad.addColorStop(0.32, `${f.palette.glow}${(alpha * 0.34).toFixed(3)})`);
        grad.addColorStop(1, `${f.palette.glow}0)`);

        ctx.beginPath();
        ctx.arc(f.x, f.y, r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        // Tiny bright core dot
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius * (0.75 + pulse * 0.3), 0, Math.PI * 2);
        ctx.fillStyle = f.palette.core;
        ctx.globalAlpha = Math.min(1, alpha * 1.15);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // 3. Calm falling rainforest leaves with subtle cursor breeze push
      if (!staticOnly) {
        for (let i = 0; i < leaves.length; i += 1) {
          const leaf = leaves[i];
          if (leaf.delay > 0) {
            leaf.delay -= 1;
            continue;
          }

          leaf.swayPhase += leaf.swayFreq;
          leaf.flipPhase += leaf.flipSpeed;
          leaf.rotation += leaf.rotSpeed;

          // Subtle breeze deflection when cursor passes nearby
          const dx = leaf.x - pointer.x;
          const dy = leaf.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 15000 && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / 122) * 0.14;
            leaf.breezeVx += (dx / dist) * force;
          }
          leaf.breezeVx *= 0.95;

          leaf.x += Math.sin(leaf.swayPhase) * leaf.swayAmp + leaf.breezeVx;
          leaf.y += leaf.vy;

          if (leaf.y > height + 80 || leaf.x < -90 || leaf.x > width + 90) {
            leaves[i] = createFallingLeaf(width, height, false);
            continue;
          }

          const foreshortenX = 0.42 + 0.58 * Math.abs(Math.cos(leaf.flipPhase));
          const img = leafImages[leaf.variant];

          ctx.save();
          ctx.translate(leaf.x, leaf.y);
          ctx.rotate(leaf.rotation);
          ctx.scale(foreshortenX, 1);
          ctx.globalAlpha = leaf.alpha;

          if (img && img.complete && img.naturalWidth > 0) {
            const aspect = img.naturalHeight / img.naturalWidth;
            const drawW = leaf.size;
            const drawH = drawW * aspect;
            ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
          } else {
            drawFallbackLeaf(ctx, leaf.size, leaf.variant);
          }
          ctx.restore();
        }
      }
    };

    const loop = () => {
      if (isPaused || reducedMotion) return;
      renderFrame(false);
      rafId = window.requestAnimationFrame(loop);
    };

    const startOrStop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (reducedMotion) {
        renderFrame(true);
      } else if (!isPaused) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    const handleVisibility = () => {
      isPaused = document.hidden;
      startOrStop();
    };

    const handleMotionChange = () => {
      reducedMotion = mq.matches;
      startOrStop();
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('visibilitychange', handleVisibility);
    mq.addEventListener('change', handleMotionChange);

    startOrStop();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('visibilitychange', handleVisibility);
      mq.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[6] h-full w-full"
    />
  );
}
