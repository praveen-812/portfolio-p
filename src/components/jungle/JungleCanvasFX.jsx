import { useEffect, useRef } from 'react';

const LEAF_SRC = '/images/jungle/leaf-1.webp';

function createFirefly(width, height, index) {
  const palettes = [
    { core: '#FFF3C4', glow: 'rgba(233, 196, 106, ' },
    { core: '#F0CF7A', glow: 'rgba(214, 168, 79, ' },
    { core: '#DCF2AE', glow: 'rgba(199, 232, 139, ' },
  ];
  const palette = palettes[index % palettes.length];
  const nearEdge = index < 10;
  const x = nearEdge
    ? Math.random() < 0.5
      ? Math.random() * width * 0.25
      : width - Math.random() * width * 0.25
    : Math.random() * width;
  const y = nearEdge
    ? height * 0.28 + Math.random() * height * 0.68
    : Math.random() * height;

  return {
    x,
    y,
    vx: (Math.random() - 0.5) * 0.2,
    vy: (Math.random() - 0.5) * 0.14 - 0.03,
    radius: 1.2 + Math.random() * 1.9,
    glowRadius: 9 + Math.random() * 12,
    phase: Math.random() * Math.PI * 2,
    pulseSpeed: 0.009 + Math.random() * 0.014,
    driftPhase: Math.random() * Math.PI * 2,
    driftSpeed: 0.006 + Math.random() * 0.009,
    palette,
    threshold: index < 10 ? 0 : (index - 8) / 26,
  };
}

function createPollenMote(width, height) {
  return {
    x: Math.random() * width,
    y: Math.random() * height * 0.85,
    vx: 0.07 + Math.random() * 0.14,
    vy: -0.05 - Math.random() * 0.1,
    radius: 0.7 + Math.random() * 1.2,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.15 + Math.random() * 0.3,
  };
}

function createFallingLeaf(width, height, initial = false) {
  return {
    x: Math.random() * width,
    y: initial ? Math.random() * height : -50 - Math.random() * 140,
    vy: 0.42 + Math.random() * 0.34,
    swayAmp: 0.45 + Math.random() * 0.6,
    swayFreq: 0.012 + Math.random() * 0.012,
    swayPhase: Math.random() * Math.PI * 2,
    rotation: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.014,
    flipPhase: Math.random() * Math.PI * 2,
    flipSpeed: 0.015 + Math.random() * 0.018,
    size: 20 + Math.random() * 14,
    breezeVx: 0,
    alpha: 0.58 + Math.random() * 0.22,
    delay: initial ? 0 : Math.random() * 220,
  };
}

