(function() {
  const SUPABASE_URL = 'https://' + 'bnzrhylsnogglhdmsufa' + '.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_ch8e0PkEMsCnrcgWU4TFTQ__kOWjSZx';

  const css = document.createElement('style');
  css.textContent = `
    .hide-old-reset,
    #view-setup .card:nth-of-type(2),
    #view-setup .card ~ .card { display: none !important; visibility: hidden !important; height: 0 !important; overflow: hidden !important; margin: 0 !important; padding: 0 !important; }
    body.viewer-mode .admin-only,
    body.viewer-mode #sd-sel,
    body.viewer-mode #sd-admin-r2,
    body.viewer-mode #sd-out,
    body.viewer-mode details.help,
    body.viewer-mode button[data-act="slips"],
    body.viewer-mode .sets input,
    body.viewer-mode .mfoot button,
    body.viewer-mode button[data-act="edit"],
    body.viewer-mode button[data-act="save"],
    body.viewer-mode #view-setup input:not(#plTable input),
    body.viewer-mode #view-setup input[type="checkbox"],
    body.viewer-mode #view-setup select,
    body.viewer-mode #view-setup label,
    body.viewer-mode #view-setup button,
    body.viewer-mode #view-setup .del,
    body.viewer-mode #view-setup .chk,
    body.viewer-mode #view-setup th:last-child,
    body.viewer-mode #view-setup td:last-child,
    body.viewer-mode #plTable ~ * { display: none !important; }
    body.viewer-mode #plTable input { border: none !important; background: transparent !important; padding: 4px !important; font-weight: 600; color: #111827 !important; pointer-events: none; display: inline-block !important; }
    .sd-empty-msg { font-weight: 800; font-size: 16px; color: #111827; padding: 18px 8px; text-align: center; }
    body.viewer-mode.not-started #view-rounds .card > *:not(h2):not(.sd-empty-msg),
    body.viewer-mode.not-started #view-rounds .muted,
    body.viewer-mode.not-started #view-rounds p,
    body.viewer-mode.not-started #view-rounds button,
    body.viewer-mode.not-started #view-table .card > *:not(h2):not(.sd-empty-msg),
    body.viewer-mode.not-started #view-table .muted,
    body.viewer-mode.not-started #view-table p,
    body.viewer-mode.not-started #view-table button { display: none !important; }
    #sd-bar { max-width: 1100px; margin: 20px auto 28px; padding: 10px 12px; background: #fff; border: 1px solid #d1d5db; border-radius: 10px; color: #374151; display: flex; flex-direction: column; gap: 8px; font-size: 13px; }
    .sd-row { display: flex; align-items: center; gap: 6px; width: 100%; flex-wrap: nowrap; }
    .sd-right { margin-left: auto; display: flex; align-items: center; gap: 6px; flex-shrink: 0; }
    #sd-bar select { padding: 6px 8px; border: 1px solid #0b5394; border-radius: 6px; font-size: 13px; font-weight: 600; color: #0b5394; background: #fff; max-width: 195px; }
    #sd-bar button { background: #0b5394; color: #fff; border: none; padding: 6px 8px; border-radius: 6px; font-weight: 600; cursor: pointer; font-size: 12px; white-space: nowrap; }
    #sd-bar button.sec { background: #e8f0fa; color: #0b5394; }
    #sd-bar button.del-sd { background: #fff; color: #b3261e; border: 1px solid #b3261e; }
    #sd-bar button#sd-out { background: #f3f4f6; color: #374151; border: 1px solid #d1d5db; }
    .sd-overlay { display: none; position: fixed; inset: 0; background: rgba(0,0,0,.6); z-index: 100000; align-items: center; justify-content: center; padding: 16px; }
    .sd-dialog { background: #fff; padding: 20px; border-radius: 10px; width: 100%; max-width: 350px; box-shadow: 0 10px 25px rgba(0,0,0,.25); }
    #sd-info { font-size: 12px; color: #374151; margin-left: 6px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    #sd-net { display: none; font-size: 12px; font-weight: 700; color: #b3261e; margin-left: 6px; white-space: nowrap; }
    body.sd-offline #sd-net { display: inline; }
    body.sd-offline #sd-share, body.sd-offline #sd-poster, body.sd-offline #sd-in,
    body.sd-offline #sd-new, body.sd-offline #sd-del, body.sd-offline #sd-sel { opacity: .45; pointer-events: none; }
    body:not(.viewer-mode) #sd-info { display: none; }
    @media print {
      #sd-bar, #sd-warn, .sd-overlay { display: none !important; }
      .tablewrap { overflow: visible !important; }
      table.rank { width: 100% !important; font-size: 8.5pt !important; }
      table.rank th, table.rank td { padding: 3px 4px !important; }
      table.rank th { white-space: normal !important; vertical-align: bottom; }
      table.rank td:first-child, table.rank th:first-child { padding-left: 2px !important; }
    }
    .sd-dialog input { display: block !important; width: 100%; padding: 10px; margin: 10px 0; border: 1px solid #ccc; border-radius: 6px; font-size: 16px; }
  `;
  document.head.appendChild(css);

  const bar = document.createElement('div');
  bar.id = 'sd-bar';
  bar.innerHTML = `
    <div class="sd-row" id="sd-r1">
      <span id="sd-lbl" style="font-weight:600;white-space:nowrap;">👀 Live-Ansicht</span><span id="sd-net" role="status">📴 offline – nur lokal</span><span id="sd-info" aria-live="polite"></span>
      <div class="sd-right">
        <select id="sd-sel" title="SpinDay auswählen" style="display:none"></select>
      </div>
    </div>
    <div class="sd-row" id="sd-admin-r2" style="display:none">
      <button id="sd-new" type="button" class="sec"><svg width="13" height="13" viewBox="0 0 24 24" style="vertical-align:-2px;margin-right:3px"><circle cx="13" cy="9" r="7" fill="#0b5394"/><path d="M8.5 14.5L3 20l2.5 2.5 5.5-5.5z" fill="#9a5b00"/></svg>Neu</button>
      <button id="sd-del" type="button" class="del-sd">🗑 Löschen</button>
      <div class="sd-right">
        <button id="sd-load-btn" type="button" class="sec">📂 Laden</button>
        <button id="sd-save-btn" type="button" class="sec">💾 Sichern</button>
      </div>
    </div>
    <div class="sd-row" id="sd-r3">
      <button id="sd-share" type="button" class="sec">🔗 Link</button>
      <button id="sd-poster" type="button" class="sec">🖨 Hallen-PDF</button>
      <div class="sd-right">
        <button id="sd-in" type="button">🔐 Spielleiter-Login</button>
        <button id="sd-out" type="button" style="display:none">Abmelden</button>
      </div>
    </div>
  `;
  const mainEl = document.querySelector('main');
  if (mainEl) mainEl.appendChild(bar); else document.body.appendChild(bar);
  const modal = document.createElement('div');
  modal.id = 'sd-modal';
  modal.className = 'sd-overlay';
  modal.innerHTML = `<div class="sd-dialog"><h3 style="margin:0 0 8px;color:#0b5394;font-weight:800">Spielleiter-Login</h3><form id="sd-login-form" autocomplete="on"><input id="sd-mail" type="email" placeholder="E-Mail" autocomplete="username"><input id="sd-pass" type="password" placeholder="Passwort" autocomplete="current-password"><button type="submit" style="display:none" aria-hidden="true" tabindex="-1"></button></form><div id="sd-err" style="color:red;font-size:13px"></div><div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px"><button id="sd-cls" type="button" style="padding:8px 12px">Abbrechen</button><button id="sd-go" type="button" style="background:#0b5394;color:#fff;border:none;padding:8px 14px;border-radius:6px">Anmelden</button></div></div>`;
  document.body.appendChild(modal);

  const newModal = document.createElement('div');
  newModal.id = 'sd-new-modal';
  newModal.className = 'sd-overlay';
  newModal.innerHTML = `<div class="sd-dialog"><h3 style="margin:0 0 8px;color:#0b5394;font-weight:800">Neues SpinDay Turnier!</h3><input id="sd-new-name" type="text" placeholder="Turniername (z.B. Weihnachtsmarkt)"><div id="sd-new-err" style="color:#b3261e;font-size:13px;min-height:16px"></div><div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px"><button id="sd-new-no" type="button" style="padding:8px 14px;border-radius:6px;border:1px solid #d1d5db;background:#f3f4f6">Abbrechen</button><button id="sd-new-yes" type="button" style="background:#0b5394;color:#fff;border:none;padding:8px 14px;border-radius:6px;font-weight:600">Anlegen</button></div></div>`;
  document.body.appendChild(newModal);

  const delModal = document.createElement('div');
  delModal.id = 'sd-del-modal';
  delModal.className = 'sd-overlay';
  delModal.innerHTML = `<div class="sd-dialog"><h3 style="margin:0 0 8px;color:#b3261e;font-weight:800">Sicher?</h3><p id="sd-del-txt" style="margin:0 0 16px;color:#374151;line-height:1.4"></p><div style="display:flex;gap:8px;justify-content:flex-end"><button id="sd-del-no" type="button" style="padding:8px 14px;border-radius:6px;border:1px solid #d1d5db;background:#f3f4f6">Abbrechen</button><button id="sd-del-yes" type="button" style="background:#b3261e;color:#fff;border:none;padding:8px 14px;border-radius:6px;font-weight:600">Löschen</button></div></div>`;
  document.body.appendChild(delModal);

  const confModal = document.createElement('div');
  confModal.id = 'sd-conf-modal';
  confModal.className = 'sd-overlay';
  confModal.innerHTML = `<div class="sd-dialog"><h3 style="margin:0 0 8px;color:#b3261e;font-weight:800">Achtung: anderer Stand in der Cloud</h3><p style="margin:0 0 16px;color:#374151;line-height:1.4">Dieses Turnier wurde inzwischen auf einem <b>anderen Gerät</b> geändert. Welcher Stand soll gelten?</p><div style="display:flex;flex-direction:column;gap:8px"><button id="sd-conf-load" type="button" style="background:#0b5394;color:#fff;border:none;padding:10px 14px;border-radius:6px;font-weight:600">Cloud-Stand laden (empfohlen)</button><button id="sd-conf-keep" type="button" style="padding:10px 14px;border-radius:6px;border:1px solid #b3261e;background:#fff;color:#b3261e;font-weight:600">Meinen Stand behalten (überschreibt die Cloud)</button></div></div>`;
  document.body.appendChild(confModal);

  function updateNet() {
    document.body.classList.toggle('sd-offline', !navigator.onLine || !window.supabase);
  }
  window.addEventListener('online', updateNet);
  window.addEventListener('offline', updateNet);

  const shareModal = document.createElement('div');
  shareModal.id = 'sd-share-modal';
  shareModal.className = 'sd-overlay';
  shareModal.innerHTML = `<div class="sd-dialog"><h3 style="margin:0 0 8px;color:#0b5394;font-weight:800">Turnier Link kopiert!</h3><p id="sd-share-txt" style="margin:0 0 16px;color:#374151;font-size:13px;word-break:break-all;background:#f3f4f6;padding:8px;border-radius:6px"></p><div style="display:flex;justify-content:flex-end"><button id="sd-share-ok" type="button" style="background:#0b5394;color:#fff;border:none;padding:8px 16px;border-radius:6px;font-weight:600">OK</button></div></div>`;
  document.body.appendChild(shareModal);

  document.getElementById('sd-in').addEventListener('click', () => { document.getElementById('sd-modal').style.display = 'flex'; });
  document.getElementById('sd-cls').addEventListener('click', () => { document.getElementById('sd-modal').style.display = 'none'; });
  document.getElementById('sd-new-no').addEventListener('click', () => { document.getElementById('sd-new-modal').style.display = 'none'; });
  document.getElementById('sd-del-no').addEventListener('click', () => { document.getElementById('sd-del-modal').style.display = 'none'; });
  document.getElementById('sd-share-ok').addEventListener('click', () => { document.getElementById('sd-share-modal').style.display = 'none'; });

  document.getElementById('sd-save-btn').addEventListener('click', () => {
    const b = Array.from(document.querySelectorAll('button')).find(x => (x.textContent || '').includes('Datei sichern'));
    if (b) b.click();
  });

  const loadBtn = document.getElementById('sd-load-btn');
  loadBtn.style.position = 'relative';
  loadBtn.style.overflow = 'hidden';
  const proxyFile = document.createElement('input');
  proxyFile.type = 'file';
  proxyFile.accept = '.json,application/json';
  proxyFile.style.cssText = 'position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:pointer;display:block!important;';
  proxyFile.addEventListener('change', () => {
    const origFile = document.querySelector('main input[type="file"]');
    const picked = proxyFile.files ? proxyFile.files.item(0) : null;
    if (origFile && picked) {
      const dt = new DataTransfer();
      dt.items.add(picked);
      origFile.files = dt.files;
      origFile.dispatchEvent(new Event('change', { bubbles: true }));
    }
    proxyFile.value = '';
  });
  loadBtn.appendChild(proxyFile);

  const sdk = document.createElement('script');
  sdk.src = 'https://' + 'cdn.jsdelivr.net' + '/npm/@supabase/supabase-js@2';
  // Falls Supabase zu lange lädt: als Zuschauer einblenden, nie die Spielleiter-Ansicht zeigen
  function revealAsViewer() {
    const h = document.documentElement;
    if (!h.classList.contains('sd-pending')) return;
    document.body.classList.add('viewer-mode');
    const n0 = document.querySelector('nav button');
    if (n0 && n0.textContent !== '1. Teilnehmer') n0.textContent = '1. Teilnehmer';
    h.classList.remove('sd-pending');
  }
  setTimeout(revealAsViewer, 6000);
  let started = false;
  const runStart = () => { updateNet(); if (!started && window.supabase) { started = true; start(); } };
  sdk.onload = runStart;
  sdk.onerror = () => {
    revealAsViewer();
    updateNet();
    const retry = () => {
      window.removeEventListener('online', retry);
      const s2 = document.createElement('script');
      s2.src = sdk.src;
      s2.onload = runStart;
      s2.onerror = () => { updateNet(); window.addEventListener('online', retry); };
      document.head.appendChild(s2);
    };
    window.addEventListener('online', retry);
  };
  document.head.appendChild(sdk);
  updateNet();
  if (localStorage.getItem('sd_mode') === 'viewer') {
    document.body.classList.add('viewer-mode');
    const n0 = document.querySelector('nav button');
    if (n0) n0.textContent = '1. Teilnehmer';
  }

  const bwip = document.createElement('script');
  bwip.src = 'https://' + 'cdn.jsdelivr.net' + '/npm/bwip-js@4/dist/bwip-js-min.js';
  document.head.appendChild(bwip);
  function start() {
    const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
    const params = new URLSearchParams(location.search);
    const urlTid = params.get('t');
    let tid = urlTid || localStorage.getItem('sd_active_tid') || 'Aktuelles-Turnier';
    localStorage.setItem('sd_active_tid', tid);

    let isAdmin = false, syncing = false;
    const isAppKey = k => !k.startsWith('sb-') && !k.startsWith('sd_');
    let DEVICE = localStorage.getItem('sd_device');
    if (!DEVICE) { DEVICE = Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem('sd_device', DEVICE); }
    const ownSent = new Set();
    const sameTime = (a, b) => !!a && !!b && Date.parse(a) === Date.parse(b);
    const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    function knownAt() {
      try { const o = JSON.parse(localStorage.getItem('sd_sync') || 'null'); return o && o.tid === tid ? o.at : null; } catch (e) { return null; }
    }
    function markSynced(at) { origSet('sd_sync', JSON.stringify({ tid, at })); }
    function appState() { try { return JSON.parse(localStorage.getItem('spinday-app') || 'null'); } catch (e) { return null; } }
    function localEmpty() {
      const st = appState();
      return !st || (!(st.players || []).length && !(st.draft || []).length && !(st.rounds || []).length);
    }
    const origSet = localStorage.setItem.bind(localStorage);
    const origRemove = localStorage.removeItem.bind(localStorage);

    const getNameInput = () => {
      const sec = document.getElementById('view-setup');
      if (sec) {
        const inp = sec.querySelector('input[type="text"]');
        if (inp && !inp.closest('#plTable')) return inp;
      }
      const inputs = document.querySelectorAll('main input:not([type="checkbox"]):not([type="number"])');
      for (const inp of inputs) {
        if (!inp.closest('#plTable') && !inp.closest('#sd-bar')) return inp;
      }
      return null;
    };

    function extractStoredName() {
      const inp = getNameInput();
      if (inp && inp.value && inp.value.trim()) return inp.value.trim();
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (isAppKey(k)) {
          try {
            const obj = JSON.parse(localStorage.getItem(k));
            if (obj && typeof obj === 'object') {
              const cand = obj.name || obj.title || obj.turniername || (obj.settings && (obj.settings.name || obj.settings.title));
              if (cand && String(cand).trim()) return String(cand).trim();
            }
          } catch (e) {}
        }
      }
      return '';
    }

    function applyTitleValue(name) {
      const inp = getNameInput();
      if (!inp || !name || name === 'Aktuelles-Turnier') return false;
      if (inp.value.trim() === name) return true;
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
      setter.call(inp, name);
      inp.dispatchEvent(new Event('input', { bubbles: true }));
      inp.dispatchEvent(new Event('change', { bubbles: true }));
      return true;
    }

    const tag = () => {
      document.querySelectorAll('.card, section > div').forEach(c => {
        const h = c.querySelector('h2, h3');
        if (h && (h.textContent || '').includes('Sichern & Laden')) c.classList.add('hide-old-reset');
      });
      document.querySelectorAll('button').forEach(b => {
        const txt = b.textContent || '';
        if (txt.includes('Neues Turnier')) b.classList.add('hide-old-reset');
        if (txt.includes('Nächste Runde') || txt.includes('Letzte Runde') || txt.includes('Ergebniszettel')) b.classList.add('admin-only');
      });
    };
    
let autoSwitched = false;

    let sessionKnown = false;
    const setTxt = (el, t) => { if (el && el.textContent !== t) el.textContent = t; };
    const ui = () => {
      tag();
      if (!sessionKnown) return;
      document.documentElement.classList.remove('sd-pending');
      document.body.classList.toggle('viewer-mode', !isAdmin);
      if (localStorage.getItem('sd_mode') !== (isAdmin ? 'admin' : 'viewer')) origSet('sd_mode', isAdmin ? 'admin' : 'viewer');
      setTxt(document.getElementById('sd-lbl'), isAdmin ? '🛠️ Spielleiter:' : '👀 Live-Ansicht');
      document.getElementById('sd-in').style.display = isAdmin ? 'none' : 'inline-block';
      document.getElementById('sd-out').style.display = isAdmin ? 'inline-block' : 'none';
      document.getElementById('sd-sel').style.display = isAdmin ? 'inline-block' : 'none';
      document.getElementById('sd-admin-r2').style.display = isAdmin ? 'flex' : 'none';

      const navBtns = Array.from(document.querySelectorAll('nav button'));
      const firstNav = navBtns.at(0);
      const setupH2 = document.querySelector('#view-setup .card:first-child h2');
      setTxt(firstNav, isAdmin ? '1. Einstellungen' : '1. Teilnehmer');
      setTxt(setupH2, isAdmin ? 'Turnier anlegen' : 'Teilnehmerliste');

      const plTbl = document.getElementById('plTable');
      const card1 = document.querySelector('#view-setup .card:first-child');
      if (plTbl && card1) {
        card1.querySelectorAll('input:not(#plTable input), label, .row, .muted, p, span').forEach(el => {
          if (el === setupH2 || plTbl.contains(el) || el.contains(plTbl)) return;
          const t = el.textContent || '';
          if (t.includes('Turniername') || t.includes('TTR-Werten') || t.includes('abgeschlossen') || el.tagName === 'INPUT' || el.tagName === 'LABEL') {
            el.style.setProperty('display', isAdmin ? '' : 'none', 'important');
          }
        });
      }

      {
        // Hinweis "Noch kein Turnier gestartet" – für Zuschauer UND Spielleiter
        const hasRounds = document.querySelectorAll('#roundsList details.round').length > 0;
        document.body.classList.toggle('not-started', !hasRounds && !isAdmin);
        ['#view-rounds .card', '#view-table .card'].forEach(sel => {
          const box = document.querySelector(sel);
          if (!box) return;
          Array.from(box.children).forEach(el => {
            if (el.tagName !== 'H2' && !el.classList.contains('sd-empty-msg')) {
              el.style.setProperty('display', hasRounds ? '' : 'none', 'important');
            }
          });
          let msg = box.querySelector('.sd-empty-msg');
          if (!hasRounds) {
            if (!msg) {
              msg = document.createElement('div');
              msg.className = 'sd-empty-msg';
              msg.textContent = 'Noch kein Turnier gestartet';
              box.appendChild(msg);
            }
          } else if (msg) {
            msg.remove();
          }
        })
           if (!isAdmin && hasRounds && !autoSwitched && firstNav && firstNav.classList.contains('active') && navBtns.at(1)) {
       autoSwitched = true;
       navBtns.at(1).click();
     }

      }
    };
    let uiTimer = null;
    new MutationObserver(() => {
      tag();
      clearTimeout(uiTimer);
      uiTimer = setTimeout(ui, 60);
    }).observe(document.body, { childList: true, subtree: true });

    let renaming = false;
    const handleNameChange = async e => {
      if (!isAdmin || syncing || renaming) return;
      const inp = getNameInput();
      if (!inp || e.target !== inp) return;
      const clean = inp.value.trim();
      if (!clean || clean === tid) return;
      renaming = true;
      try {
        const { data: exists, error: chkErr } = await sb.from('turniere').select('id').eq('id', clean).maybeSingle();
        if (chkErr) { sdWarn('Umbenennen fehlgeschlagen: ' + chkErr.message); return; }
        if (exists) {
          alert('Ein Turnier mit dem Namen „' + clean + '“ gibt es bereits. Bitte anderen Namen wählen.');
          if (tid !== 'Aktuelles-Turnier') applyTitleValue(tid);
          return;
        }
        const oldTid = tid;
        tid = clean;
        if (!(await up())) { tid = oldTid; return; }
        origSet('sd_active_tid', tid);
        const url = new URL(location.href);
        url.searchParams.set('t', tid);
        history.replaceState(null, '', url.toString());
        const { error: delErr } = await sb.from('turniere').delete().eq('id', oldTid);
        if (delErr) sdWarn('Alter Turniername konnte nicht entfernt werden: ' + delErr.message);
        await loadTournamentList();
      } finally {
        renaming = false;
      }
    };
    // nur 'change' = Feld verlassen oder Enter, nicht bei jedem Tastendruck
    document.addEventListener('change', handleNameChange, true);

    document.addEventListener('change', e => {
      if (!isAdmin || !e.target || e.target.type !== 'file' || e.target === proxyFile) return;
      setTimeout(async () => {
        const loadedName = extractStoredName();
        if (loadedName) {
          tid = loadedName;
          origSet('sd_active_tid', tid);
          const url = new URL(location.href);
          url.searchParams.set('t', tid);
          history.replaceState(null, '', url.toString());
        }
        await up();
        await loadTournamentList();
      }, 450);
    }, true);

    async function loadTournamentList() {
      if (!isAdmin) return;
      const { data } = await sb.from('turniere').select('id, updated_at').order('updated_at', { ascending: false });
      const sel = document.getElementById('sd-sel');
      const rows = Array.isArray(data) ? data : new Array();
      const ids = new Set(rows.map(r => r.id));
      ids.add(tid);
      sel.innerHTML = '';
      ids.forEach(id => {
        const opt = document.createElement('option');
        opt.value = id;
        opt.textContent = id;
        if (id === tid) opt.selected = true;
        sel.appendChild(opt);
      });
    }

    async function switchTournament(newId) {
      tid = newId;
      origSet('sd_active_tid', tid);
      const url = new URL(location.href);
      url.searchParams.set('t', tid);
      history.replaceState(null, '', url.toString());

      syncing = true;
      Object.keys(localStorage).forEach(k => { if (isAppKey(k)) origRemove(k); });
      syncing = false;

      const loaded = await down(false);
      if (!loaded && isAdmin) {
        const at = new Date().toISOString();
        const { error } = await sb.from('turniere').upsert({ id: tid, daten: { _presetName: tid }, updated_at: at });
        if (!error) { ownSent.add(Date.parse(at)); markSynced(at); }
      }
      location.reload();
    }

    document.getElementById('sd-sel').addEventListener('change', e => switchTournament(e.target.value));

    document.getElementById('sd-new').addEventListener('click', () => {
      const inp = document.getElementById('sd-new-name');
      inp.value = '';
      document.getElementById('sd-new-err').textContent = '';
      document.getElementById('sd-new-modal').style.display = 'flex';
      setTimeout(() => inp.focus(), 50);
    });

    document.getElementById('sd-new-yes').addEventListener('click', async () => {
      const val = document.getElementById('sd-new-name').value.trim();
      const err = document.getElementById('sd-new-err');
      err.textContent = '';
      if (!val) { err.textContent = 'Bitte einen Namen eingeben.'; return; }
      const { data: exists, error } = await sb.from('turniere').select('id').eq('id', val).maybeSingle();
      if (error) { err.textContent = 'Keine Verbindung zur Cloud.'; return; }
      if (exists) { err.textContent = 'Ein Turnier „' + val + '“ gibt es bereits.'; return; }
      document.getElementById('sd-new-modal').style.display = 'none';
      await switchTournament(val);
    });

    document.getElementById('sd-new-name').addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); document.getElementById('sd-new-yes').click(); }
    });

    document.getElementById('sd-del').addEventListener('click', () => {
      const currentName = document.getElementById('sd-sel').value || tid;
      document.getElementById('sd-del-txt').textContent = 'Soll der SpinDay „' + currentName + '“ wirklich endgültig gelöscht werden? Vorher wird automatisch eine Sicherungsdatei heruntergeladen.';
      document.getElementById('sd-del-modal').style.display = 'flex';
    });

    document.getElementById('sd-del-yes').addEventListener('click', async () => {
      document.getElementById('sd-del-modal').style.display = 'none';
      const currentName = document.getElementById('sd-sel').value || tid;
      const { data: row, error: rErr } = await sb.from('turniere').select('daten').eq('id', currentName).maybeSingle();
      if (rErr) { sdWarn('Löschen abgebrochen – keine Verbindung zur Cloud.'); return; }
      try {
        const raw = row && row.daten && row.daten['spinday-app'];
        if (raw) {
          const blob = new Blob([JSON.stringify(JSON.parse(raw), null, 2)], { type: 'application/json' });
          const a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = 'SpinDay_Sicherung_' + currentName.replace(/[^\w\-äöüÄÖÜß ]+/g, '_') + '_' + new Date().toISOString().slice(0, 10) + '.json';
          document.body.appendChild(a); a.click(); a.remove();
          setTimeout(() => URL.revokeObjectURL(a.href), 2000);
        }
      } catch (e) {}
      const { error: dErr } = await sb.from('turniere').delete().eq('id', currentName);
      if (dErr) { sdWarn('Löschen fehlgeschlagen: ' + dErr.message); return; }
      const { data } = await sb.from('turniere').select('id').order('updated_at', { ascending: false }).limit(1);
      const firstRow = Array.isArray(data) ? data.at(0) : null;
      const nextId = firstRow ? firstRow.id : 'Aktuelles-Turnier';
      await switchTournament(nextId);
    });

    document.getElementById('sd-share').addEventListener('click', async () => {
      const shareUrl = location.origin + location.pathname + '?t=' + encodeURIComponent(tid);
      try { await navigator.clipboard.writeText(shareUrl); } catch (e) {}
      if (navigator.share) {
        try {
          await navigator.share({ title: 'SpinDay – ' + tid, url: shareUrl });
          return;
        } catch (e) {}
      }
      document.getElementById('sd-share-txt').textContent = shareUrl;
      document.getElementById('sd-share-modal').style.display = 'flex';
    });

    document.getElementById('sd-poster').addEventListener('click', async () => {
      // Fenster sofort öffnen (sonst blockiert der Browser), Inhalt folgt
      const w = window.open('', '_blank');
      if (w) w.document.write('<p style="font-family:sans-serif;padding:20px">Hallen-PDF wird erstellt …</p>');
      const shareUrl = location.origin + location.pathname + '?t=' + encodeURIComponent(tid);
      const logoEl = document.querySelector('header .logo');
      let logoSrc = new URL('icon-512.png', location.href).href;
      if (logoEl) {
        if (logoEl.src && logoEl.src.startsWith('data:')) {
          logoSrc = logoEl.src;
        } else if (logoEl.complete && logoEl.naturalWidth > 0) {
          try {
            const c = document.createElement('canvas');
            c.width = logoEl.naturalWidth;
            c.height = logoEl.naturalHeight;
            c.getContext('2d').drawImage(logoEl, 0, 0);
            logoSrc = c.toDataURL('image/png');
          } catch (e) {
            logoSrc = new URL(logoEl.getAttribute('src') || 'icon-512.png', location.href).href;
          }
        }
      }
      for (let i = 0; i < 25 && !window.bwipjs; i++) await new Promise(r => setTimeout(r, 200));
      let svgCode = '';
      if (window.bwipjs) {
        try {
          svgCode = window.bwipjs.toSVG({
            bcid: 'qrcode',
            text: shareUrl,
            scale: 8,
            includetext: false
          });
        } catch (e) {}
      }
      const T = esc(tid), U = esc(shareUrl);
      const html = `<!DOCTYPE html><html lang="de"><head><meta charset="UTF-8"><title>SpinDay – ${T}</title><style>@page{size:A4 portrait;margin:18mm;}body{font-family:"Segoe UI",Roboto,Arial,sans-serif;margin:0;color:#111827;text-align:center;}.hdr{background:#0b5394;color:#fff;padding:22px 26px;border-radius:14px;display:flex;align-items:center;justify-content:center;gap:20px;-webkit-print-color-adjust:exact;print-color-adjust:exact;}.hdr img{height:130px;width:auto;display:block;}.hdr-txt{text-align:left;border-left:2px solid rgba(255,255,255,.4);padding-left:20px;}.hdr h1{margin:0;font-size:32px;letter-spacing:.5px;}.hdr p{margin:4px 0 0;font-size:17px;font-weight:600;opacity:.95;}.tname{margin:34px 0 10px;font-size:34px;font-weight:800;color:#0b5394;}.sub{font-size:19px;color:#374151;margin:0 0 28px;}.codebox{display:inline-block;padding:24px;border:3px solid #0b5394;border-radius:18px;background:#fff;}.codebox svg{width:270px;height:270px;display:block;}.url{margin-top:26px;font-size:15px;color:#374151;word-break:break-all;background:#f3f4f6;padding:12px 16px;border-radius:8px;display:inline-block;max-width:90%;}.foot{margin-top:34px;font-size:15px;color:#6b7280;}</style></head><body><div class="hdr"><img src="${logoSrc}" alt="SpinDay"><div class="hdr-txt"><h1>SpinDay</h1><p>Let´s SPIN with PASSION</p></div></div><div class="tname">${T}</div><p class="sub">Live-Ergebnisse, Paarungen &amp; Rangliste direkt auf deinem Smartphone:</p><div class="codebox">${svgCode || '<p>QR-Code konnte nicht erzeugt werden – bitte Link verwenden.</p>'}</div><br><div class="url">${U}</div><div class="foot">QR-Code einfach mit der Smartphone-Kamera scannen oder Link im Browser öffnen.</div><script>window.onload=()=>setTimeout(()=>window.print(),300);</script></body></html>`;
      if (w) {
        w.document.open();
        w.document.write(html);
        w.document.close();
      } else {
        // Pop-up blockiert: über unsichtbaren Rahmen drucken
        const fr = document.createElement('iframe');
        fr.style.cssText = 'position:absolute;width:0;height:0;border:0;left:-9999px';
        document.body.appendChild(fr);
        fr.contentDocument.open();
        fr.contentDocument.write(html.replace(/<script>[\s\S]*?<\/script>/, ''));
        fr.contentDocument.close();
        setTimeout(() => { try { fr.contentWindow.focus(); fr.contentWindow.print(); } catch (e) { alert('Drucken nicht möglich – bitte Pop-ups erlauben.'); } setTimeout(() => fr.remove(), 60000); }, 600);
      }
    });
    let syncTimer = null;
    localStorage.setItem = (k, v) => {
      origSet(k, v);
      if (isAdmin && !syncing && isAppKey(k)) {
        clearTimeout(syncTimer);
        syncTimer = setTimeout(async () => {
          if (renaming) return;
          await up();
        }, 200);
      }
    };

    function sdWarn(msg) {
      let box = document.getElementById('sd-warn');
      if (!box) {
        box = document.createElement('div');
        box.id = 'sd-warn';
        box.setAttribute('role', 'alert');
        box.style.cssText = 'position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:9999;max-width:92%;background:#b91c1c;color:#fff;padding:10px 14px;border-radius:8px;font-weight:700;font-size:14px;box-shadow:0 4px 14px rgba(0,0,0,.25);cursor:pointer';
        box.title = 'Zum Schließen antippen';
        box.addEventListener('click', () => { box.style.display = 'none'; });
        document.body.appendChild(box);
      }
      box.textContent = '⚠ ' + msg;
      box.style.display = 'block';
    }
    function sdWarnClear() {
      const box = document.getElementById('sd-warn');
      if (box) box.style.display = 'none';
    }

    let pending = false, conflictOpen = false, lastSentAt = null, upChain = Promise.resolve();
    function up(force) {
      upChain = upChain.then(() => doUp(force)).catch(() => false);
      return upChain;
    }
    async function doUp(force) {
      if (!isAdmin) return false;
      if (conflictOpen && !force) return false;
      if (!navigator.onLine) {
        pending = true;
        sdWarn('Offline – Eingaben sind auf diesem Gerät gespeichert und werden automatisch gesendet, sobald wieder Netz da ist.');
        return false;
      }
      try {
        if (!force) {
          const { data: cur, error: chkErr } = await sb.from('turniere').select('updated_at').eq('id', tid).maybeSingle();
          if (chkErr) throw chkErr;
          if (cur && !sameTime(cur.updated_at, knownAt()) && !ownSent.has(Date.parse(cur.updated_at))) {
            if (localEmpty()) { await down(true); return false; }
            showConflict();
            return false;
          }
        }
        const snap = {};
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (isAppKey(k)) snap[k] = localStorage.getItem(k);
        }
        snap._dev = DEVICE;
        const at = new Date().toISOString();
        lastSentAt = at;
        ownSent.add(Date.parse(at));
        const { data: saved, error } = await sb.from('turniere').upsert({ id: tid, daten: snap, updated_at: at }).select('updated_at').maybeSingle();
        if (error) throw error;
        const realAt = (saved && saved.updated_at) || at;
        lastSentAt = realAt;
        ownSent.add(Date.parse(realAt));
        if (ownSent.size > 50) ownSent.delete(ownSent.values().next().value);
        markSynced(realAt);
        pending = false;
        sdWarnClear();
        return true;
      } catch (e) {
        pending = true;
        const msg = e && e.message ? e.message : '';
        if (!navigator.onLine || /fetch|network/i.test(msg)) {
          sdWarn('Keine Verbindung – Eingaben bleiben auf diesem Gerät und werden automatisch nachgesendet.');
        } else {
          sdWarn('Speichern in der Cloud fehlgeschlagen: ' + msg);
        }
        return false;
      }
    }
    window.addEventListener('online', () => { if (isAdmin && pending) up(); });
    setInterval(() => { if (isAdmin && pending && navigator.onLine) up(); }, 15000);

    function showConflict() {
      if (conflictOpen) return;
      conflictOpen = true;
      document.getElementById('sd-conf-modal').style.display = 'flex';
    }
    document.getElementById('sd-conf-load').addEventListener('click', async () => {
      document.getElementById('sd-conf-modal').style.display = 'none';
      conflictOpen = false;
      await down(true);
    });
    document.getElementById('sd-conf-keep').addEventListener('click', async () => {
      document.getElementById('sd-conf-modal').style.display = 'none';
      conflictOpen = false;
      await up(true);
    });

    async function down(rel) {
      let data = null;
      try {
        const res = await sb.from('turniere').select('daten, updated_at').eq('id', tid).maybeSingle();
        data = res.data;
      } catch (e) { return false; }
      if (data && data.updated_at) { lastCloudAt = data.updated_at; markSynced(data.updated_at); }
      if (data && data.daten && Object.keys(data.daten).length > 0) {
        syncing = true;
        Object.keys(localStorage).forEach(k => { if (isAppKey(k)) origRemove(k); });
        Object.entries(data.daten).forEach(([k, v]) => {
          if (!k.startsWith('_')) origSet(k, v);
        });
        syncing = false;
        if (rel) safeReload();
        updateInfo();
        return true;
      }
      return false;
    }

    let lastCloudAt = null;
    function updateInfo() {
      const el = document.getElementById('sd-info');
      if (!el) return;
      const st = appState();
      let txt = '';
      if (!st || !st.started) {
        txt = 'Anmeldung läuft';
      } else {
        const rounds = st.rounds || [];
        const R = rounds.length, T = (st.settings && st.settings.rounds) || R;
        const last = rounds[R - 1] || [];
        const done = last.every(m => m.b === null || (m.result && m.locked));
        txt = (done && R >= T) ? 'Turnier beendet' : ('Runde ' + R + ' von ' + T + (done ? ' abgeschlossen' : ' läuft'));
      }
      if (lastCloudAt) {
        const d = new Date(lastCloudAt);
        txt += ' · aktualisiert ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
      }
      el.textContent = '· ' + txt;
    }
    function reloadAllowed() {
      const now = Date.now();
      let list = [];
      try { list = JSON.parse(sessionStorage.getItem('sd_reloads') || '[]').filter(t => now - t < 30000); } catch (e) {}
      if (list.length >= 3) {
        sdWarn('Automatisches Aktualisieren pausiert. Bitte Seite manuell neu laden.');
        return false;
      }
      list.push(now);
      try { sessionStorage.setItem('sd_reloads', JSON.stringify(list)); } catch (e) {}
      return true;
    }
    function safeReload() { if (reloadAllowed()) location.reload(); }
    function softReload() {
      try {
        const nav = document.querySelector('nav button.active');
        const open = Array.from(document.querySelectorAll('#roundsList details.round')).map(d => d.open);
        sessionStorage.setItem('sd_view', JSON.stringify({ y: window.scrollY, view: nav ? nav.dataset.view : null, open }));
      } catch (e) {}
      safeReload();
    }
    function restoreView() {
      let v = null;
      try { v = JSON.parse(sessionStorage.getItem('sd_view') || 'null'); sessionStorage.removeItem('sd_view'); } catch (e) {}
      if (!v) return;
      autoSwitched = true;
      if (v.view) {
        const b = document.querySelector('nav button[data-view="' + v.view + '"]');
        if (b && !b.classList.contains('active')) b.click();
      }
      const ds = document.querySelectorAll('#roundsList details.round');
      (v.open || []).forEach((o, i) => { if (ds[i]) ds[i].open = o; });
      setTimeout(() => window.scrollTo(0, v.y || 0), 30);
    }

    const pageLoadedAt = Date.now();
    let reloadTimer = null;
    function scheduleReload() {
      if (reloadTimer) return;
      reloadTimer = setTimeout(softReload, Math.max(0, 5000 - (Date.now() - pageLoadedAt)));
    }
    const sig = d => tid + '|' + JSON.stringify(Object.keys(d || {}).sort().map(k => [k, d[k]]));
    // Wendet Cloud-Daten an; true = Inhalt ist neu für diese Seite
    function applyIfNew(daten, at) {
      if (at) { lastCloudAt = at; markSynced(at); }
      if (!daten || !Object.keys(daten).length) return false;
      const s1 = sig(daten);
      if (sessionStorage.getItem('sd_applied') === s1) return false;
      syncing = true;
      Object.keys(localStorage).forEach(k => { if (isAppKey(k)) origRemove(k); });
      Object.entries(daten).forEach(([k, v]) => { if (!k.startsWith('_')) origSet(k, v); });
      syncing = false;
      try { sessionStorage.setItem('sd_applied', s1); } catch (e) {}
      return true;
    }
    async function fetchRow() {
      try {
        const { data } = await sb.from('turniere').select('daten, updated_at').eq('id', tid).maybeSingle();
        return data || null;
      } catch (e) { return null; }
    }

    let liveCh = null;
    function subscribeLive() {
      if (liveCh) sb.removeChannel(liveCh);
      liveCh = sb.channel('live-' + tid).on('postgres_changes', { event: '*', schema: 'public', table: 'turniere', filter: 'id=eq.' + tid }, p => {
      if (!p.new || !p.new.daten) return;
      if (isAdmin) {
        const mine = p.new.daten._dev === DEVICE || ownSent.has(Date.parse(p.new.updated_at));
        if (!mine && !sameTime(p.new.updated_at, knownAt())) showConflict();
        return;
      }
      if (applyIfNew(p.new.daten, p.new.updated_at)) scheduleReload(); else updateInfo();
    }).subscribe();
    }

    document.getElementById('sd-login-form').addEventListener('submit', e => { e.preventDefault(); document.getElementById('sd-go').click(); });
    const loginMsg = m => {
      const t = String(m || '');
      if (/invalid login credentials/i.test(t)) return 'E-Mail oder Passwort falsch.';
      if (/email not confirmed/i.test(t)) return 'E-Mail-Adresse ist noch nicht bestätigt.';
      if (/rate limit|too many/i.test(t)) return 'Zu viele Versuche – bitte kurz warten.';
      if (/fetch|network/i.test(t) || !navigator.onLine) return 'Keine Internetverbindung.';
      return 'Anmeldung fehlgeschlagen (' + t + ').';
    };
    document.getElementById('sd-go').addEventListener('click', async () => {
      const email = document.getElementById('sd-mail').value.trim();
      const password = document.getElementById('sd-pass').value;
      const err = document.getElementById('sd-err');
      err.textContent = 'Prüfe...';
      if (!email || !password) { err.textContent = 'Bitte E-Mail und Passwort eingeben.'; return; }
      let error = null;
      try { ({ error } = await sb.auth.signInWithPassword({ email, password })); } catch (e) { error = e; }
      if (error) {
        err.textContent = loginMsg(error.message);
      } else {
        err.textContent = '';
        document.getElementById('sd-modal').style.display = 'none';
        isAdmin = true;
        ui();
        await up();
        await loadTournamentList();
      }
    });

    document.getElementById('sd-out').addEventListener('click', async () => {
      await sb.auth.signOut();
      isAdmin = false;
      ui();
    });

    (async () => {
      const { data: { session } } = await sb.auth.getSession();
      isAdmin = !!session;
      sessionKnown = true;
      if (!isAdmin && !urlTid) {
        const { data } = await sb.from('turniere').select('id').order('updated_at', { ascending: false }).limit(1);
        const firstRow = Array.isArray(data) ? data.at(0) : null;
        if (firstRow) {
          tid = firstRow.id;
          origSet('sd_active_tid', tid);
        }
      }
      await loadTournamentList();
      ui();
      subscribeLive();
      if (!isAdmin) {
        const row = await fetchRow();
        if (row && applyIfNew(row.daten, row.updated_at)) {
          softReload();
          return;
        }
        ui();
        restoreView();
        updateInfo();
        setInterval(async () => {
          if (!navigator.onLine || reloadTimer) return;
          const r = await fetchRow();
          if (r && applyIfNew(r.daten, r.updated_at)) scheduleReload(); else updateInfo();
        }, 10000);
      } else {
        await up();
        const inp = getNameInput();
        if (inp) {
          if (!inp.value.trim() && tid !== 'Aktuelles-Turnier') {
            applyTitleValue(tid);
            await up();
          } else if (inp.value.trim() && tid === 'Aktuelles-Turnier') {
            tid = inp.value.trim();
            origSet('sd_active_tid', tid);
            await sb.from('turniere').delete().eq('id', 'Aktuelles-Turnier');
            await up();
            await loadTournamentList();
          }
        }
      }
    })();
  }
})();
