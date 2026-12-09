/* ==========================================================================
   HNMC — 3D Spatial Sanctuary & Kinetic Motion Engine (Zero Dependencies)
   Inspired by Awwwards SOTD healthcare experiences (Neko Health / Vibrant Wellness)
   - Live 3D perspective-projected Cradling-Arc Point-Cloud & Pulse Sculpture
   - Spring-damped 3D multi-layer card/portal tilt ([data-tilt-3d])
   - Scroll-driven 3D unfolding & orbital compass ([data-scroll-morph], [data-scroll-orbit])
   - Weighted micro-magnetic CTA buttons ([data-magnetic])
   - Full prefers-reduced-motion & off-screen pause optimization
   ========================================================================== */

(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  /* ------------------------------------------------------------------------
     1. Live 3D Biomorphic Cradling-Arc Point Cloud (Canvas 3D)
     ------------------------------------------------------------------------ */
  function initSanctuaryCanvas(canvas) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const theme = canvas.dataset.theme || 'light';
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let inView = true;
    let rafId = null;

    // Generate 3D points along twin cradling torus-arc ribbons + gentle floating sanctuary nodes
    const points = [];
    const ribbonCount = 2;
    const perRibbon = 68;

    for (let r = 0; r < ribbonCount; r++) {
      const radius = r === 0 ? 185 : 142;
      const tilt = r === 0 ? 0.42 : -0.52;
      const color =
        r === 0
          ? (theme === 'dark' ? [146, 212, 206] : [25, 107, 115])
          : (theme === 'dark' ? [154, 204, 118] : [111, 160, 75]);

      for (let i = 0; i < perRibbon; i++) {
        // Open cradling arc (~290 degrees) echoing the protective curve of emblem.png
        const t = (i / (perRibbon - 1)) * Math.PI * 1.62 - Math.PI * 0.81;
        const spread = (Math.sin(i * 1.7) * 14);
        const x = Math.cos(t) * (radius + spread);
        const y0 = Math.sin(t) * (radius + spread);
        const z0 = Math.sin(t * 2 + r) * 38;

        // Apply ribbon tilt around X axis
        const y = y0 * Math.cos(tilt) - z0 * Math.sin(tilt);
        const z = y0 * Math.sin(tilt) + z0 * Math.cos(tilt);

        const isAmber = i % 13 === 0;
        const isHeart = r === 0 && i === Math.floor(perRibbon * 0.5);

        points.push({
          x,
          y,
          z,
          ribbon: r,
          idx: i,
          size: isHeart ? 4.4 : isAmber ? 3.0 : 2.1,
          color: isHeart ? [197, 54, 49] : isAmber ? [227, 166, 52] : color,
          phase: i * 0.18 + r * 1.4,
          isHeart
        });
      }
    }

    // Subtle organic ambient healing motes in 3D sphere
    for (let m = 0; m < 34; m++) {
      const phi = Math.acos(1 - (2 * (m + 0.5)) / 34);
      const theta = Math.PI * (1 + Math.sqrt(5)) * m;
      const rad = 105 + (m % 5) * 26;
      points.push({
        x: Math.sin(phi) * Math.cos(theta) * rad,
        y: Math.sin(phi) * Math.sin(theta) * rad,
        z: Math.cos(phi) * rad,
        ribbon: -1,
        idx: m,
        size: 1.6 + (m % 3) * 0.5,
        color: m % 3 === 0 ? [227, 166, 52] : (theme === 'dark' ? [184, 224, 220] : [25, 107, 115]),
        phase: m * 0.4,
        isHeart: false
      });
    }

    let targetRotX = 0.14;
    let targetRotY = -0.22;
    let curRotX = targetRotX;
    let curRotY = targetRotY;
    let time = 0;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reducedMotion) drawFrame();
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });

    // Re-align 3D sculpture immediately when switching AR (RTL) <-> EN (LTR)
    if ('MutationObserver' in window) {
      const dirObs = new MutationObserver(() => {
        if (reducedMotion) drawFrame();
      });
      dirObs.observe(document.documentElement, { attributes: true, attributeFilter: ['dir'] });
    }

    if (finePointer && !reducedMotion) {
      window.addEventListener(
        'pointermove',
        (e) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          targetRotY = nx * 0.72;
          targetRotX = -ny * 0.52;
        },
        { passive: true }
      );
    }

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          inView = entries[0].isIntersecting;
          if (inView && !reducedMotion && !rafId) loop();
        },
        { threshold: 0.01 }
      );
      obs.observe(canvas);
    }

    function drawFrame() {
      if (width <= 1 || height <= 1 || canvas.offsetParent === null) return;
      ctx.clearRect(0, 0, width, height);

      const isRtl = document.documentElement.dir === 'rtl';
      const scale = Math.min(width, height) / 375;
      const cx =
        theme === 'dark'
          ? width * (isRtl ? 0.28 : 0.72)
          : width * (isRtl ? 0.27 : 0.73);
      const cy = height * 0.5;
      const fov = 560;

      // Smooth spring towards mouse + gentle autonomous orbital breathing
      const autoY = Math.sin(time * 0.35) * 0.28 + time * 0.08;
      const autoX = Math.cos(time * 0.26) * 0.14;
      curRotX += (targetRotX + autoX - curRotX) * 0.045;
      curRotY += (targetRotY + autoY - curRotY) * 0.045;

      const cosX = Math.cos(curRotX);
      const sinX = Math.sin(curRotX);
      const cosY = Math.cos(curRotY);
      const sinY = Math.sin(curRotY);

      const projected = new Array(points.length);
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const breathe = Math.sin(time * 1.15 + p.phase) * 5.5;
        const px = p.x * scale;
        const py = (p.y + breathe) * scale;
        const pz = p.z * scale;

        // Rotate Y then X
        const x1 = px * cosY - pz * sinY;
        const z1 = px * sinY + pz * cosY;
        const y2 = py * cosX - z1 * sinX;
        const z2 = py * sinX + z1 * cosX;

        const persp = fov / (fov + z2 + 240);
        projected[i] = {
          sx: cx + x1 * persp,
          sy: cy + y2 * persp,
          z: z2,
          persp,
          p
        };
      }

      // Draw crisp cradling ribbon curves connecting sequential points
      for (let r = 0; r < ribbonCount; r++) {
        ctx.beginPath();
        let started = false;
        for (let i = 0; i < projected.length; i++) {
          const item = projected[i];
          if (item.p.ribbon !== r) continue;
          if (!started) {
            ctx.moveTo(item.sx, item.sy);
            started = true;
          } else {
            ctx.lineTo(item.sx, item.sy);
          }
        }
        ctx.strokeStyle =
          r === 0
            ? (theme === 'dark' ? 'rgba(146, 212, 206, 0.24)' : 'rgba(25, 107, 115, 0.18)')
            : (theme === 'dark' ? 'rgba(154, 204, 118, 0.22)' : 'rgba(111, 160, 75, 0.22)');
        ctx.lineWidth = r === 0 ? 1.5 : 1.15;
        ctx.stroke();
      }

      // Depth-sort particles back-to-front
      projected.sort((a, b) => b.z - a.z);

      for (let i = 0; i < projected.length; i++) {
        const { sx, sy, persp, p } = projected[i];
        const depthAlpha = Math.max(0.14, Math.min(0.92, (persp - 0.42) * 1.45));
        const rad = Math.max(0.9, p.size * persp * 1.15);

        if (p.isHeart) {
          // Living calm pulse halo for the single heartbeat node
          const pulse = 1 + Math.sin(time * 2.6) * 0.42;
          ctx.beginPath();
          ctx.arc(sx, sy, rad * 2.4 * pulse, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(197, 54, 49, ${(0.16 * depthAlpha).toFixed(3)})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(sx, sy, rad, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color[0]}, ${p.color[1]}, ${p.color[2]}, ${depthAlpha.toFixed(3)})`;
        ctx.fill();
      }
    }

    function loop() {
      if (!inView) {
        rafId = null;
        return;
      }
      time += 0.016;
      drawFrame();
      rafId = requestAnimationFrame(loop);
    }

    if (reducedMotion) {
      drawFrame();
    } else {
      loop();
    }
  }

  document.querySelectorAll('canvas[data-sanctuary-3d]').forEach(initSanctuaryCanvas);

  /* ------------------------------------------------------------------------
     2. Interactive 3D Perspective Tilt with Specular Sheen ([data-tilt-3d])
     ------------------------------------------------------------------------ */
  if (finePointer && !reducedMotion) {
    document.querySelectorAll('[data-tilt-3d]').forEach((el) => {
      const maxDeg = parseFloat(el.dataset.tiltMax) || 7;
      let rect = null;
      let raf = null;
      let tx = 0;
      let ty = 0;
      let cx = 0;
      let cy = 0;
      let active = false;

      function animate() {
        cx += (tx - cx) * 0.12;
        cy += (ty - cy) * 0.12;
        el.style.transform = `perspective(1200px) rotateX(${cx.toFixed(2)}deg) rotateY(${cy.toFixed(2)}deg)`;
        if (active || Math.abs(tx - cx) > 0.04 || Math.abs(ty - cy) > 0.04) {
          raf = requestAnimationFrame(animate);
        } else {
          el.style.transform = '';
          raf = null;
        }
      }

      el.addEventListener('pointerenter', () => {
        rect = el.getBoundingClientRect();
        active = true;
        if (!raf) animate();
      });

      el.addEventListener('pointermove', (e) => {
        if (!rect) rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        ty = (px - 0.5) * maxDeg * 2;
        tx = -(py - 0.5) * maxDeg * 2;
        el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      });

      el.addEventListener('pointerleave', () => {
        active = false;
        tx = 0;
        ty = 0;
        rect = null;
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Scroll-Driven 3D Morphing, Turning & Orbital Compass
     ------------------------------------------------------------------------ */
  const morphEls = Array.from(document.querySelectorAll('[data-scroll-morph]'));
  const orbitEls = Array.from(document.querySelectorAll('[data-scroll-orbit]'));

  if (!reducedMotion && (morphEls.length || orbitEls.length)) {
    let ticking = false;
    const onScroll = () => {
      const vh = window.innerHeight;
      const isRtl = document.documentElement.dir === 'rtl';

      morphEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) return;
        // 0 when entering bottom -> 1 when centered
        const p = Math.max(0, Math.min(1, (vh - rect.top) / (vh * 0.72)));
        const ease = 1 - Math.pow(1 - p, 3);
        const dirSign = isRtl ? -1 : 1;
        const rotY = (1 - ease) * 14 * dirSign;
        const rotX = (1 - ease) * 6;
        const scale = 0.93 + ease * 0.07;
        el.style.transform = `perspective(1200px) rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      });

      orbitEls.forEach((el) => {
        const container = el.closest('section') || el.parentElement;
        const rect = container.getBoundingClientRect();
        const total = rect.height + vh;
        const passed = vh - rect.top;
        const p = Math.max(0, Math.min(1, passed / total));
        const deg = p * 220;
        el.style.transform = `rotate(${deg.toFixed(1)}deg)`;
      });

      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(onScroll);
          ticking = true;
        }
      },
      { passive: true }
    );
    onScroll();
  }

  /* ------------------------------------------------------------------------
     4. Weighted Micro-Magnetic Buttons ([data-magnetic])
     ------------------------------------------------------------------------ */
  if (finePointer && !reducedMotion) {
    document.querySelectorAll('[data-magnetic]').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = ((e.clientX - r.left) / r.width - 0.5) * 10;
        const dy = ((e.clientY - r.top) / r.height - 0.5) * 7;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  }
})();