export default function JungleCanvasFX() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = mq.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const isMobile = width < 768;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Only load falling leaf sprite on desktop/tablet to keep mobile ultra-fast
    let leafImg = null;
    if (!isMobile) {
      leafImg = new Image();
      leafImg.decoding = 'async';
      leafImg.src = LEAF_SRC;
    }

    const fireflyCount = isMobile ? 16 : 30;
    const pollenCount = isMobile ? 8 : 18;
    const leafCount = isMobile ? 0 : 2;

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
    let targetScroll = 0;
    let smoothScroll = 0;

    const updateScrollTarget = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      targetScroll = max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0;
    };
    updateScrollTarget();
    smoothScroll = targetScroll;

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
      smoothScroll += (targetScroll - smoothScroll) * 0.08;

      // 1. Sunlit pollen dust motes
      const pollenFactor = Math.max(0.12, 1 - smoothScroll * 1.1);
      for (let i = 0; i < pollens.length; i += 1) {
        const m = pollens[i];
        if (!staticOnly) {
          m.phase += 0.015;
          m.x += m.vx + Math.sin(m.phase) * 0.07;
          m.y += m.vy;
          if (m.x > width + 10) m.x = -10;
          if (m.y < -10) {
            m.y = height * 0.9;
            m.x = Math.random() * width;
          }
        }
        const a = m.alpha * pollenFactor * (0.65 + 0.35 * Math.sin(m.phase));
        if (a <= 0.015) continue;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(246, 226, 163, ${a.toFixed(3)})`;
        ctx.fill();
      }

      // 2. Warm golden-amber fireflies
      for (let i = 0; i < fireflies.length; i += 1) {
        const f = fireflies[i];
        const emergence = Math.max(0, Math.min(1, (smoothScroll - f.threshold + 0.24) / 0.28));
        if (emergence <= 0.02) continue;

        if (!staticOnly) {
          f.phase += f.pulseSpeed;
          f.driftPhase += f.driftSpeed;
          f.x += f.vx + Math.sin(f.driftPhase) * 0.2;
          f.y += f.vy + Math.cos(f.driftPhase * 0.8) * 0.13;

          if (f.x < -30) f.x = width + 30;
          if (f.x > width + 30) f.x = -30;
          if (f.y < -30) f.y = height + 30;
          if (f.y > height + 30) f.y = -30;
        }

        const pulse = 0.28 + 0.72 * Math.pow(0.5 + 0.5 * Math.sin(f.phase), 1.6);
        const alpha = emergence * pulse * (0.45 + smoothScroll * 0.42);
        if (alpha <= 0.02) continue;

        const r = f.glowRadius * (0.85 + pulse * 0.24);
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, r);
        grad.addColorStop(0, `${f.palette.glow}${(alpha * 0.88).toFixed(3)})`);
        grad.addColorStop(0.35, `${f.palette.glow}${(alpha * 0.28).toFixed(3)})`);
        grad.addColorStop(1, `${f.palette.glow}0)`);

        ctx.beginPath();
        ctx.arc(f.x, f.y, r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius * (0.78 + pulse * 0.26), 0, Math.PI * 2);
        ctx.fillStyle = f.palette.core;
        ctx.globalAlpha = Math.min(1, alpha * 1.1);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // 3. Calm falling rainforest leaves (desktop/tablet only)
      if (!staticOnly && leafImg && leafImg.complete && leafImg.naturalWidth > 0) {
        const aspect = leafImg.naturalHeight / leafImg.naturalWidth;
        for (let i = 0; i < leaves.length; i += 1) {
          const leaf = leaves[i];
          if (leaf.delay > 0) {
            leaf.delay -= 1;
            continue;
          }

          leaf.swayPhase += leaf.swayFreq;
          leaf.flipPhase += leaf.flipSpeed;
          leaf.rotation += leaf.rotSpeed;

          const dx = leaf.x - pointer.x;
          const dy = leaf.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 14000 && distSq > 1) {
            const dist = Math.sqrt(distSq);
            leaf.breezeVx += (dx / dist) * (1 - dist / 118) * 0.12;
          }
          leaf.breezeVx *= 0.95;

          leaf.x += Math.sin(leaf.swayPhase) * leaf.swayAmp + leaf.breezeVx;
          leaf.y += leaf.vy;

          if (leaf.y > height + 70 || leaf.x < -80 || leaf.x > width + 80) {
            leaves[i] = createFallingLeaf(width, height, false);
            continue;
          }

          const foreshortenX = 0.45 + 0.55 * Math.abs(Math.cos(leaf.flipPhase));
          const drawW = leaf.size;
          const drawH = drawW * aspect;

          ctx.save();
          ctx.translate(leaf.x, leaf.y);
          ctx.rotate(leaf.rotation);
          ctx.scale(foreshortenX, 1);
          ctx.globalAlpha = leaf.alpha;
          ctx.drawImage(leafImg, -drawW / 2, -drawH / 2, drawW, drawH);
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
    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    if (!isMobile) {
      window.addEventListener('mousemove', handleMove, { passive: true });
      document.addEventListener('mouseleave', handleLeave);
    }
    document.addEventListener('visibilitychange', handleVisibility);
    mq.addEventListener('change', handleMotionChange);

    startOrStop();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', updateScrollTarget);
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
