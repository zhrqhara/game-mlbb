function getArenaThemeMeta() {
      const st = state?.circuitStage || 'regular';
      if (st === 'mseries') return { key: 'mseries', label: '👑 M-SERIES WORLD STAGE', color: 'bg-amber-500/20 border-amber-400/50 text-amber-200' };
      if (st === 'msc') return { key: 'msc', label: '💠 MSC INTERNATIONAL ARENA', color: 'bg-cyan-500/20 border-cyan-400/50 text-cyan-200' };
      if (st === 'preintl' && state?.preIntlMode === 'mct') return { key: 'mct', label: '🌏 MCT SEA QUALIFIER STAGE', color: 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200' };
      if (st === 'playoffs') return { key: 'mseries', label: '🔥 MPL PLAYOFFS MAIN STAGE', color: 'bg-amber-500/20 border-amber-400/50 text-amber-200' };
      return { key: 'mpl', label: '⚔️ MPL STUDIO ARENA', color: 'bg-sky-500/20 border-sky-400/40 text-sky-200' };
    }

    function applyArenaStageTheme() {
      const meta = getArenaThemeMeta();
      const liveEl = document.getElementById('live-match-stage');
      const draftEl = document.getElementById('draft-stage');
      if (liveEl) liveEl.setAttribute('data-arena-theme', meta.key);
      if (draftEl) draftEl.setAttribute('data-arena-theme', meta.key);
      const pill = document.getElementById('live-arena-theme-pill');
      if (pill) {
        pill.textContent = meta.label;
        pill.className = `px-2 py-0.5 rounded border font-extrabold text-[9px] tracking-wider ${meta.color}`;
      }
    }

    function triggerArenaShake() {
      const liveEl = document.getElementById('live-match-stage');
      if (!liveEl) return;
      liveEl.classList.remove('arena-shake-active');
      void liveEl.offsetWidth;
      liveEl.classList.add('arena-shake-active');
    }

    function showCasterBroadcastBanner(text, shake = false) {
      const banner = document.getElementById('live-caster-banner');
      if (!banner) return;
      banner.textContent = text;
      banner.classList.remove('hidden', 'caster-banner-pop');
      void banner.offsetWidth;
      banner.classList.add('caster-banner-pop');
      if (shake) triggerArenaShake();
      clearTimeout(banner._hideT);
      banner._hideT = setTimeout(() => banner.classList.add('hidden'), 2900);
    }

    function showWalkoutStageIntro() {
      const overlay = document.getElementById('tour-walkout-overlay');
      const blueBox = document.getElementById('tour-walkout-blue');
      const redBox = document.getElementById('tour-walkout-red');
      const themeLabel = document.getElementById('tour-walkout-theme-label');
      if (!overlay || !blueBox || !redBox || !state?.userTeam || !state?.series?.opp) return;

      const meta = getArenaThemeMeta();
      if (themeLabel) themeLabel.textContent = `${meta.label} • GAME ${state.series.gameNum || 1} (BO${state.series.formatBO || 3})`;

      const starters = typeof getStarters === 'function' ? getStarters() : [];
      const opp = state.series.opp;
      const oppFull = (typeof findAnyClubById === 'function' ? findAnyClubById(opp.id) : null) || opp;
      const oppStarters = (oppFull.players || []).filter(p => p.starter).slice(0, 5);

      blueBox.innerHTML = `
        <div class="text-xl font-black text-sky-300">${state.userTeam.name}</div>
        <div class="text-[10px] font-mono text-slate-400">${state.userTeam.leagueName || 'MPL'} • OVR ${typeof calcTeamOVR === 'function' ? calcTeamOVR() : 85}</div>
        <div class="space-y-1 pt-1">
          ${starters.slice(0,5).map(p => `<div class="flex justify-between text-xs px-2 py-1 rounded bg-sky-500/10"><span class="font-bold text-white">${p.ign}</span><span class="font-mono text-sky-300">${p.role}</span></div>`).join('')}
        </div>
      `;
      redBox.innerHTML = `
        <div class="text-xl font-black text-rose-300 text-right">${opp.name}</div>
        <div class="text-[10px] font-mono text-slate-400 text-right">${opp.region || 'SEA'} • OVR ${opp.ovr || 85}</div>
        <div class="space-y-1 pt-1">
          ${oppStarters.map(p => `<div class="flex justify-between text-xs px-2 py-1 rounded bg-rose-500/10"><span class="font-mono text-rose-300">${p.role}</span><span class="font-bold text-white">${p.ign}</span></div>`).join('')}
        </div>
      `;

      overlay.classList.remove('hidden');
      clearTimeout(overlay._autoHideT);
      overlay._autoHideT = setTimeout(() => overlay.classList.add('hidden'), 2600);
    }

    document.addEventListener('click', (e) => {
      if (e.target && e.target.closest('#tour-walkout-skip-btn')) {
        const overlay = document.getElementById('tour-walkout-overlay');
        if (overlay) {
          clearTimeout(overlay._autoHideT);
          overlay.classList.add('hidden');
        }
      }
    });

    function showChampionshipConfetti(trophyTitle, teamName) {
      const overlay = document.getElementById('trophy-confetti-overlay');
      const layer = document.getElementById('trophy-confetti-layer');
      if (!overlay || !layer) return;
      document.getElementById('trophy-celebration-title').textContent = '🏆 CHAMPIONSHIP CELEBRATION';
      document.getElementById('trophy-celebration-team').textContent = teamName || state?.userTeam?.name || 'Champion';
      document.getElementById('trophy-celebration-sub').textContent = trophyTitle || 'Season Champion';

      const colors = ['#fbbf24', '#38bdf8', '#f43f5e', '#34d399', '#e879f9', '#ffffff'];
      layer.innerHTML = '';
      for (let i = 0; i < 48; i++) {
        const piece = document.createElement('div');
        piece.className = 'trophy-confetti-piece';
        piece.style.left = `${Math.random() * 100}%`;
        piece.style.backgroundColor = colors[i % colors.length];
        piece.style.setProperty('--drift', `${(Math.random() - 0.5) * 140}px`);
        piece.style.setProperty('--dur', `${2.4 + Math.random() * 2.2}s`);
        piece.style.animationDelay = `${Math.random() * 1.4}s`;
        layer.appendChild(piece);
      }
      overlay.classList.remove('hidden');
    }

    document.addEventListener('click', (e) => {
      if (e.target && e.target.closest('#trophy-celebration-close-btn')) {
        const overlay = document.getElementById('trophy-confetti-overlay');
        if (overlay) overlay.classList.add('hidden');
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const w = document.getElementById('tour-walkout-overlay');
        if (w && !w.classList.contains('hidden')) {
          clearTimeout(w._autoHideT);
          w.classList.add('hidden');
        }
        const t = document.getElementById('trophy-confetti-overlay');
        if (t && !t.classList.contains('hidden')) t.classList.add('hidden');
      }
    });

    // Live Win-Probability Bar & Automated Caster Callouts (pauses when tab hidden!)
    let _lastCasterSec = -1;
    let _lastBlueKillsFX = 0;
    setInterval(() => {
      if (document.hidden || !state || !state.match || !state.match.running || state.match.paused) return;
      applyArenaStageTheme();
      const wp = Math.max(8, Math.min(92, Math.round(state.match.winProb || 50)));
      const bTxt = document.getElementById('live-winprob-blue-txt');
      const rTxt = document.getElementById('live-winprob-red-txt');
      const bBar = document.getElementById('live-winprob-blue-bar');
      if (bTxt) bTxt.textContent = `${state.userTeam?.short || 'BLUE'} ${wp}%`;
      if (rTxt) rTxt.textContent = `${state.series?.opp?.short || 'RED'} ${100 - wp}%`;
      if (bBar) bBar.style.width = `${wp}%`;

      const bk = state.match.blueKills || 0;
      if (_lastBlueKillsFX === 0 && bk > 0) {
        showCasterBroadcastBanner(`🩸 FIRST BLOOD — ${state.userTeam?.short || 'BLUE'} strikes first!`, true);
      } else if (bk - _lastBlueKillsFX >= 3) {
        showCasterBroadcastBanner(`⚔️ MEGA TEAMFIGHT WIN! ${state.userTeam?.short || 'BLUE'} wiping the map!`, true);
      }
      _lastBlueKillsFX = bk;

      const sec = state.match.seconds || 0;
      if (sec > _lastCasterSec && sec >= 540 && sec % 180 < 5) {
        _lastCasterSec = sec;
        showCasterBroadcastBanner(`🐉 LORD SPAWNED — Crowd roaring inside the arena!`, true);
      }
    }, 1000);

    // Hook Walkout Intro + Theme safely into launchLiveMatchEngine
    if (typeof launchLiveMatchEngine === 'function') {
      const _prevLaunchVibe = launchLiveMatchEngine;
      launchLiveMatchEngine = function() {
        _lastCasterSec = -1;
        _lastBlueKillsFX = 0;
        const res = _prevLaunchVibe.apply(this, arguments);
        applyArenaStageTheme();
        showWalkoutStageIntro();
        return res;
      };
    }

    // Hook Confetti Celebration safely when a Championship Trophy is won (zero changes to finalizeSeries core!)
    if (typeof finalizeSeries === 'function') {
      const _prevFinVibe = finalizeSeries;
      finalizeSeries = function() {
        const beforeTrophies = (state?.managerProfile?.trophies || []).length;
        const res = _prevFinVibe.apply(this, arguments);
        const afterTrophies = (state?.managerProfile?.trophies || []).length;
        if (afterTrophies > beforeTrophies) {
          const latest = state.managerProfile.trophies[afterTrophies - 1];
          setTimeout(() => showChampionshipConfetti(latest, state?.userTeam?.name), 350);
        }
        return res;
      };
    }

    // Hook Draft Lock-In Spotlight pulse on draft pick clicks
    document.addEventListener('click', (e) => {
      if (e.target.closest('#draft-stage button')) {
        const ds = document.getElementById('draft-stage');
        if (ds) {
          ds.classList.remove('draft-lock-pulse');
          void ds.offsetWidth;
          ds.classList.add('draft-lock-pulse');
        }
      }
    });

  
    // === BROADCAST LIVE KILL FEED CONTROLLER ===
    window._broadcastFeedEvents = [];
    window.clearBroadcastKillFeed = function() {
      window._broadcastFeedEvents = [];
      const feed = document.getElementById('live-kill-feed');
      const cnt = document.getElementById('live-kill-feed-count');
      if (feed) feed.innerHTML = '<div class="text-[10px] font-mono text-slate-500 italic py-0.5">Menunggu pertempuran pertama (First Blood)...</div>';
      if (cnt) cnt.textContent = '0 events';
    };

    window.pushBroadcastKillFeed = function(evt) {
      const feed = document.getElementById('live-kill-feed');
      const cnt = document.getElementById('live-kill-feed-count');
      if (!feed || !evt) return;

      const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      const sideBorder = evt.side === 'blue' ? 'border-l-sky-400 bg-sky-950/35' : 'border-l-rose-400 bg-rose-950/35';
      const killerCls = evt.side === 'blue' ? 'text-sky-300' : 'text-rose-300';
      const victimCls = evt.side === 'blue' ? 'text-rose-300/90' : 'text-sky-300/90';

      const badgeMap = {
        fb: 'kf-badge-fb',
        double: 'kf-badge-double',
        triple: 'kf-badge-triple',
        maniac: 'kf-badge-maniac',
        savage: 'kf-badge-savage',
        wipe: 'kf-badge-wipe',
        obj: 'kf-badge-obj',
      };
      const badgeHtml = evt.badge
        ? `<span class="px-1.5 py-0.5 rounded font-mono text-[8px] font-black tracking-wider shrink-0 ${badgeMap[evt.type] || 'bg-amber-500 text-slate-950'}">${esc(evt.badge)}</span>`
        : '';

      const icon = evt.type === 'wipe' ? '💀' : (evt.type === 'obj' ? '🐉' : '⚔️');
      const killerHero = evt.killerHero ? ` <span class="text-slate-400">[${esc(evt.killerHero)}]</span>` : '';
      const victimHero = evt.victimHero ? ` <span class="text-slate-400">[${esc(evt.victimHero)}]</span>` : '';

      const row = document.createElement('div');
      row.className = `kf-item flex items-center justify-between gap-1.5 px-2 py-1 rounded border-l-2 ${sideBorder} text-[10px] leading-tight`;
      row.innerHTML = `
        <div class="flex items-center gap-1.5 min-w-0 truncate">
          <span class="font-mono text-[9px] text-slate-400 shrink-0">${esc(evt.time || '00:00')}</span>
          ${badgeHtml}
          <span class="font-extrabold ${killerCls} truncate">${esc(evt.killerTag)}.${esc(evt.killerIgn)}${killerHero}</span>
          <span class="shrink-0">${icon}</span>
          <span class="font-bold ${victimCls} truncate">${esc(evt.victimTag)}.${esc(evt.victimIgn)}${victimHero}</span>
        </div>
      `;

      // Remove placeholder message if present
      if (feed.firstElementChild && feed.firstElementChild.classList.contains('italic')) {
        feed.innerHTML = '';
      }
      feed.insertBefore(row, feed.firstChild);

      // Keep max 5 visible items in feed
      while (feed.children.length > 5) {
        feed.removeChild(feed.lastElementChild);
      }

      // Gently fade older rows after 8s so latest action pops
      setTimeout(() => row.classList.add('kf-fading'), 8000);

      window._broadcastFeedEvents.unshift(evt);
      if (window._broadcastFeedEvents.length > 30) window._broadcastFeedEvents.length = 30;
      if (cnt) cnt.textContent = `${window._broadcastFeedEvents.length} event${window._broadcastFeedEvents.length === 1 ? '' : 's'}`;
    };

    // Reset Kill Feed whenever a new live game launches
    if (typeof launchLiveMatchEngine === 'function' && !window._kfResetHooked) {
      window._kfResetHooked = true;
      const _prevLaunchKF = launchLiveMatchEngine;
      launchLiveMatchEngine = function() {
        if (typeof window.clearBroadcastKillFeed === 'function') window.clearBroadcastKillFeed();
        return _prevLaunchKF.apply(this, arguments);
      };
    }

  
