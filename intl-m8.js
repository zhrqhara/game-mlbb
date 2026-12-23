/* === M8 REGIONAL LEAGUES & INTERNATIONAL / NATIONAL TEAM MODE === */
(function() {
  const M8_REGIONAL_CLUBS = [
    { league: "MPL Singapore", region: "SEA", country: "Singapore", flag: "🇸🇬", name: "EVIL", tag: "EVIL", slot: "Direct Main Stage", note: "MPL SG Champion (M7 Swiss Stage)", ovr: 82 },
    { league: "MPL Singapore", region: "SEA", country: "Singapore", flag: "🇸🇬", name: "RSG SG", tag: "RSG SG", slot: "Regional League", note: "Historic MPL SG Contender", ovr: 79 },
    { league: "MPL Singapore", region: "SEA", country: "Singapore", flag: "🇸🇬", name: "Team Flash SG", tag: "FLSG", slot: "Regional League", note: "Historic MPL SG Contender", ovr: 78 },
    { league: "MPL Singapore", region: "SEA", country: "Singapore", flag: "🇸🇬", name: "EVOS SG", tag: "EVOS SG", slot: "Regional League", note: "3x MPL SG Champion", ovr: 80 },
    { league: "MPL Singapore", region: "SEA", country: "Singapore", flag: "🇸🇬", name: "IGNITE Gaming", tag: "IGN", slot: "Regional League", note: "MPL SG Participant", ovr: 76 },
    { league: "MPL Cambodia", region: "SEA", country: "Cambodia", flag: "🇰🇭", name: "Vigor Apex", tag: "VAX", slot: "Direct Main Stage", note: "MPL Cambodia S11 Champion", ovr: 83 },
    { league: "MPL Cambodia", region: "SEA", country: "Cambodia", flag: "🇰🇭", name: "Team Flash KH", tag: "FLKH", slot: "Direct / Regional", note: "MPL Cambodia S11 Runner-up", ovr: 81 },
    { league: "MPL Cambodia", region: "SEA", country: "Cambodia", flag: "🇰🇭", name: "PRO Esports", tag: "PRO", slot: "Regional League", note: "MPL Cambodia S10 Champion", ovr: 81 },
    { league: "MPL Cambodia", region: "SEA", country: "Cambodia", flag: "🇰🇭", name: "CFU Gaming", tag: "CFU", slot: "Direct Main Stage", note: "3x MPL KH Champion (S7-S9)", ovr: 83 },
    { league: "MPL Cambodia", region: "SEA", country: "Cambodia", flag: "🇰🇭", name: "Galaxy Legends", tag: "GL", slot: "Regional League", note: "MPL KH S9 & S10 Runner-up", ovr: 80 },
    { league: "MPL Cambodia", region: "SEA", country: "Cambodia", flag: "🇰🇭", name: "See You Soon", tag: "SYS", slot: "Regional League", note: "Historic MPL KH Champion", ovr: 79 },
    { league: "MSL Myanmar", region: "SEA", country: "Myanmar", flag: "🇲🇲", name: "Falcon Esports", tag: "FLCN", slot: "Direct Main Stage", note: "MSL Myanmar Leader (91% WR 2026)", ovr: 84 },
    { league: "MSL Myanmar", region: "SEA", country: "Myanmar", flag: "🇲🇲", name: "Yangon Galacticos", tag: "YG", slot: "Direct Main Stage", note: "MSL Myanmar S2 Champion", ovr: 82 },
    { league: "MSL Myanmar", region: "SEA", country: "Myanmar", flag: "🇲🇲", name: "Team Spirit RS", tag: "TS.RS", slot: "Regional League", note: "MSL Myanmar 2026 (53% WR)", ovr: 78 },
    { league: "MSL Myanmar", region: "SEA", country: "Myanmar", flag: "🇲🇲", name: "Wyverns Esports", tag: "WYV", slot: "Regional League", note: "MSL Myanmar 2026", ovr: 74 },
    { league: "MSL Myanmar", region: "SEA", country: "Myanmar", flag: "🇲🇲", name: "AI Esports", tag: "AI", slot: "Regional League", note: "MSL Myanmar 2026", ovr: 75 },
    { league: "MSL Thailand / Mekong", region: "SEA", country: "Thailand", flag: "🇹🇭", name: "Leon Esports TH", tag: "LEON", slot: "M8 Wildcard", note: "M8 Wildcard Group B (2-2)", ovr: 80 },
    { league: "VMC Vietnam", region: "SEA", country: "Vietnam", flag: "🇻🇳", name: "Saigon Phantom", tag: "SGP", slot: "M8 Wildcard", note: "M8 Wildcard Group A (2-2)", ovr: 81 },
    { league: "VMC Vietnam", region: "SEA", country: "Vietnam", flag: "🇻🇳", name: "RLG SE", tag: "RLG", slot: "Wildcard", note: "VMC Winter 2025 Champion", ovr: 79 },
    { league: "MCC EECA", region: "EECA", country: "Russia/CIS", flag: "🇷🇺", name: "Team Spirit", tag: "TS", slot: "Direct Main Stage", note: "MCC S6 Champion (M7 Swiss Stage)", ovr: 85 },
    { league: "MCC EECA", region: "EECA", country: "Russia/CIS", flag: "🇷🇺", name: "Virtus.pro", tag: "VP", slot: "Wildcard", note: "MCC S6 Runner-up", ovr: 82 },
    { league: "MCC EECA", region: "EECA", country: "Russia/CIS", flag: "🇷🇺", name: "Team Yandex", tag: "TY", slot: "M8 Wildcard", note: "M8 Wildcard Group A 1st (4-0)", ovr: 83 },
    { league: "MTC Turkey", region: "TR", country: "Turkey", flag: "🇹🇷", name: "Aurora Gaming TR", tag: "AUR", slot: "Direct Main Stage", note: "MTC S6 Champion", ovr: 83 },
    { league: "MTC Turkey", region: "TR", country: "Turkey", flag: "🇹🇷", name: "FUT Esports", tag: "FUT", slot: "M8 Wildcard", note: "M8 Wildcard Group B 2nd (3-1)", ovr: 82 },
    { league: "MTC Turkey", region: "TR", country: "Turkey", flag: "🇹🇷", name: "Boostgate Esports", tag: "BE", slot: "Wildcard", note: "MTC S6 Runner-up", ovr: 79 },
    { league: "MPL MENA", region: "MENA", country: "Saudi Arabia", flag: "🇸🇦", name: "Team Falcons", tag: "FLCN", slot: "Direct Main Stage", note: "MPL MENA S8 Champion", ovr: 84 },
    { league: "MPL MENA", region: "MENA", country: "Saudi Arabia", flag: "🇸🇦", name: "Axe Esports", tag: "AXE", slot: "Wildcard", note: "MPL MENA S8 Runner-up", ovr: 78 },
    { league: "MLBB China Master", region: "CN", country: "China", flag: "🇨🇳", name: "DianFengYaoGuai", tag: "DFYG", slot: "M8 Wildcard", note: "M8 Wildcard Group B (2-2)", ovr: 82 },
    { league: "MLBB China Master", region: "CN", country: "China", flag: "🇨🇳", name: "Guangzhou Gaming", tag: "GZG", slot: "M8 Wildcard", note: "M8 Wildcard Group A (1-3)", ovr: 79 },
    { league: "MLBB China Master", region: "CN", country: "China", flag: "🇨🇳", name: "Titan Esports Club", tag: "TEC", slot: "M8 Wildcard", note: "M8 Wildcard Group A (2-2)", ovr: 81 },
    { league: "MPL LATAM", region: "LATAM", country: "Latin America", flag: "🇧🇷", name: "Black Sentence", tag: "BSE", slot: "Direct Main Stage", note: "MPL LATAM S4 Champion", ovr: 80 },
    { league: "MPL LATAM", region: "LATAM", country: "Latin America", flag: "🇧🇷", name: "Aurevia Team", tag: "ARV", slot: "M8 Wildcard", note: "M8 Wildcard Group B 1st (3-1)", ovr: 81 },
    { league: "MPL LATAM", region: "LATAM", country: "Latin America", flag: "🇧🇷", name: "LYON", tag: "LYON", slot: "M8 Wildcard", note: "M8 Wildcard Group A (1-3)", ovr: 78 },
    { league: "ESN Mongolia", region: "MN", country: "Mongolia", flag: "🇲🇳", name: "Team Zone", tag: "TZ", slot: "Wildcard", note: "ESN National Champ 2025", ovr: 78 },
    { league: "Japan Qualifier", region: "JP", country: "Japan", flag: "🇯🇵", name: "ZETA Division", tag: "ZETA", slot: "Wildcard", note: "M7 Japan Qualifier Champion", ovr: 77 },
    { league: "M8 Wildcard Slot", region: "Intl", country: "International", flag: "🌐", name: "Tenacity", tag: "TEN", slot: "M8 Wildcard", note: "M8 Wildcard Group B", ovr: 75 }
  ];

  const NATIONAL_TEAMS = [
    { code: "MY", name: "Malaysia", flag: "🇲🇾", region: "SEA", source: "DB", tours: ["SEA Games", "IESF WEC"], ovr: 88 },
    { code: "ID", name: "Indonesia", flag: "🇮🇩", region: "SEA", source: "DB", tours: ["SEA Games", "IESF WEC"], ovr: 90 },
    { code: "PH", name: "Philippines", flag: "🇵🇭", region: "SEA", source: "DB", tours: ["SEA Games", "IESF WEC"], ovr: 92 },
    { code: "SG", name: "Singapore", flag: "🇸🇬", region: "SEA", source: "M8", tours: ["SEA Games", "IESF WEC"], ovr: 81 },
    { code: "KH", name: "Cambodia", flag: "🇰🇭", region: "SEA", source: "M8", tours: ["SEA Games", "IESF WEC"], ovr: 82 },
    { code: "MM", name: "Myanmar", flag: "🇲🇲", region: "SEA", source: "M8", tours: ["SEA Games", "IESF WEC"], ovr: 83 },
    { code: "TH", name: "Thailand", flag: "🇹🇭", region: "SEA", source: "M8", tours: ["SEA Games", "IESF WEC"], ovr: 79 },
    { code: "VN", name: "Vietnam", flag: "🇻🇳", region: "SEA", source: "M8", tours: ["SEA Games", "IESF WEC"], ovr: 80 },
    { code: "CN", name: "China", flag: "🇨🇳", region: "EA", source: "M8", tours: ["IESF WEC"], ovr: 82 },
    { code: "TR", name: "Turkey", flag: "🇹🇷", region: "TR", source: "M8", tours: ["IESF WEC"], ovr: 82 },
    { code: "SA", name: "Saudi Arabia", flag: "🇸🇦", region: "MENA", source: "M8", tours: ["IESF WEC"], ovr: 83 },
    { code: "EECA", name: "Russia / CIS", flag: "🇷🇺", region: "EECA", source: "M8", tours: ["IESF WEC"], ovr: 84 },
    { code: "LATAM", name: "Brazil / LATAM", flag: "🇧🇷", region: "LATAM", source: "M8", tours: ["IESF WEC"], ovr: 80 },
    { code: "MN", name: "Mongolia", flag: "🇲🇳", region: "EA", source: "M8", tours: ["IESF WEC"], ovr: 78 },
    { code: "JP", name: "Japan", flag: "🇯🇵", region: "EA", source: "M8", tours: ["IESF WEC"], ovr: 77 },
    { code: "LA", name: "Laos", flag: "🇱🇦", region: "SEA", source: "Custom", tours: ["SEA Games"], ovr: 73 },
    { code: "BN", name: "Brunei", flag: "🇧🇳", region: "SEA", source: "Custom", tours: ["SEA Games"], ovr: 72 }
  ];

  const intlState = {
    subView: 'clubs',
    leagueFilter: 'ALL',
    searchQuery: '',
    userNation: 'MY',
    selectedIds: { MY: [], ID: [], PH: [] },
    weights: { ovr: 0.45, form: 0.30, fav: 0.20, syn: 0.05 },
    tourType: 'SEA Games',
    lastResult: null
  };

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function hashScore(str, mod, base) {
    let h = 0;
    for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 997;
    return base + (h % mod);
  }

  function calcPlayerOvr(p) {
    if (typeof p.ovr === 'number') return p.ovr;
    return Math.round((p.mec || 75) * 0.3 + (p.mac || 75) * 0.25 + (p.tfg || 75) * 0.25 + (p.clt || 75) * 0.2);
  }

  function getNatPool(natCode) {
    const out = [];
    const pushTeam = (team, tier) => {
      if (!team || !Array.isArray(team.players)) return;
      team.players.forEach((p, idx) => {
        if ((p.nat || '').toUpperCase() !== natCode) return;
        const ovr = calcPlayerOvr(p);
        const form = hashScore(p.ign + team.short, 26, 72);
        const fav = hashScore(p.ign + '_fav', 38, 58);
        const syn = hashScore(team.short + p.role, 5, 5);
        const score = +(ovr * intlState.weights.ovr + form * intlState.weights.form + fav * intlState.weights.fav + (syn * 10) * intlState.weights.syn).toFixed(2);
        out.push({
          uid: `${team.id}_${idx}_${p.ign}`,
          ign: p.ign,
          role: p.role || 'Flex',
          team: team.short || team.name || 'Club',
          tier,
          ovr, form, fav, syn, score
        });
      });
    };
    if (typeof S18_TEAMS_DB !== 'undefined') S18_TEAMS_DB.forEach(t => pushTeam(t, 'MPL'));
    if (typeof TIER2_LEAGUES_DB !== 'undefined') TIER2_LEAGUES_DB.forEach(t => pushTeam(t, 'T2'));
    if (typeof LIQUIPEDIA_FREE_AGENTS_DB !== 'undefined') {
      LIQUIPEDIA_FREE_AGENTS_DB.forEach((p, idx) => {
        if ((p.nat || '').toUpperCase() !== natCode) return;
        const ovr = calcPlayerOvr(p);
        const form = hashScore(p.ign + 'FA', 24, 68);
        const fav = hashScore(p.ign + '_faf', 32, 52);
        const syn = 5;
        const score = +(ovr * intlState.weights.ovr + form * intlState.weights.form + fav * intlState.weights.fav + (syn * 10) * intlState.weights.syn).toFixed(2);
        out.push({
          uid: `FA_${idx}_${p.ign}`,
          ign: p.ign,
          role: p.role || 'Flex',
          team: 'FREE AGENT',
          tier: 'FA',
          ovr, form, fav, syn, score
        });
      });
    }
    out.sort((a, b) => b.score - a.score);
    return out;
  }

  function ensureUserDefaults(nat) {
    if (!intlState.selectedIds[nat] || intlState.selectedIds[nat].length === 0) {
      const pool = getNatPool(nat);
      intlState.selectedIds[nat] = pool.slice(0, 7).map(p => p.uid);
    }
  }

  function aiPickSquad(natCode) {
    const pool = getNatPool(natCode);
    return pool.slice(0, 7);
  }

  function simulateTour() {
    const isSEA = intlState.tourType === 'SEA Games';
    const eligible = NATIONAL_TEAMS.filter(n => n.tours.includes(intlState.tourType)).map(n => {
      let teamOvr = n.ovr;
      if (n.source === 'DB') {
        ensureUserDefaults(n.code);
        const pool = getNatPool(n.code);
        const picks = (n.code === intlState.userNation)
          ? pool.filter(p => intlState.selectedIds[n.code].includes(p.uid))
          : aiPickSquad(n.code);
        if (picks.length > 0) {
          teamOvr = Math.round(picks.reduce((s, p) => s + p.ovr, 0) / picks.length);
        }
      }
      const jitter = (Math.random() * 8) - 4;
      return { ...n, liveOvr: teamOvr, power: teamOvr + jitter };
    });
    eligible.sort((a, b) => b.power - a.power);
    const gold = eligible[0], silver = eligible[1], bronze = eligible[2];
    const userRank = eligible.findIndex(x => x.code === intlState.userNation) + 1;
    intlState.lastResult = {
      tour: intlState.tourType,
      isSEA,
      count: eligible.length,
      standings: eligible,
      gold, silver, bronze, userRank
    };
    renderTab();
  }

  function renderClubsView() {
    const leagues = ['ALL', ...new Set(M8_REGIONAL_CLUBS.map(c => c.league))];
    const q = intlState.searchQuery.trim().toLowerCase();
    const rows = M8_REGIONAL_CLUBS.filter(c => {
      if (intlState.leagueFilter !== 'ALL' && c.league !== intlState.leagueFilter) return false;
      if (q && !(c.name + ' ' + c.tag + ' ' + c.country + ' ' + c.league).toLowerCase().includes(q)) return false;
      return true;
    });
    return `
      <div class="flex flex-wrap items-center gap-2">
        <input id="m8-club-search" type="text" value="${esc(intlState.searchQuery)}" placeholder="🔍 Cari kelab, negara atau liga (cth: EVIL, Cambodia, Spirit)..." class="flex-1 min-w-[200px] bg-[#0b1120] border border-[#253147] rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-sky-400" />
        <select id="m8-league-filter" class="bg-[#0b1120] border border-[#253147] rounded-lg px-2.5 py-1.5 text-xs text-slate-200">
          ${leagues.map(l => `<option value="${esc(l)}" ${intlState.leagueFilter === l ? 'selected' : ''}>${esc(l)}</option>`).join('')}
        </select>
        <span class="text-[11px] font-mono text-amber-300">${rows.length}/${M8_REGIONAL_CLUBS.length} Kelab</span>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
        ${rows.map(c => `
          <div class="bg-[#0f172a] border border-[#1e293b] rounded-xl p-3 flex flex-col justify-between gap-1.5 hover:border-sky-500/50 transition">
            <div class="flex items-start justify-between gap-2">
              <div>
                <div class="text-sm font-bold text-white">${c.flag} ${esc(c.name)} <span class="text-[10px] font-mono text-sky-400">[${esc(c.tag)}]</span></div>
                <div class="text-[10px] text-slate-400">${esc(c.league)} • ${esc(c.country)}</div>
              </div>
              <span class="px-2 py-0.5 rounded-md bg-amber-500/15 border border-amber-500/40 text-amber-300 font-mono font-bold text-xs">${c.ovr}</span>
            </div>
            <div class="flex items-center justify-between text-[10px] pt-1 border-t border-slate-800/80">
              <span class="text-emerald-300 font-semibold">${esc(c.slot)}</span>
              <span class="text-slate-500 truncate max-w-[165px]" title="${esc(c.note)}">${esc(c.note)}</span>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderNationalView() {
    ensureUserDefaults(intlState.userNation);
    const pool = getNatPool(intlState.userNation);
    const sel = intlState.selectedIds[intlState.userNation] || [];
    const curNat = NATIONAL_TEAMS.find(n => n.code === intlState.userNation);
    const res = intlState.lastResult;
    return `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-3">
        <div class="lg:col-span-5 bg-[#0f172a] border border-[#1e293b] rounded-xl p-3 space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <div>
              <div class="text-xs font-extrabold text-white uppercase tracking-wider">👔 Pilih Negara Kendalian</div>
              <div class="text-[10px] text-slate-400">Khas MY / ID / PH dari DB dalam game</div>
            </div>
            <select id="intl-user-nation" class="bg-[#0b1120] border border-[#253147] rounded-lg px-2 py-1 text-xs text-white">
              <option value="MY" ${intlState.userNation === 'MY' ? 'selected' : ''}>🇲🇾 Malaysia</option>
              <option value="ID" ${intlState.userNation === 'ID' ? 'selected' : ''}>🇮🇩 Indonesia</option>
              <option value="PH" ${intlState.userNation === 'PH' ? 'selected' : ''}>🇵🇭 Philippines</option>
            </select>
          </div>
          <div class="flex items-center gap-2">
            <select id="intl-tour-type" class="flex-1 bg-[#0b1120] border border-[#253147] rounded-lg px-2 py-1.5 text-xs text-white">
              <option value="SEA Games" ${intlState.tourType === 'SEA Games' ? 'selected' : ''}>🏅 SEA Games (10 Negara SEA)</option>
              <option value="IESF WEC" ${intlState.tourType === 'IESF WEC' ? 'selected' : ''}>🌍 IESF WEC (15 Negara Dunia)</option>
            </select>
            <button id="intl-sim-btn" class="px-3 py-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-extrabold text-xs cursor-pointer">▶ Simulasi Tour</button>
          </div>
          ${res ? `
            <div class="bg-[#0b1120] border border-amber-500/40 rounded-lg p-2.5 space-y-1.5">
              <div class="text-[11px] font-bold text-amber-300">Keputusan ${esc(res.tour)} (${res.count} Negara)</div>
              <div class="text-xs text-white">🥇 ${res.gold.flag} ${esc(res.gold.name)} (${res.gold.liveOvr}) • 🥈 ${res.silver.flag} ${esc(res.silver.name)} (${res.silver.liveOvr}) • 🥉 ${res.bronze.flag} ${esc(res.bronze.name)} (${res.bronze.liveOvr})</div>
              <div class="text-[10px] text-sky-300">Kedudukan ${curNat.flag} ${esc(curNat.name)}: <b>#${res.userRank} / ${res.count}</b></div>
            </div>
          ` : ''}
          <div class="space-y-1 max-h-[260px] overflow-y-auto pr-1">
            ${NATIONAL_TEAMS.map(n => `
              <div class="flex items-center justify-between text-[11px] px-2 py-1 rounded bg-[#0b1120]/70 border border-slate-800/80">
                <span>${n.flag} <b>${esc(n.name)}</b> <span class="text-[9px] text-slate-400">${n.code === intlState.userNation ? '• KAU' : (n.source === 'DB' ? '• AI (DB)' : '• AI Tour')}</span></span>
                <span class="font-mono text-amber-300 font-bold">${n.ovr}</span>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="lg:col-span-7 bg-[#0f172a] border border-[#1e293b] rounded-xl p-3 space-y-2">
          <div class="flex items-center justify-between">
            <div>
              <div class="text-xs font-extrabold text-white uppercase tracking-wider">📋 Call-Up Skuad ${curNat.flag} ${esc(curNat.name)}</div>
              <div class="text-[10px] text-slate-400">Pilih sehingga 7 player (5 Starter + 2 Sub) dari DB (${pool.length} layak)</div>
            </div>
            <span class="px-2 py-0.5 rounded bg-sky-500/20 border border-sky-500/40 text-sky-300 font-mono text-xs font-bold">${sel.length}/7 Dipilih</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-[360px] overflow-y-auto pr-1">
            ${pool.slice(0, 40).map(p => {
              const picked = sel.includes(p.uid);
              return `
                <button data-intl-pick="${esc(p.uid)}" class="text-left px-2.5 py-1.5 rounded-lg border transition flex items-center justify-between cursor-pointer ${picked ? 'bg-sky-500/20 border-sky-400 text-white' : 'bg-[#0b1120] border-slate-800 text-slate-300 hover:border-slate-600'}">
                  <div>
                    <div class="text-xs font-bold">${picked ? '✅ ' : ''}${esc(p.ign)} <span class="text-[9px] font-mono text-amber-300">${esc(p.role)}</span></div>
                    <div class="text-[9px] text-slate-400">${esc(p.team)} (${esc(p.tier)}) • Score ${p.score}</div>
                  </div>
                  <span class="font-mono font-bold text-xs ${picked ? 'text-sky-300' : 'text-slate-400'}">${p.ovr}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderRulesView() {
    const w = intlState.weights;
    return `
      <div class="bg-[#0f172a] border border-[#1e293b] rounded-xl p-4 space-y-3">
        <div class="text-sm font-extrabold text-white">⚖️ Rumus Pemilihan Coach AI (Negara Bukan User)</div>
        <p class="text-xs text-slate-400">Untuk pasukan kebangsaan yang dikawal AI, setiap pemain dinilai ikut 4 pemberat di bawah (sync dengan tab <code class="text-sky-300">AI_Coach_Selection_Rules</code> dalam Google Sheet):</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <label class="space-y-1">
            <div class="flex justify-between"><span>Base OVR Weight</span><span class="font-mono text-amber-300">${(w.ovr * 100).toFixed(0)}%</span></div>
            <input type="range" min="10" max="70" value="${Math.round(w.ovr * 100)}" data-w="ovr" class="w-full accent-sky-400" />
          </label>
          <label class="space-y-1">
            <div class="flex justify-between"><span>Prestasi Semasa (Form)</span><span class="font-mono text-amber-300">${(w.form * 100).toFixed(0)}%</span></div>
            <input type="range" min="5" max="60" value="${Math.round(w.form * 100)}" data-w="form" class="w-full accent-emerald-400" />
          </label>
          <label class="space-y-1">
            <div class="flex justify-between"><span>Favoritism Coach</span><span class="font-mono text-amber-300">${(w.fav * 100).toFixed(0)}%</span></div>
            <input type="range" min="0" max="50" value="${Math.round(w.fav * 100)}" data-w="fav" class="w-full accent-rose-400" />
          </label>
          <label class="space-y-1">
            <div class="flex justify-between"><span>Synergy Kelab Sama</span><span class="font-mono text-amber-300">${(w.syn * 100).toFixed(0)}%</span></div>
            <input type="range" min="0" max="30" value="${Math.round(w.syn * 100)}" data-w="syn" class="w-full accent-purple-400" />
          </label>
        </div>
        <div class="text-[11px] font-mono text-sky-300 pt-2 border-t border-slate-800">Jumlah Pemberat: ${((w.ovr + w.form + w.fav + w.syn) * 100).toFixed(0)}%</div>
      </div>
    `;
  }

  function renderTab() {
    const root = document.getElementById('tab-intl-m8');
    if (!root) return;
    root.innerHTML = `
      <div class="bg-gradient-to-r from-[#0f172a] via-[#131d33] to-[#0f172a] border border-sky-500/30 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="text-base sm:text-lg font-extrabold text-white tracking-tight">🌍 M8 Regional Leagues &amp; International Hub</h2>
          <p class="text-xs text-slate-400">36 kelab serantau (SG, KH, MM, TH, VN, EECA, TR, MENA, CN, LATAM, MN, JP) &amp; 17 Skuad Kebangsaan (SEA Games &amp; IESF WEC).</p>
        </div>
        <div class="flex items-center gap-1.5">
          <button data-intl-sub="clubs" class="px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${intlState.subView === 'clubs' ? 'bg-sky-500 text-slate-950' : 'bg-[#0b1120] border border-[#253147] text-slate-300'}">🏟️ 36 Kelab M8</button>
          <button data-intl-sub="national" class="px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${intlState.subView === 'national' ? 'bg-amber-500 text-slate-950' : 'bg-[#0b1120] border border-[#253147] text-slate-300'}">🏅 National Team</button>
          <button data-intl-sub="rules" class="px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${intlState.subView === 'rules' ? 'bg-emerald-500 text-slate-950' : 'bg-[#0b1120] border border-[#253147] text-slate-300'}">⚖️ AI Rules</button>
        </div>
      </div>
      ${intlState.subView === 'clubs' ? renderClubsView() : (intlState.subView === 'national' ? renderNationalView() : renderRulesView())}
    `;
  }

  function bindEvents() {
    document.addEventListener('click', (e) => {
      const subBtn = e.target.closest('[data-intl-sub]');
      if (subBtn) {
        intlState.subView = subBtn.getAttribute('data-intl-sub');
        renderTab();
        return;
      }
      if (e.target.closest('#intl-sim-btn')) {
        simulateTour();
        return;
      }
      const pickBtn = e.target.closest('[data-intl-pick]');
      if (pickBtn) {
        const uid = pickBtn.getAttribute('data-intl-pick');
        const arr = intlState.selectedIds[intlState.userNation] || [];
        const idx = arr.indexOf(uid);
        if (idx >= 0) arr.splice(idx, 1);
        else if (arr.length < 7) arr.push(uid);
        intlState.selectedIds[intlState.userNation] = arr;
        renderTab();
        return;
      }
      const navBtn = e.target.closest('[data-tab="intl-m8"]');
      if (navBtn) {
        setTimeout(renderTab, 10);
      }
    });
    document.addEventListener('input', (e) => {
      if (e.target && e.target.id === 'm8-club-search') {
        intlState.searchQuery = e.target.value;
        renderTab();
        const inp = document.getElementById('m8-club-search');
        if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
      }
      if (e.target && e.target.hasAttribute && e.target.hasAttribute('data-w')) {
        const k = e.target.getAttribute('data-w');
        intlState.weights[k] = Number(e.target.value) / 100;
        renderTab();
      }
    });
    document.addEventListener('change', (e) => {
      if (e.target && e.target.id === 'm8-league-filter') {
        intlState.leagueFilter = e.target.value;
        renderTab();
      }
      if (e.target && e.target.id === 'intl-user-nation') {
        intlState.userNation = e.target.value;
        ensureUserDefaults(intlState.userNation);
        renderTab();
      }
      if (e.target && e.target.id === 'intl-tour-type') {
        intlState.tourType = e.target.value;
      }
    });
  }

  window.M8_REGIONAL_CLUBS = M8_REGIONAL_CLUBS;
  window.NATIONAL_TEAMS = NATIONAL_TEAMS;
  window.renderIntlM8Tab = renderTab;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { bindEvents(); renderTab(); });
  } else {
    bindEvents();
    renderTab();
  }
})();
