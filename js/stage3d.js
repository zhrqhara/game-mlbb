\/* === PREMIUM 3D LAN ARENA STAGE ENGINE (Zero External Dependencies) === */
(function() {
  window.stage3dFXEnabled = localStorage.getItem('lod_stage3d_fx') !== 'off';
  let canvas = null;
  let ctx = null;
  let rafId = null;
  let particles = [];
  let shockwaves = [];
  let w = 0, h = 0;

  function themeColorPalette() {
    const t = document.body?.getAttribute('data-stage3d-theme') || 'mpl';
    if (t === 'mseries') return ['#fbbf24', '#f59e0b', '#fef08a', '#f43f5e'];
    if (t === 'msc') return ['#34d399', '#10b981', '#6ee7b7', '#38bdf8'];
    if (t === 'mct') return ['#f472b6', '#e879f9', '#38bdf8', '#fbbf24'];
    return ['#38bdf8', '#60a5fa', '#a855f7', '#f43f5e'];
  }

  function resize() {
    if (!canvas) return;
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  function spawnAmbientEmber() {
    const pal = themeColorPalette();
    return {
      x: Math.random() * (w || 1280),
      y: (h || 720) + Math.random() * 80,
      vx: (Math.random() - 0.5) * 0.45,
      vy: -(0.35 + Math.random() * 0.75),
      r: 1.0 + Math.random() * 2.1,
      a: 0.18 + Math.random() * 0.42,
      color: pal[Math.floor(Math.random() * pal.length)],
      life: 1
    };
  }

  window.triggerStage3DBurst = function(colorHex, intensity) {
    if (!window.stage3dFXEnabled || document.hidden || !canvas) return;
    const cx = w * (0.28 + Math.random() * 0.44);
    const cy = h * (0.24 + Math.random() * 0.36);
    const count = Math.min(36, intensity || 18);
    const col = colorHex || themeColorPalette()[0];
    shockwaves.push({ x: cx, y: cy, r: 10, maxR: 150 + count * 3, alpha: 0.75, color: col });
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
      const spd = 1.6 + Math.random() * 4.2;
      particles.push({
        x: cx, y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.6,
        r: 1.8 + Math.random() * 2.8,
        a: 0.95,
        decay: 0.018 + Math.random() * 0.015,
        color: col,
        burst: true
      });
    }
    if (particles.length > 140) particles.splice(0, particles.length - 140);
  };

  function tick() {
    if (!window.stage3dFXEnabled || document.hidden) {
      rafId = requestAnimationFrame(tick);
      return;
    }
    if (ctx && w > 0 && h > 0) {
      ctx.clearRect(0, 0, w, h);

      // Keep subtle ambient arena embers floating only when Draft/Live/Walkout/Trophy active
      const liveEl = document.getElementById('live-match-stage');
      const draftEl = document.getElementById('draft-stage');
      const walkEl = document.getElementById('tour-walkout-overlay');
      const trophyEl = document.getElementById('trophy-confetti-overlay');
      const activeScene =
        (walkEl && !walkEl.classList.contains('hidden')) ||
        (trophyEl && !trophyEl.classList.contains('hidden')) ||
        (liveEl && !liveEl.classList.contains('hidden')) ||
        (draftEl && !draftEl.classList.contains('hidden'));

      if (activeScene && particles.length < 28 && Math.random() < 0.28) {
        particles.push(spawnAmbientEmber());
      }

      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const s = shockwaves[i];
        s.r += 7.5;
        s.alpha *= 0.91;
        if (s.alpha < 0.03 || s.r > s.maxR) {
          shockwaves.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.strokeStyle = s.color;
        ctx.globalAlpha = s.alpha;
        ctx.lineWidth = 2.4;
        ctx.stroke();
        ctx.restore();
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.burst) {
          p.vy += 0.08;
          p.a -= p.decay;
        } else if (p.y < -20 || !activeScene) {
          p.a -= 0.025;
        }
        if (p.a <= 0.01) {
          particles.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = p.a;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
    rafId = requestAnimationFrame(tick);
  }

  function applyFXClass() {
    document.body.classList.toggle('stage3d-fx-off', !window.stage3dFXEnabled);
    const btn = document.getElementById('stage3d-fx-toggle-btn');
    if (btn) {
      btn.textContent = window.stage3dFXEnabled ? '✨ 3D FX: ON' : '✨ 3D FX: OFF';
      btn.classList.toggle('text-amber-300', window.stage3dFXEnabled);
      btn.classList.toggle('text-slate-400', !window.stage3dFXEnabled);
    }
  }

  window.toggleStage3DFX = function() {
    window.stage3dFXEnabled = !window.stage3dFXEnabled;
    localStorage.setItem('lod_stage3d_fx', window.stage3dFXEnabled ? 'on' : 'off');
    applyFXClass();
    if (!window.stage3dFXEnabled && ctx) ctx.clearRect(0, 0, w, h);
  };

  function syncThemeAttr() {
    try {
      const s = (typeof state !== 'undefined' && state && state.circuitStage) ? String(state.circuitStage).toLowerCase() : 'mpl';
      const mapped = s.includes('mseries') || s.includes('m8') ? 'mseries' : (s.includes('msc') ? 'msc' : (s.includes('mct') || s.includes('preintl') ? 'mct' : 'mpl'));
      document.body.setAttribute('data-stage3d-theme', mapped);
    } catch (e) {}
  }

  function injectStage3DMarkup() {
    // 1. Canvas overlay for embers & burst shockwaves
    if (!document.getElementById('stage3d-fx-canvas')) {
      canvas = document.createElement('canvas');
      canvas.id = 'stage3d-fx-canvas';
      document.body.appendChild(canvas);
      ctx = canvas.getContext('2d');
      resize();
      window.addEventListener('resize', resize);
    }

    // 2. Enhance Walkout Stage with 3D floor grid, sweeping spotlights & holographic ring
    const walkout = document.getElementById('tour-walkout-overlay');
    if (walkout && !walkout.querySelector('.stage3d-floor-grid')) {
      walkout.classList.add('stage3d-persp');
      const grid = document.createElement('div');
      grid.className = 'stage3d-floor-grid';
      const beamL = document.createElement('div');
      beamL.className = 'stage3d-beam stage3d-beam-blue';
      const beamR = document.createElement('div');
      beamR.className = 'stage3d-beam stage3d-beam-red';
      walkout.insertBefore(beamR, walkout.firstChild);
      walkout.insertBefore(beamL, walkout.firstChild);
      walkout.insertBefore(grid, walkout.firstChild);
      ['tour-walkout-blue', 'tour-walkout-red'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.add('stage3d-tilt-card', 'relative', 'z-10');
      });
    }

    // 3. Enhance Trophy Lift Overlay with 3D rotating holographic podium & beams
    const trophy = document.getElementById('trophy-confetti-overlay');
    if (trophy && !trophy.querySelector('.stage3d-holo-ring')) {
      trophy.classList.add('stage3d-persp');
      const beamL = document.createElement('div');
      beamL.className = 'stage3d-beam stage3d-beam-blue';
      const beamR = document.createElement('div');
      beamR.className = 'stage3d-beam stage3d-beam-red';
      trophy.insertBefore(beamR, trophy.firstChild);
      trophy.insertBefore(beamL, trophy.firstChild);
      const card = trophy.querySelector('.relative.z-10');
      if (card) {
        const ring = document.createElement('div');
        ring.className = 'stage3d-holo-ring mb-2';
        ring.setAttribute('aria-hidden', 'true');
        card.insertBefore(ring, card.firstChild);
      }
    }

    // 4. Add animated LED ribbon above Draft Booth Stage
    const booth = document.getElementById('booth-stage-players');
    if (booth && booth.parentElement && !booth.parentElement.querySelector('.stage3d-led-ribbon')) {
      const wrap = booth.parentElement;
      wrap.classList.add('relative', 'overflow-hidden', 'stage3d-persp');
      const ribbon = document.createElement('div');
      ribbon.className = 'stage3d-led-ribbon mb-2';
      wrap.insertBefore(ribbon, booth);
      const grid = document.createElement('div');
      grid.className = 'stage3d-floor-grid';
      wrap.insertBefore(grid, wrap.firstChild);
      booth.classList.add('relative', 'z-10');
    }

    // 5. Add 3D FX ON/OFF toggle button inside broadcast bar
    const wpWrap = document.getElementById('live-broadcast-winprob-wrap');
    if (wpWrap && !document.getElementById('stage3d-fx-toggle-btn')) {
      const row = wpWrap.querySelector('.flex.items-center.justify-between');
      if (row) {
        const btn = document.createElement('button');
        btn.id = 'stage3d-fx-toggle-btn';
        btn.type = 'button';
        btn.className = 'px-2 py-0.5 rounded bg-white/5 hover:bg-white/15 border border-white/15 font-mono text-[9px] font-bold text-amber-300 cursor-pointer transition shrink-0';
        btn.textContent = window.stage3dFXEnabled ? '✨ 3D FX: ON' : '✨ 3D FX: OFF';
        btn.addEventListener('click', window.toggleStage3DFX);
        row.appendChild(btn);
      }
    }
  }

  // Interactive 3D parallax tilt on mousemove for booth & walkout cards
  document.addEventListener('mousemove', (e) => {
    if (!window.stage3dFXEnabled) return;
    const card = e.target && e.target.closest ? e.target.closest('.stage3d-tilt-card') : null;
    if (!card) return;
    const r = card.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(700px) rotateY(${(x * 10).toFixed(2)}deg) rotateX(${(-y * 10).toFixed(2)}deg) translateZ(6px)`;
  });
  document.addEventListener('mouseleave', () => {
    document.querySelectorAll('.stage3d-tilt-card').forEach(c => { c.style.transform = ''; });
  });

  // Trigger 3D shockwave ring on Draft lock clicks
  document.addEventListener('click', (e) => {
    if (!window.stage3dFXEnabled) return;
    const btn = e.target && e.target.closest ? e.target.closest('#draft-stage button') : null;
    if (btn) {
      const ds = document.getElementById('booth-stage-players');
      if (ds && ds.parentElement) {
        const ring = document.createElement('div');
        ring.className = 'stage3d-shockwave-ring';
        ds.parentElement.appendChild(ring);
        setTimeout(() => ring.remove(), 600);
      }
      window.triggerStage3DBurst(themeColorPalette()[0], 10);
    }
  });

  // Hook burst VFX into Broadcast Kill Feed (non-destructive)
  function hookKillFeedVFX() {
    if (typeof window.pushBroadcastKillFeed === 'function' && !window._stage3dKFHooked) {
      window._stage3dKFHooked = true;
      const _orig = window.pushBroadcastKillFeed;
      window.pushBroadcastKillFeed = function(evt) {
        const res = _orig.apply(this, arguments);
        if (evt) {
          if (evt.type === 'fb') window.triggerStage3DBurst('#fbbf24', 22);
          else if (evt.type === 'savage') window.triggerStage3DBurst('#e879f9', 34);
          else if (evt.type === 'maniac') window.triggerStage3DBurst('#f43f5e', 28);
          else if (evt.type === 'triple') window.triggerStage3DBurst('#f97316', 22);
          else if (evt.type === 'double') window.triggerStage3DBurst('#38bdf8', 16);
          else if (evt.type === 'wipe') window.triggerStage3DBurst('#ef4444', 36);
        }
        return res;
      };
    }
  }

  function hookThemeAndCelebration() {
    if (typeof window.applyArenaStageTheme === 'function' && !window._stage3dThemeHooked) {
      window._stage3dThemeHooked = true;
      const _origTheme = window.applyArenaStageTheme;
      window.applyArenaStageTheme = function(k) {
        const res = _origTheme.apply(this, arguments);
        if (k) document.body.setAttribute('data-stage3d-theme', k);
        else syncThemeAttr();
        return res;
      };
    }
    if (typeof window.showChampionshipConfetti === 'function' && !window._stage3dTrophyHooked) {
      window._stage3dTrophyHooked = true;
      const _origTrophy = window.showChampionshipConfetti;
      window.showChampionshipConfetti = function() {
        const res = _origTrophy.apply(this, arguments);
        window.triggerStage3DBurst('#fbbf24', 36);
        setTimeout(() => window.triggerStage3DBurst('#38bdf8', 26), 350);
        return res;
      };
    }
  }

  function boot() {
    injectStage3DMarkup();
    applyFXClass();
    syncThemeAttr();
    hookKillFeedVFX();
    hookThemeAndCelebration();
    if (!rafId) rafId = requestAnimationFrame(tick);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
