/* === REAL-LIFE MPL 5v5 LAN STAGE (HUMAN PLAYERS + COACH + CROWD) === */
(function() {
  const BLUE_DEFAULT_COLOR = '#0ea5e9';
  const RED_DEFAULT_COLOR = '#e11d48';

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function buildLANStageHTML() {
    const crowdColors = ['#38bdf8', '#fbbf24', '#f43f5e', '#34d399', '#a855f7'];
    let crowdDots = '';
    for (let i = 0; i < 36; i++) {
      const col = crowdColors[i % crowdColors.length];
      const delay = ((i % 7) * 0.17).toFixed(2);
      crowdDots += `<span class="lan-crowd-dot" style="background:${col};animation-delay:${delay}s"></span>`;
    }
    return `
      <div id="mpl-lan-stage-wrap" class="space-y-1.5">
        <div class="flex items-center justify-between text-[9px] font-mono">
          <span class="text-sky-300 font-extrabold tracking-widest uppercase">🏟️ LIVE LAN STAGE — 5v5 PLAYERS BOOTH</span>
          <span id="lan-stage-status-txt" class="text-amber-300 font-bold">PLAYERS LOCKED IN • FOCUS</span>
        </div>
        <div class="lan-jumbotron-bar" aria-hidden="true"></div>
        <div class="grid grid-cols-1 md:grid-cols-11 gap-2 items-end">
          <div class="md:col-span-5 lan-team-booth" id="lan-booth-blue">
            <div class="lan-coach" id="lan-coach-blue">
              <span class="text-[9px] font-mono text-sky-300 font-bold" id="lan-coach-blue-label">📋 COACH</span>
            </div>
            <div class="lan-seat-row" id="lan-seats-blue"></div>
          </div>
          <div class="md:col-span-1 flex flex-col items-center justify-center py-1 text-center">
            <div class="text-xs font-black text-amber-400 tracking-wider">VS</div>
            <div id="lan-trophy-center" class="text-lg leading-none mt-0.5" title="Championship Stage">🏆</div>
          </div>
          <div class="md:col-span-5 lan-team-booth" id="lan-booth-red">
            <div class="lan-coach" id="lan-coach-red">
              <span class="text-[9px] font-mono text-rose-300 font-bold" id="lan-coach-red-label">📋 OPP COACH</span>
            </div>
            <div class="lan-seat-row" id="lan-seats-red"></div>
          </div>
        </div>
        <div id="lan-crowd-row" class="lan-crowd" aria-hidden="true">${crowdDots}</div>
      </div>
    `;
  }

  function renderSideSeats(containerId, players, jerseyHex, isRed) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const roleIcon = { EXP: '🛡️', Jungle: '⚔️', Mid: '🔮', Gold: '🏹', Roam: '💚' };
    const safePlayers = (Array.isArray(players) && players.length > 0) ? players.slice(0, 5) : [
      { ign: 'EXP', role: 'EXP', hero: '' },
      { ign: 'JG', role: 'Jungle', hero: '' },
      { ign: 'MID', role: 'Mid', hero: '' },
      { ign: 'GOLD', role: 'Gold', hero: '' },
      { ign: 'ROAM', role: 'Roam', hero: '' },
    ];
    el.innerHTML = safePlayers.map((p, idx) => `
      <div class="lan-seat" data-side="${isRed ? 'red' : 'blue'}" data-idx="${idx}" data-ign="${esc(p.ign || p.name || '')}">
        <div class="lan-player-fig">
          <div class="lan-head"></div>
          <div class="lan-torso" style="background:${jerseyHex}">
            <div class="lan-phone"></div>
          </div>
        </div>
        <div class="lan-desk ${isRed ? 'lan-desk-red' : ''}" title="${esc(p.ign || '')} (${esc(p.hero || p.role || '')})">
          <div>${esc((p.ign || p.name || 'P' + (idx + 1)).slice(0, 8))}</div>
          <div class="text-[7px] text-slate-400 font-normal">${roleIcon[p.role] || '🎮'} ${esc((p.hero || p.role || '').slice(0, 7))}</div>
        </div>
      </div>
    `).join('');
  }

  window.syncMPLLanStage = function() {
    if (!document.getElementById('mpl-lan-stage-wrap')) return;
    const m = (typeof state !== 'undefined' && state && state.match) ? state.match : null;
    const uKit = (typeof state !== 'undefined' && state?.series?.userKit?.primary) || BLUE_DEFAULT_COLOR;
    const oKit = (typeof state !== 'undefined' && state?.series?.oppKit?.primary) || RED_DEFAULT_COLOR;
    const bluePlayers = m?.bluePlayers || (typeof getStarters === 'function' ? getStarters() : []);
    const redPlayers = m?.redPlayers || [];
    renderSideSeats('lan-seats-blue', bluePlayers, uKit, false);
    renderSideSeats('lan-seats-red', redPlayers, oKit, true);
    const bc = document.getElementById('lan-coach-blue-label');
    const rc = document.getElementById('lan-coach-red-label');
    if (bc && typeof state !== 'undefined') bc.textContent = `📋 ${state?.managerName || 'COACH'} (${state?.userTeam?.short || 'BLUE'})`;
    if (rc && typeof state !== 'undefined') rc.textContent = `📋 ${state?.series?.opp?.short || 'RED'} COACH`;
  };

  window.triggerLANStageReaction = function(side, mood, labelText) {
    const wrap = document.getElementById('mpl-lan-stage-wrap');
    const crowd = document.getElementById('lan-crowd-row');
    const status = document.getElementById('lan-stage-status-txt');
    if (!wrap) return;

    const targetSide = side === 'red' ? 'red' : 'blue';
    const oppSide = targetSide === 'blue' ? 'red' : 'blue';
    const seats = document.querySelectorAll(`#lan-seats-${targetSide} .lan-player-fig`);
    const oppSeats = document.querySelectorAll(`#lan-seats-${oppSide} .lan-player-fig`);

    if (mood === 'win') {
      wrap.classList.add('lan-celebrate');
      if (crowd) crowd.classList.add('lan-crowd-hype');
      if (status) status.textContent = labelText || '🏆 STANDING OVATION — TEAM CELEBRATING!';
      seats.forEach(f => { f.classList.remove('lan-react-sad', 'lan-react-hype'); f.classList.add('lan-react-win'); });
      oppSeats.forEach(f => { f.classList.remove('lan-react-win', 'lan-react-hype'); f.classList.add('lan-react-sad'); });
      // Add floating celebration bubble on middle player
      const midSeat = document.querySelector(`#lan-seats-${targetSide} .lan-seat[data-idx="2"]`);
      if (midSeat) {
        midSeat.querySelector('.lan-bubble')?.remove();
        const b = document.createElement('div');
        b.className = 'lan-bubble';
        b.textContent = 'YES!! 🏆';
        midSeat.appendChild(b);
      }
      return;
    }

    wrap.classList.remove('lan-celebrate');
    if (crowd) crowd.classList.add('lan-crowd-hype');
    wrap.classList.remove('lan-flash-blue', 'lan-flash-red');
    void wrap.offsetWidth;
    wrap.classList.add(targetSide === 'blue' ? 'lan-flash-blue' : 'lan-flash-red');
    if (status) status.textContent = labelText || (mood === 'wipe' ? '💀 WIPED OUT — CROWD ERUPTS!' : '🔥 BIG PLAY — BOOTH HYPED!');

    seats.forEach(f => {
      f.classList.remove('lan-react-sad', 'lan-react-win', 'lan-react-hype');
      void f.offsetWidth;
      f.classList.add('lan-react-hype');
    });
    oppSeats.forEach(f => {
      f.classList.remove('lan-react-win', 'lan-react-hype', 'lan-react-sad');
      void f.offsetWidth;
      f.classList.add('lan-react-sad');
    });

    const leadSeat = document.querySelector(`#lan-seats-${targetSide} .lan-seat[data-idx="1"]`);
    if (leadSeat) {
      leadSeat.querySelector('.lan-bubble')?.remove();
      const b = document.createElement('div');
      b.className = 'lan-bubble';
      b.textContent = mood === 'fb' ? 'FIRST BLOOD!' : (mood === 'wipe' ? 'WIPED!!' : (mood === 'savage' ? 'SAVAGE!!' : 'NICE!!'));
      leadSeat.appendChild(b);
      setTimeout(() => b.remove(), 2200);
    }
    setTimeout(() => {
      wrap.classList.remove('lan-flash-blue', 'lan-flash-red');
      if (crowd) crowd.classList.remove('lan-crowd-hype');
    }, 2400);
  };

  window.resetLANStageReactions = function() {
    const wrap = document.getElementById('mpl-lan-stage-wrap');
    const crowd = document.getElementById('lan-crowd-row');
    const status = document.getElementById('lan-stage-status-txt');
    if (wrap) wrap.classList.remove('lan-celebrate', 'lan-flash-blue', 'lan-flash-red');
    if (crowd) crowd.classList.remove('lan-crowd-hype');
    if (status) status.textContent = 'PLAYERS LOCKED IN • FOCUS';
    document.querySelectorAll('.lan-player-fig').forEach(f => f.classList.remove('lan-react-hype', 'lan-react-sad', 'lan-react-win'));
    document.querySelectorAll('.lan-bubble').forEach(b => b.remove());
    window.syncMPLLanStage();
  };

  function injectLANStage() {
    const liveStage = document.getElementById('live-match-stage');
    if (liveStage && !document.getElementById('mpl-lan-stage-wrap')) {
      const kfWrap = document.getElementById('live-kill-feed-wrap');
      const div = document.createElement('div');
      div.innerHTML = buildLANStageHTML();
      const node = div.firstElementChild;
      if (kfWrap && kfWrap.nextSibling) {
        kfWrap.parentElement.insertBefore(node, kfWrap.nextSibling);
      } else {
        liveStage.appendChild(node);
      }
      window.syncMPLLanStage();
    }
  }

  // Coach leans in & lights up when user clicks a tactical card during live match
  document.addEventListener('click', (e) => {
    const card = e.target && e.target.closest ? e.target.closest('[onclick*="triggerTactical"], .tactical-card-btn, [id^="tac-card"]') : null;
    if (card) {
      const coach = document.getElementById('lan-coach-blue');
      const status = document.getElementById('lan-stage-status-txt');
      if (coach) {
        coach.classList.add('lan-coach-call');
        setTimeout(() => coach.classList.remove('lan-coach-call'), 1800);
      }
      if (status) status.textContent = '📋 COACH CALLING TACTICAL PLAY!';
    }
  });

  function hookKillFeedAndMatch() {
    if (typeof window.pushBroadcastKillFeed === 'function' && !window._lanKFHooked) {
      window._lanKFHooked = true;
      const _origKF = window.pushBroadcastKillFeed;
      window.pushBroadcastKillFeed = function(evt) {
        const res = _origKF.apply(this, arguments);
        if (evt) {
          const mood = evt.type === 'wipe' ? 'wipe' : (evt.type === 'savage' ? 'savage' : (evt.type === 'fb' ? 'fb' : 'hype'));
          const tag = evt.badge ? `${evt.badge} — ${evt.killerTag} ON FIRE!` : `${evt.killerTag}.${evt.killerIgn} PICKOFF!`;
          window.triggerLANStageReaction(evt.side, mood, tag);
        }
        return res;
      };
    }
    if (typeof window.launchLiveMatchEngine === 'function' && !window._lanLaunchHooked) {
      window._lanLaunchHooked = true;
      const _origLaunch = window.launchLiveMatchEngine;
      window.launchLiveMatchEngine = function() {
        const res = _origLaunch.apply(this, arguments);
        window.resetLANStageReactions();
        return res;
      };
    }
    if (typeof window.showChampionshipConfetti === 'function' && !window._lanWinHooked) {
      window._lanWinHooked = true;
      const _origWin = window.showChampionshipConfetti;
      window.showChampionshipConfetti = function() {
        window.triggerLANStageReaction('blue', 'win', '🏆 CHAMPIONS — FULL STAGE CELEBRATION!');
        return _origWin.apply(this, arguments);
      };
    }
  }

  function boot() {
    injectLANStage();
    hookKillFeedAndMatch();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
/* === HERO PATCH LIVE SEARCH FILTER === */
(function() {
  window.filterHeroPatchCards = function() {
    const inp = document.getElementById('hero-patch-search-input');
    const grid = document.getElementById('patch-details-grid');
    const cnt = document.getElementById('hero-patch-search-count');
    if (!grid) return;
    const q = (inp ? inp.value : '').trim().toLowerCase();
    const cards = [...grid.children];
    let shown = 0;
    cards.forEach(card => {
      const txt = (card.textContent || '').toLowerCase();
      const match = !q || txt.includes(q);
      card.style.display = match ? '' : 'none';
      if (match) shown++;
    });
    if (cnt) {
      cnt.textContent = q ? `${shown}/${cards.length} dijumpai` : `Semua (${cards.length})`;
    }
  };

  function bindPatchSearch() {
    const inp = document.getElementById('hero-patch-search-input');
    const clr = document.getElementById('hero-patch-search-clear');
    if (inp && !inp._bound) {
      inp._bound = true;
      inp.addEventListener('input', window.filterHeroPatchCards);
    }
    if (clr && !clr._bound) {
      clr._bound = true;
      clr.addEventListener('click', () => {
        if (inp) inp.value = '';
        window.filterHeroPatchCards();
      });
    }
    // Keep count synced whenever patch tab opens
    document.addEventListener('click', (e) => {
      if (e.target && e.target.closest && e.target.closest('[data-tab="patches"], [onclick*="patches"]')) {
        setTimeout(window.filterHeroPatchCards, 80);
      }
    });
    window.filterHeroPatchCards();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bindPatchSearch);
  else bindPatchSearch();
})();
