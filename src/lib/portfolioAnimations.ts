// @ts-nocheck
/* Verbatim animation engines restored from original live portfolio script.js */

export function initPortfolioAnimations() {
  if (typeof window === "undefined") return;
  try {
  const cursorDot = document.querySelector('.cursor-dot');
  const cursorFollower = document.querySelector('.cursor-follower');

  if (cursorDot && cursorFollower && window.matchMedia('(pointer: fine)').matches) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let followerX = mouseX;
    let followerY = mouseY;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
    });

    // Smooth physics loop for trailing follower
    const renderCursor = () => {
      followerX += (mouseX - followerX) * 0.18;
      followerY += (mouseY - followerY) * 0.18;
      cursorFollower.style.transform = `translate(${followerX}px, ${followerY}px) translate(-50%, -50%)`;
      requestAnimationFrame(renderCursor);
    };
    requestAnimationFrame(renderCursor);

    // Expand follower on interactive element hover
    const hoverTargets = document.querySelectorAll('a, button, input, select, textarea, .service-card, .metric-card, .filter-btn');
    hoverTargets.forEach((el) => {
      el.addEventListener('mouseenter', () => cursorFollower.classList.add('is-hovering'));
      el.addEventListener('mouseleave', () => cursorFollower.classList.remove('is-hovering'));
    });
  }
  } catch (e) { console.warn("cursor init:", e); }

  try {
  const parallaxLayers = document.querySelectorAll('.ambient-parallax-layer');
  if (parallaxLayers.length > 0 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let targetScrollY = window.scrollY;
    let currentScrollY = targetScrollY;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;
    let isParallaxRunning = false;

    // Smooth physics loop for ambient parallax
    const renderParallax = () => {
      const scrollDelta = targetScrollY - currentScrollY;
      const mouseDeltaX = targetMouseX - currentMouseX;
      const mouseDeltaY = targetMouseY - currentMouseY;

      // Smooth interpolation
      currentScrollY += scrollDelta * 0.08;
      currentMouseX += mouseDeltaX * 0.05;
      currentMouseY += mouseDeltaY * 0.05;

      parallaxLayers.forEach((layer) => {
        const speedY = parseFloat(layer.getAttribute('data-speed-y') || '0');
        const speedX = parseFloat(layer.getAttribute('data-speed-x') || '0');
        const mouseFactor = parseFloat(layer.getAttribute('data-mouse') || '20');

        const y = (currentScrollY * speedY) + (currentMouseY * mouseFactor);
        const x = (currentScrollY * speedX) + (currentMouseX * mouseFactor);

        layer.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      });

      // Keep running while moving; sleep when settled to preserve CPU & battery
      if (Math.abs(scrollDelta) > 0.1 || Math.abs(mouseDeltaX) > 0.002 || Math.abs(mouseDeltaY) > 0.002) {
        requestAnimationFrame(renderParallax);
      } else {
        isParallaxRunning = false;
      }
    };

    const wakeParallax = () => {
      if (!isParallaxRunning) {
        isParallaxRunning = true;
        requestAnimationFrame(renderParallax);
      }
    };

    // Track scroll
    window.addEventListener('scroll', () => {
      targetScrollY = window.scrollY;
      wakeParallax();
    }, { passive: true });

    // Track subtle mouse movement on desktop
    if (window.matchMedia('(pointer: fine)').matches) {
      window.addEventListener('mousemove', (e) => {
        const halfW = window.innerWidth / 2;
        const halfH = window.innerHeight / 2;
        targetMouseX = (e.clientX - halfW) / halfW;
        targetMouseY = (e.clientY - halfH) / halfH;
        wakeParallax();
      }, { passive: true });
    }

    // Initial render
    wakeParallax();
  }
  } catch (e) { console.warn("parallax init:", e); }

  try {
  // Footer Background: Spiral Galaxy & Nebula Animation (Demo 2)
  const initFooterSpiralGalaxy = () => {
    const footerEl = document.querySelector('footer.footer');
    const canvas = document.getElementById('footer-galaxy-canvas');
    if (!footerEl || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let width = 0;
    let height = 0;
    let t = 0;
    let rafId = null;
    let isVisible = true;
    let lastTime = performance.now();

    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let bgStars = [];
    let spiralStars = [];
    let meteors = [];

    const isDarkTheme = () =>
      document.documentElement.getAttribute('data-theme') === 'dark';

    const seedParticles = () => {
      bgStars = [];
      const bgCount = width < 640 ? 75 : 130;
      for (let i = 0; i < bgCount; i++) {
        bgStars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.5 + 0.35,
          alpha: Math.random() * 0.65 + 0.25,
          twinkleSpeed: Math.random() * 1.8 + 0.7,
          phase: Math.random() * Math.PI * 2,
          depth: Math.random() * 0.8 + 0.2
        });
      }

      spiralStars = [];
      const arms = 3;
      const spiralCount = width < 640 ? 180 : 300;
      for (let i = 0; i < spiralCount; i++) {
        const arm = i % arms;
        const dist = Math.pow(Math.random(), 0.72);
        const angleOffset = (arm * Math.PI * 2) / arms;
        const scatter = (Math.random() - 0.5) * (0.6 - dist * 0.22);
        spiralStars.push({
          dist,
          baseAngle: dist * 4.4 + angleOffset + scatter,
          r: Math.random() * 1.8 + 0.5,
          hue: dist < 0.22 ? 36 : (Math.random() > 0.45 ? 225 : 272),
          alpha: (1 - dist * 0.45) * (0.45 + Math.random() * 0.55)
        });
      }
      meteors = [];
    };

    const resize = () => {
      const rect = footerEl.getBoundingClientRect();
      width = Math.max(300, Math.floor(rect.width));
      height = Math.max(240, Math.floor(rect.height));
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedParticles();
    };

    const drawFrame = (dt) => {
      const dark = isDarkTheme();
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse parallax
      mouse.x += (mouse.targetX - mouse.x) * 0.06;
      mouse.y += (mouse.targetY - mouse.y) * 0.06;

      // 1. Twinkling Background Starfield
      const starRgb = dark ? '226, 232, 240' : '79, 70, 229';
      for (const s of bgStars) {
        const twinkle = 0.55 + 0.45 * Math.sin(t * s.twinkleSpeed + s.phase);
        const px = s.x + mouse.x * 14 * s.depth;
        const py = s.y + mouse.y * 10 * s.depth;
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${starRgb}, ${(s.alpha * twinkle * (dark ? 1 : 0.55)).toFixed(3)})`;
        ctx.fill();
      }

      // 2. Nebula Core Glow
      const cx = width * 0.52 + mouse.x * 22;
      const cy = height * 0.48 + mouse.y * 16;
      const radius = Math.min(width * 0.46, height * 0.9);

      const nebula = ctx.createRadialGradient(cx, cy, 4, cx, cy, radius * 0.9);
      if (dark) {
        nebula.addColorStop(0, 'rgba(251, 146, 60, 0.22)');
        nebula.addColorStop(0.28, 'rgba(139, 92, 246, 0.16)');
        nebula.addColorStop(0.62, 'rgba(56, 189, 248, 0.07)');
        nebula.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else {
        nebula.addColorStop(0, 'rgba(249, 115, 22, 0.14)');
        nebula.addColorStop(0.32, 'rgba(99, 102, 241, 0.12)');
        nebula.addColorStop(0.68, 'rgba(56, 189, 248, 0.05)');
        nebula.addColorStop(1, 'rgba(255, 255, 255, 0)');
      }
      ctx.fillStyle = nebula;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 0.9, 0, Math.PI * 2);
      ctx.fill();

      // 3. Rotating Spiral Galaxy Arms
      const rotSpeed = t * 0.14;
      for (const s of spiralStars) {
        const ang = s.baseAngle + rotSpeed;
        const r = s.dist * radius;
        const px = cx + Math.cos(ang) * r * 1.32;
        const py = cy + Math.sin(ang) * r * 0.5;
        const lum = dark ? 78 : 48;
        const alphaScale = dark ? 0.9 : 0.55;
        ctx.fillStyle = `hsla(${s.hue}, 90%, ${lum}%, ${(s.alpha * alphaScale).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Occasional Shooting Stars
      if (!prefersReducedMotion && Math.random() < dt * 0.42 && meteors.length < 2) {
        meteors.push({
          x: Math.random() * width * 0.75 + width * 0.1,
          y: Math.random() * height * 0.35,
          vx: 240 + Math.random() * 140,
          vy: 95 + Math.random() * 65,
          life: 0,
          maxLife: 0.75 + Math.random() * 0.35
        });
      }

      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        m.life += dt;
        const p = m.life / m.maxLife;
        if (p >= 1) {
          meteors.splice(i, 1);
          continue;
        }
        const alpha = Math.sin(p * Math.PI) * (dark ? 0.85 : 0.55);
        const tailX = m.x - m.vx * 0.11;
        const tailY = m.y - m.vy * 0.11;
        const grad = ctx.createLinearGradient(tailX, tailY, m.x, m.y);
        grad.addColorStop(0, 'rgba(165, 180, 252, 0)');
        grad.addColorStop(1, dark ? `rgba(254, 215, 170, ${alpha.toFixed(2)})` : `rgba(99, 102, 241, ${alpha.toFixed(2)})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(m.x, m.y);
        ctx.stroke();
      }
    };

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      t += dt;
      drawFrame(dt);
      if (isVisible && !prefersReducedMotion) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const startLoop = () => {
      if (prefersReducedMotion) {
        drawFrame(0);
        return;
      }
      if (!rafId && isVisible) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    footerEl.addEventListener('mousemove', (e) => {
      const rect = footerEl.getBoundingClientRect();
      mouse.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouse.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    });

    footerEl.addEventListener('mouseleave', () => {
      mouse.targetX = 0;
      mouse.targetY = 0;
    });

    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(() => {
        resize();
        if (prefersReducedMotion) drawFrame(0);
      });
      ro.observe(footerEl);
    } else {
      window.addEventListener('resize', resize);
    }

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
          if (isVisible) startLoop();
        },
        { threshold: 0.02 }
      );
      io.observe(footerEl);
    }

    resize();
    startLoop();
  };
  initFooterSpiralGalaxy();
  } catch (e) { console.warn("footer galaxy init:", e); }

  try {
  // Hero Background: Kinetic Aurora Waves Animation (Demo 3)
  const initHeroKineticAurora = () => {
    const heroEl = document.getElementById('hero');
    const canvas = document.getElementById('hero-aurora-canvas');
    if (!heroEl || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let width = 0;
    let height = 0;
    let t = 0;
    let rafId = null;
    let isVisible = true;
    let lastTime = performance.now();

    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const isDarkTheme = () =>
      document.documentElement.getAttribute('data-theme') === 'dark';

    const resize = () => {
      const rect = heroEl.getBoundingClientRect();
      width = Math.max(300, Math.floor(rect.width));
      height = Math.max(300, Math.floor(rect.height));
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = () => {
      const dark = isDarkTheme();
      ctx.clearRect(0, 0, width, height);

      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // 1. Ambient Aurora Glow Blobs
      const bx = width * 0.72 + mouse.x * 36;
      const by = height * 0.34 + mouse.y * 24;
      const glowRadius = Math.max(width, height) * 0.56;

      const aurora1 = ctx.createRadialGradient(bx, by, 10, bx, by, glowRadius);
      if (dark) {
        aurora1.addColorStop(0, 'rgba(234, 108, 17, 0.20)');
        aurora1.addColorStop(0.45, 'rgba(37, 99, 235, 0.12)');
        aurora1.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else {
        aurora1.addColorStop(0, 'rgba(234, 108, 17, 0.14)');
        aurora1.addColorStop(0.45, 'rgba(37, 99, 235, 0.08)');
        aurora1.addColorStop(1, 'rgba(255, 255, 255, 0)');
      }
      ctx.fillStyle = aurora1;
      ctx.fillRect(0, 0, width, height);

      const bx2 = width * 0.25 - mouse.x * 24;
      const by2 = height * 0.65 - mouse.y * 18;
      const aurora2 = ctx.createRadialGradient(bx2, by2, 8, bx2, by2, glowRadius * 0.75);
      if (dark) {
        aurora2.addColorStop(0, 'rgba(16, 185, 129, 0.12)');
        aurora2.addColorStop(0.5, 'rgba(37, 99, 235, 0.08)');
        aurora2.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else {
        aurora2.addColorStop(0, 'rgba(0, 168, 37, 0.08)');
        aurora2.addColorStop(0.5, 'rgba(37, 99, 235, 0.05)');
        aurora2.addColorStop(1, 'rgba(255, 255, 255, 0)');
      }
      ctx.fillStyle = aurora2;
      ctx.fillRect(0, 0, width, height);

      // 2. Layered Kinetic Wave Ribbons
      const waves = [
        {
          amp: 28,
          freq: 0.0052,
          speed: 0.95,
          yBase: height * 0.62,
          stroke: dark ? 'rgba(249, 115, 22, 0.34)' : 'rgba(234, 108, 17, 0.26)',
          fillTop: dark ? 'rgba(249, 115, 22, 0.09)' : 'rgba(234, 108, 17, 0.06)'
        },
        {
          amp: 36,
          freq: 0.0041,
          speed: -0.72,
          yBase: height * 0.71,
          stroke: dark ? 'rgba(59, 130, 246, 0.30)' : 'rgba(37, 99, 235, 0.22)',
          fillTop: dark ? 'rgba(59, 130, 246, 0.08)' : 'rgba(37, 99, 235, 0.05)'
        },
        {
          amp: 22,
          freq: 0.0068,
          speed: 1.25,
          yBase: height * 0.80,
          stroke: dark ? 'rgba(16, 185, 129, 0.24)' : 'rgba(0, 168, 37, 0.18)',
          fillTop: dark ? 'rgba(16, 185, 129, 0.06)' : 'rgba(0, 168, 37, 0.04)'
        }
      ];

      for (const wv of waves) {
        ctx.beginPath();
        const step = width < 640 ? 12 : 8;
        for (let x = 0; x <= width; x += step) {
          const y =
            wv.yBase +
            Math.sin(x * wv.freq + t * wv.speed) * wv.amp +
            Math.cos(x * wv.freq * 0.6 - t * wv.speed * 0.5) * (wv.amp * 0.35) +
            mouse.y * 14;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = wv.stroke;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Subtle ribbon wash below the wave curve
        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
        ctx.closePath();
        const wash = ctx.createLinearGradient(0, wv.yBase - wv.amp, 0, height);
        wash.addColorStop(0, wv.fillTop);
        wash.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = wash;
        ctx.fill();
      }
    };

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      t += dt;
      drawFrame();
      if (isVisible && !prefersReducedMotion) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const startLoop = () => {
      if (prefersReducedMotion) {
        drawFrame();
        return;
      }
      if (!rafId && isVisible) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    heroEl.addEventListener('mousemove', (e) => {
      const rect = heroEl.getBoundingClientRect();
      mouse.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouse.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    });

    heroEl.addEventListener('mouseleave', () => {
      mouse.targetX = 0;
      mouse.targetY = 0;
    });

    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(() => {
        resize();
        if (prefersReducedMotion) drawFrame();
      });
      ro.observe(heroEl);
    } else {
      window.addEventListener('resize', resize);
    }

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
          if (isVisible) startLoop();
        },
        { threshold: 0.02 }
      );
      io.observe(heroEl);
    }

    resize();
    startLoop();
  };
  initHeroKineticAurora();
  } catch (e) { console.warn("hero aurora init:", e); }
}
