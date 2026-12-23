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
    #sd-bar { max-width: 520px; margin: 28px auto 36px; padding: 18px 16px; background: #fff; border: 1px solid #d1d5db; border-radius: 16px; box-shadow: 0 4px 16px rgba(11,83,148,.08); color: #374151; display: flex; flex-direction: column; gap: 12px; font-size: 14px; }
    #sd-bar .sd-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 6px 10px; text-align: center; }
    #sd-lbl { font-weight: 800; color: #0b5394; font-size: 16px; white-space: nowrap; }
    #sd-live { font-size: 12px; font-weight: 700; padding: 3px 10px; border-radius: 999px; white-space: nowrap; background: #f3f4f6; color: #6b7280; }
    #sd-live.ok { background: #e7f5ea; color: #1e7b34; }
    #sd-live.warn { background: #fff4e0; color: #9a5b00; }
    #sd-live.err { background: #fdecea; color: #b3261e; }
    #sd-bar .sd-sub { text-align: center; font-size: 12px; color: #6b7280; margin-top: -6px; }
    #sd-sel-wrap select { width: 100%; min-height: 48px; padding: 10px 12px; border: 2px solid #0b5394; border-radius: 10px; font-size: 16px; font-weight: 700; color: #0b5394; background: #fff; }
    #sd-bar .sd-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    #sd-bar button { font-family: inherit; cursor: pointer; white-space: nowrap; }
    #sd-bar .sd-grid button { min-height: 48px; padding: 10px 8px; border-radius: 10px; font-size: 14px; font-weight: 700; display: flex; align-items: center; justify-content: center; gap: 6px; background: #e8f0fa; color: #0b5394; border: 1px solid #c7dbf2; }
    #sd-bar .sd-grid button:active { filter: brightness(.95); }
    #sd-bar .sd-grid button.del-sd { background: #fff; color: #b3261e; border: 1px solid #e6a49f; }
    #sd-bar #sd-in { width: 100%; min-height: 52px; border: none; border-radius: 12px; background: #0b5394; color: #fff; font-size: 16px; font-weight: 800; }
    #sd-bar #sd-out { width: 100%; min-height: 40px; border: none; background: none; color: #6b7280; font-size: 14px; font-weight: 600; text-decoration: underline; }
    #sd-bar button:focus-visible, #sd-sel-wrap select:focus-visible { outline: 3px solid #0e9aa7; outline-offset: 2px; }
    #sd-bar .sd-sep { height: 1px; background: #e5e7eb; margin: 2px 0; }
    @media (min-width: 700px) { #sd-bar { max-width: 640px; } #sd-admin-r2 { grid-template-columns: repeat(4, 1fr); } }
    .sd-overlay { display: none; position: fixed; inset: 0; background: rgba(0,0,0,.6); z-index: 100000; align-items: center; justify-content: center; padding: 16px; }
    .sd-dialog { background: #fff; padding: 20px; border-radius: 10px; width: 100%; max-width: 350px; box-shadow: 0 10px 25px rgba(0,0,0,.25); }
    #sd-info { display: block; }
    #sd-net { display: none; font-size: 12px; font-weight: 700; color: #b3261e; white-space: nowrap; }
    body.sd-offline #sd-net { display: inline; }
    body.sd-offline #sd-share, body.sd-offline #sd-qr, body.sd-offline #sd-in,
    body.sd-offline #sd-new, body.sd-offline #sd-del, body.sd-offline #sd-sel { opacity: .45; pointer-events: none; }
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
    <div class="sd-head" id="sd-r1">
      <span id="sd-lbl">\uD83D\uDC40 Live-Ansicht</span>
      <span id="sd-live" role="status">verbinde …</span>
      <span id="sd-net" role="status">\uD83D\uDCF4 offline – nur lokal</span>
    </div>
    <div class="sd-sub" id="sd-info" aria-live="polite"></div>
    <div id="sd-sel-wrap" style="display:none"><select id="sd-sel" title="SpinDay auswählen" aria-label="Turnier auswählen"></select></div>
    <div class="sd-grid" id="sd-admin-r2" style="display:none">
      <button id="sd-new" type="button"><svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><circle cx="13" cy="9" r="7" fill="#0b5394"/><path d="M8.5 14.5L3 20l2.5 2.5 5.5-5.5z" fill="#9a5b00"/></svg>Neues Turnier</button>
      <button id="sd-save-btn" type="button">\uD83D\uDCBE Sichern</button>
      <button id="sd-load-btn" type="button">\uD83D\uDCC2 Laden</button>
      <button id="sd-del" type="button" class="del-sd">\uD83D\uDDD1 Löschen</button>
    </div>
    <div class="sd-grid" id="sd-r3">
      <button id="sd-share" type="button">\uD83D\uDD17 Zuschauer-Link</button>
      <button id="sd-qr" type="button">\uD83D\uDCF1 QR-Code</button>
    </div>
    <div class="sd-sep"></div>
    <button id="sd-in" type="button">\uD83D\uDD10 Als Spielleiter anmelden</button>
    <button id="sd-out" type="button" style="display:none">Abmelden</button>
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
  confModal.innerHTML = `<div class="sd-dialog"><h3 style="margin:0 0 8px;color:#b3261e;font-weight:800">Achtung: anderer Stand in der Cloud</h3><p style="margin:0 0 16px;color:#374151;line-height:1.4">Dieselbe Eingabe wurde auf einem <b>anderen Gerät</b> anders geändert. Welcher Stand soll gelten?</p><div id="sd-conf-list" style="margin:-6px 0 14px;font-size:13px;color:#111827;line-height:1.45"></div><div style="display:flex;flex-direction:column;gap:8px"><button id="sd-conf-load" type="button" style="background:#0b5394;color:#fff;border:none;padding:10px 14px;border-radius:6px;font-weight:600">Cloud-Stand laden (empfohlen)</button><button id="sd-conf-keep" type="button" style="padding:10px 14px;border-radius:6px;border:1px solid #b3261e;background:#fff;color:#b3261e;font-weight:600">Meinen Stand behalten (überschreibt die Cloud)</button></div></div>`;
  document.body.appendChild(confModal);

  const qrModal = document.createElement('div');
  qrModal.id = 'sd-qr-modal';
  qrModal.className = 'sd-overlay';
  qrModal.innerHTML = `<div class="sd-dialog" style="max-width:380px;text-align:center"><h3 id="sd-qr-name" style="margin:0 0 4px;color:#0b5394;font-weight:800;word-break:break-word"></h3><p style="margin:0 0 12px;color:#374151;font-size:14px">Mit der Handykamera scannen – Live-Ergebnisse &amp; Rangliste</p><div id="sd-qr-box" style="display:flex;align-items:center;justify-content:center;width:240px;height:240px;max-width:100%;margin:0 auto;padding:10px;border:3px solid #0b5394;border-radius:14px;background:#fff;color:#6b7280;font-size:13px;box-sizing:border-box">QR-Code wird erstellt …</div><div id="sd-qr-url" style="margin:12px 0 14px;font-size:12px;color:#374151;word-break:break-all;background:#f3f4f6;padding:8px 10px;border-radius:6px"></div><div style="display:flex;flex-direction:column;gap:8px"><button id="sd-qr-print" type="button" style="background:#0b5394;color:#fff;border:none;padding:11px 14px;border-radius:8px;font-weight:700;font-size:15px">\uD83D\uDDA8 Als A4-Aushang drucken</button><button id="sd-qr-close" type="button" style="padding:10px 14px;border-radius:8px;border:1px solid #d1d5db;background:#f3f4f6;font-weight:600">Schließen</button></div></div>`;
  document.body.appendChild(qrModal);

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
    const NOKEYS = ['setItem', 'getItem', 'removeItem', 'clear', 'key', 'length'];
    const isAppKey = k => !k.startsWith('sb-') && !k.startsWith('sd_') && !NOKEYS.includes(k);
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
    const protoSet = Storage.prototype.setItem;
    const origSet = (k, v) => protoSet.call(localStorage, k, v);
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
        if (b.closest('#sd-bar') || b.closest('.sd-overlay')) return;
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
      setTxt(document.getElementById('sd-lbl'), isAdmin ? '🛠️ Spielleiter-Modus' : '👀 Live-Ansicht');
      document.getElementById('sd-in').style.display = isAdmin ? 'none' : '';
      document.getElementById('sd-out').style.display = isAdmin ? '' : 'none';
      document.getElementById('sd-sel-wrap').style.display = isAdmin ? '' : 'none';
      document.getElementById('sd-admin-r2').style.display = isAdmin ? '' : 'none';

      // Untere Leiste: Beschriftungen setzt index.html; hier nur die Reiter finden
      const firstNav = document.querySelector('nav button[data-view="setup"]');
      const dashNav = document.querySelector('nav button[data-view="dash"]');
      const setupH2 = document.querySelector('#view-setup .card:first-child h2');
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
        // Zuschauer: nur EINMAL automatisch von „1. Teilnehmer“ zu „2. Runden“ wechseln.
        // Merker wird auch gesetzt, wenn die App schon auf „2. Runden“ startet – sonst würde der
        // erste bewusste Klick auf „1. Teilnehmer“ sofort wieder zurückgesprungen.
        if (!isAdmin && hasRounds && !autoSwitched) {
          autoSwitched = true;
          if (firstNav && firstNav.classList.contains('active') && dashNav) dashNav.click();
        }

      }
    };
    // Bewusster Klick auf einen Reiter: danach nie mehr automatisch umschalten
    document.addEventListener('click', e => { if (e.isTrusted && e.target.closest && e.target.closest('nav button')) autoSwitched = true; }, true);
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
        try { await sb.from('turnier_pins').update({ tid }).eq('tid', oldTid); } catch (e) {}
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
      try { await sb.from('turnier_pins').delete().eq('tid', currentName); } catch (e) {}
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

    const viewerUrl = () => location.origin + location.pathname + '?t=' + encodeURIComponent(tid);
    async function qrSvg(url, scale) {
      for (let i = 0; i < 25 && !window.bwipjs; i++) await new Promise(r => setTimeout(r, 200));
      if (!window.bwipjs) return '';
      try { return window.bwipjs.toSVG({ bcid: 'qrcode', text: url, scale: scale || 8, includetext: false }); } catch (e) { return ''; }
    }
    document.getElementById('sd-qr').addEventListener('click', async () => {
      const url = viewerUrl(), box = document.getElementById('sd-qr-box');
      document.getElementById('sd-qr-name').textContent = tid;
      document.getElementById('sd-qr-url').textContent = url;
      box.innerHTML = 'QR-Code wird erstellt …';
      qrModal.style.display = 'flex';
      const svg = await qrSvg(url, 6);
      if (url !== viewerUrl()) return;
      box.innerHTML = svg || 'QR-Code konnte nicht erstellt werden (keine Internetverbindung?). Bitte den Link verwenden.';
      const el = box.querySelector('svg'); if (el) { el.style.width = '100%'; el.style.height = '100%'; el.style.display = 'block'; }
    });
    document.getElementById('sd-qr-close').addEventListener('click', () => { qrModal.style.display = 'none'; });
    qrModal.addEventListener('click', e => { if (e.target === qrModal) qrModal.style.display = 'none'; });
    document.getElementById('sd-qr-print').addEventListener('click', async () => {
      qrModal.style.display = 'none';
      // Fenster sofort öffnen (sonst blockiert der Browser), Inhalt folgt
      const w = window.open('', '_blank');
      if (w) w.document.write('<p style="font-family:sans-serif;padding:20px">QR-Aushang wird erstellt …</p>');
      const shareUrl = viewerUrl();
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
      const svgCode = await qrSvg(shareUrl, 8);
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
    // Speichern abfangen (über den Prototyp – eine direkte Zuweisung an localStorage würde nur einen Eintrag „setItem“ anlegen)
    try { NOKEYS.forEach(k => { if (localStorage.getItem(k) !== null) origRemove(k); }); } catch (e) {}
    Storage.prototype.setItem = function (k, v) {
      protoSet.call(this, k, v);
      if (this !== localStorage) return;
      if (isAdmin && !syncing && isAppKey(String(k))) {
        clearTimeout(syncTimer);
        syncTimer = setTimeout(async () => {
          if (renaming) return;
          await up();
        }, 500);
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

    /* ---- Abgleich mehrerer Geräte: Basisstand + Zusammenführen pro Partie ---- */
    const BASEKEY = 'sd_base';
    function getBase() { try { const o = JSON.parse(localStorage.getItem(BASEKEY) || 'null'); return o && o.tid === tid ? o.d : null; } catch (e) { return null; } }
    function setBase(d) { try { origSet(BASEKEY, JSON.stringify({ tid, d: stripMeta(d) })); } catch (e) {} }
    function stripMeta(d) { const o = {}; Object.keys(d || {}).forEach(k => { if (!k.startsWith('_') && isAppKey(k)) o[k] = d[k]; }); return o; }
    function localSnap() { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (isAppKey(k)) o[k] = localStorage.getItem(k); } return o; }
    // stabile Darstellung, gerätebezogene Felder (gedruckt) zählen nicht
    function stable(v) {
      if (Array.isArray(v)) return '[' + v.map(stable).join(',') + ']';
      if (v && typeof v === 'object') return '{' + Object.keys(v).filter(k => k !== 'printed').sort().map(k => JSON.stringify(k) + ':' + stable(v[k])).join(',') + '}';
      return JSON.stringify(v === undefined ? null : v);
    }
    function canon(str) { if (str == null) return ''; try { return stable(JSON.parse(str)); } catch (e) { return String(str); } }
    function sameSnap(a, b) {
      const ks = new Set(Object.keys(a || {}).concat(Object.keys(b || {})));
      for (const k of ks) { if (k.startsWith('_')) continue; if (canon((a || {})[k]) !== canon((b || {})[k])) return false; }
      return true;
    }
    const mSig = m => m ? stable([m.raw || [], m.result || null, !!m.locked, m.table == null ? null : m.table, !!m.hold, m.sub || null]) : '';
    function structSig(st) {
      const se = Object.assign({}, st.settings || {}); ['tables', 'tieMode', 'setsKO', 'setsFinal', 'gman', 'tman', 'mt', 'mtE', 'entry'].forEach(k => delete se[k]);
      return stable([!!st.started, (st.players || []).map(p => [p.id, p.name, p.group]), se, (st.rounds || []).map(r => r.map(m => [m.a, m.b, !!m.p3]))]);
    }
    // 3-Wege-Zusammenführung des Turnierstands: Basis (letzter gemeinsamer Stand), lokal, Cloud
    function mergeApp(bS, lS, rS) {
      const cb = canon(bS), cl = canon(lS), cr = canon(rS);
      if (cl === cr) return { ok: true, s: rS };
      if (cl === cb) return { ok: true, s: rS };
      if (cr === cb) return { ok: true, s: lS };
      let B, L, R;
      try { B = JSON.parse(bS); L = JSON.parse(lS); R = JSON.parse(rS); } catch (e) { return { ok: false, conf: [] }; }
      if (!B || !L || !R) return { ok: false, conf: [] };
      const sb0 = structSig(B), sl = structSig(L), sr = structSig(R);
      let base, other;
      if (sr === sb0) { base = L; other = R; }
      else if (sl === sb0 || sl === sr) { base = R; other = L; }
      else return { ok: false, conf: ['Auf beiden Geräten wurde gleichzeitig die Turnierstruktur geändert (z. B. Runde ausgelost oder zurückgenommen).'] };
      const out = JSON.parse(JSON.stringify(base)), conf = [];
      const nm = id => { const p = (out.players || []).find(x => x.id === id); return p ? p.name : '?'; };
      const res = m => m && m.result ? m.result.sa + ':' + m.result.sb : ((m && (m.raw || []).filter(Boolean).join(' ')) || 'leer');
      (other.rounds || []).forEach((r, ri) => r.forEach((m, mi) => {
        if (m.b === null) return;
        const bm = B.rounds && B.rounds[ri] && B.rounds[ri][mi];
        const bSig = bm && bm.a === m.a && bm.b === m.b ? mSig(bm) : null;
        const oSig = mSig(m);
        if (oSig === bSig) return;                                   // auf dem anderen Gerät unverändert
        const om = out.rounds && out.rounds[ri] && out.rounds[ri][mi];
        if (!om || om.a !== m.a || om.b !== m.b) { if (bSig !== null) conf.push(nm(m.a) + ' – ' + nm(m.b) + ': Partie existiert nicht mehr'); return; }
        const outSig = mSig(om);
        if (outSig === oSig) return;
        const onlyTable = stable([om.raw, om.result, !!om.locked, om.sub || null]) === stable([m.raw, m.result, !!m.locked, m.sub || null]);
        if (outSig === bSig || onlyTable) {
          if (outSig === bSig) { ['raw', 'sub', 'result', 'locked', 'played', 'table', 'hold', 'tEnd'].forEach(k => { om[k] = m[k] === undefined ? om[k] : JSON.parse(JSON.stringify(m[k])); }); }
          return;
        }
        conf.push(nm(m.a) + ' – ' + nm(m.b) + ': hier ' + res(base === L ? om : m) + ' · anderes Gerät ' + res(base === L ? m : om));
      }));
      ['name', 'draft', 'listDone'].forEach(k => { if (stable(other[k]) !== stable(B[k]) && stable(out[k]) === stable(B[k])) out[k] = other[k]; });
      ['tables', 'tieMode', 'setsKO', 'setsFinal', 'gman', 'tman', 'mt', 'mtE', 'entry'].forEach(k => {
        const o = other.settings || {}, b0 = B.settings || {}; out.settings = out.settings || {};
        if (stable(o[k]) !== stable(b0[k]) && stable(out.settings[k]) === stable(b0[k])) out.settings[k] = o[k];
      });
      // gedruckt-Status bleibt gerätebezogen
      (out.rounds || []).forEach((r, ri) => r.forEach((m, mi) => { const lm = L.rounds && L.rounds[ri] && L.rounds[ri][mi]; if (lm && lm.a === m.a && lm.b === m.b) m.printed = lm.printed; }));
      if (conf.length) return { ok: false, conf };
      return { ok: true, s: JSON.stringify(out) };
    }
    function writeLocal(d) {
      syncing = true;
      Object.keys(localStorage).forEach(k => { if (isAppKey(k)) origRemove(k); });
      Object.entries(d).forEach(([k, v]) => { if (!k.startsWith('_') && isAppKey(k)) origSet(k, v); });
      syncing = false;
    }
    // Neu zeichnen ohne Seiten-Reload (verhindert Flackern und die Reload-Sperre)
    let refreshT = null;
    function refreshApp() {
      if (!(window.SpinDay && window.SpinDay.refresh)) { scheduleReload(); return; }
      // sofort: der Speicherstand der App muss sofort zum neuen Datenstand passen
      try { window.SpinDay.refresh(); if (isAdmin && window.SpinDay.heal) window.SpinDay.heal(); } catch (e) { scheduleReload(); return; }
      clearTimeout(refreshT);
      refreshT = setTimeout(() => { ui(); updateInfo(); }, 60);
    }
    // Cloud-Stand eines anderen Geräts übernehmen bzw. mit den eigenen Eingaben zusammenführen
    // Rückgabe: false = echter Konflikt, 'push' = eigene Änderungen müssen noch hoch, true = fertig
    let lastConflict = null;
    function syncRemote(row) {
      if (!row || !row.daten) return true;
      const R = stripMeta(row.daten), L = localSnap(), Bm = getBase();
      const key = 'spinday-app';
      let res;
      if (sameSnap(L, R)) res = { ok: true, s: R[key] };
      else if (Bm) res = mergeApp(Bm[key] == null ? null : Bm[key], L[key] == null ? null : L[key], R[key] == null ? null : R[key]);
      else if (localEmpty()) res = { ok: true, s: R[key] };
      else res = { ok: false, conf: [] };
      if (!res.ok) { lastConflict = row; showConflict(res.conf); return false; }
      const merged = Object.assign({}, R); if (res.s != null) merged[key] = res.s; else delete merged[key];
      const changedLocal = !sameSnap(L, merged);
      if (changedLocal) writeLocal(merged);
      setBase(R); markSynced(row.updated_at); lastCloudAt = row.updated_at;
      if (changedLocal) refreshApp(); else updateInfo();
      return sameSnap(merged, R) ? true : 'push';
    }
    async function ensureBase() {
      if (getBase() || !knownAt()) return;
      const row = await fetchRow();
      if (row && row.daten && sameTime(row.updated_at, knownAt())) setBase(row.daten);
    }

    let pending = false, conflictOpen = false, lastSentAt = null, upChain = Promise.resolve();
    function up(force) {
      upChain = upChain.then(() => doUp(force)).catch(() => false);
      return upChain;
    }
    async function doUp(force, tries) {
      tries = tries || 0;
      if (!isAdmin) return false;
      if (conflictOpen && !force) return false;
      if (!navigator.onLine) {
        pending = true;
        sdWarn('Offline – Eingaben sind auf diesem Gerät gespeichert und werden automatisch gesendet, sobald wieder Netz da ist.');
        return false;
      }
      try {
        let cur = null;
        if (!force) {
          const r0 = await sb.from('turniere').select('updated_at').eq('id', tid).maybeSingle();
          if (r0.error) throw r0.error;
          cur = r0.data;
          if (cur && !sameTime(cur.updated_at, knownAt()) && !ownSent.has(Date.parse(cur.updated_at))) {
            const row = await fetchRow();
            const r = syncRemote(row);
            if (r === false) return false;
            if (r === true) { pending = false; sdWarnClear(); return true; }
            cur = row;
          }
          const base = getBase();
          if (cur && base && sameTime(cur.updated_at, knownAt()) && sameSnap(localSnap(), base)) { pending = false; sdWarnClear(); return true; }
        }
        const snap = localSnap();
        snap._dev = DEVICE;
        const at = new Date().toISOString();
        lastSentAt = at;
        ownSent.add(Date.parse(at));
        const kat = knownAt();
        let saved = null;
        if (!force && cur && kat && tries < 3) {
          // nur schreiben, wenn seit dem letzten Abgleich niemand anderes gespeichert hat
          const r1 = await sb.from('turniere').update({ daten: snap, updated_at: at }).eq('id', tid).eq('updated_at', kat).select('updated_at');
          if (r1.error) throw r1.error;
          saved = Array.isArray(r1.data) ? r1.data[0] : r1.data;
          if (!saved) return doUp(false, tries + 1);   // zwischenzeitlich geändert → erneut abgleichen
        } else {
          const r2 = await sb.from('turniere').upsert({ id: tid, daten: snap, updated_at: at }).select('updated_at').maybeSingle();
          if (r2.error) throw r2.error;
          saved = r2.data;
        }
        setBase(snap);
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

    function showConflict(list) {
      const box = document.getElementById('sd-conf-list');
      if (box) box.innerHTML = (list || []).length ? '<ul style="margin:0;padding-left:18px">' + list.slice(0, 6).map(t => '<li>' + esc(t) + '</li>').join('') + '</ul>' : '';
      if (conflictOpen) return;
      conflictOpen = true;
      document.getElementById('sd-conf-modal').style.display = 'flex';
    }
    document.getElementById('sd-conf-load').addEventListener('click', async () => {
      document.getElementById('sd-conf-modal').style.display = 'none';
      conflictOpen = false;
      await down(true);
      const s0 = localSnap(); setBase(s0);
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
          if (!k.startsWith('_') && isAppKey(k)) origSet(k, v);
        });
        syncing = false;
        setBase(data.daten);
        if (rel) refreshApp();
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
      el.textContent = txt;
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
      Object.entries(daten).forEach(([k, v]) => { if (!k.startsWith('_') && isAppKey(k)) origSet(k, v); });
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

    let liveCh = null, liveOk = false, retryMs = 2000, retryT = null, lastOkAt = Date.now();
    function setLive() {
      const el = document.getElementById('sd-live'); if (!el) return;
      let cls, t;
      if (!navigator.onLine) { cls = 'err'; t = '\uD83D\uDD34 offline'; }
      else if (liveOk) { cls = 'ok'; t = '\uD83D\uDFE2 Live'; }
      else if (Date.now() - lastOkAt > 180000) { cls = 'err'; t = '\uD83D\uDD34 keine Verbindung – Seite neu laden'; }
      else { cls = 'warn'; t = '\uD83D\uDFE1 verbindet neu …'; }
      if (el.className !== cls) el.className = cls;
      if (el.textContent !== t) el.textContent = t;
    }
    function remoteRow(row) {
      if (!row) return;
      lastOkAt = Date.now();
      if (isAdmin) {
        const mine = (row.daten && row.daten._dev === DEVICE) || ownSent.has(Date.parse(row.updated_at));
        if (mine || sameTime(row.updated_at, knownAt())) { updateInfo(); return; }
        upChain = upChain.then(async () => { const r = syncRemote(row); if (r === 'push') await doUp(); }).catch(() => false);
        return;
      }
      if (applyIfNew(row.daten, row.updated_at)) refreshApp(); else updateInfo();
    }
    async function catchUp() {
      if (!navigator.onLine) { setLive(); return; }
      const row = await fetchRow();
      if (row) { lastOkAt = Date.now(); remoteRow(row); }
      setLive();
    }
    function scheduleResub() {
      if (retryT) return;
      retryT = setTimeout(() => { retryT = null; subscribeLive(); }, retryMs);
      retryMs = Math.min(Math.round(retryMs * 2.5), 30000);
    }
    function subscribeLive() {
      const old = liveCh; liveCh = null; liveOk = false; setLive();
      if (old) { try { sb.removeChannel(old); } catch (e) {} }
      const ch = sb.channel('live-' + tid + '-' + Math.random().toString(36).slice(2, 7));
      liveCh = ch;
      ch.on('postgres_changes', { event: '*', schema: 'public', table: 'turniere', filter: 'id=eq.' + tid }, async p => {
        if (ch !== liveCh) return;
        // Inhalt immer frisch holen (große Datensätze kommen per Realtime evtl. unvollständig)
        const row = await fetchRow();
        remoteRow(row || (p.new && p.new.daten ? p.new : null));
      }).subscribe(status => {
        if (ch !== liveCh) return;
        if (status === 'SUBSCRIBED') { liveOk = true; retryMs = 2000; lastOkAt = Date.now(); setLive(); catchUp(); }
        else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' || status === 'CLOSED') { liveOk = false; setLive(); scheduleResub(); }
      });
    }
    // Zurück in die App / Netz wieder da: sofort nachladen und ggf. neu verbinden
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState !== 'visible') return;
      catchUp();
      if (!liveOk) { clearTimeout(retryT); retryT = null; retryMs = 2000; subscribeLive(); }
    });
    window.addEventListener('online', () => { setLive(); catchUp(); if (!liveOk) { clearTimeout(retryT); retryT = null; retryMs = 2000; subscribeLive(); } });
    window.addEventListener('offline', setLive);
    // Sicherheitsnetz: regelmäßig nachsehen (ohne Live-Verbindung öfter)
    let pollTick = 0;
    setInterval(() => {
      setLive();
      if (!sessionKnown || !navigator.onLine || document.visibilityState === 'hidden') return;
      pollTick += 5;
      const every = liveOk ? 30 : 10;
      if (pollTick >= every) { pollTick = 0; catchUp(); }
    }, 5000);


    /* V50: Schnittstelle für die Ergebniseingabe mit PIN */
    window.SDcloud = {
      isAdmin: () => isAdmin,
      tid: () => tid,
      async pins() {
        const { data, error } = await sb.from('turnier_pins').select('pid, name, pin').eq('tid', tid);
        if (error) throw error;
        return Array.isArray(data) ? data : [];
      },
      async savePins(rows) {
        const { error } = await sb.from('turnier_pins').upsert(rows.map(r => ({ tid, pid: String(r.pid), name: r.name, pin: String(r.pin) })));
        if (error) throw error;
      },
      async submit(o) {
        if (!navigator.onLine) return { ok: false, msg: 'Keine Internetverbindung.' };
        const { data, error } = await sb.rpc('sd_pin_ergebnis', { p_tid: tid, p_ri: o.ri, p_mi: o.mi, p_gi: o.gi, p_match: o.match, p_pin_a: String(o.pinA), p_pin_b: String(o.pinB) });
        if (error) throw error;
        if (data && data.ok) setTimeout(catchUp, 300);
        return data || { ok: false };
      }
    };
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
        await ensureBase();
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
        if (row) lastOkAt = Date.now();
        if (row && applyIfNew(row.daten, row.updated_at)) refreshApp();
        ui();
        restoreView();
        updateInfo();
      } else {
        await ensureBase();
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
