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
    .sd-dialog input { display: block !important; width: 100%; padding: 10px; margin: 10px 0; border: 1px solid #ccc; border-radius: 6px; font-size: 16px; }
  `;
  document.head.appendChild(css);

  const bar = document.createElement('div');
  bar.id = 'sd-bar';
  bar.innerHTML = `
    <div class="sd-row" id="sd-r1">
      <span id="sd-lbl" style="font-weight:600;white-space:nowrap;">👀 Live-Ansicht</span>
      <div class="sd-right">
        <select id="sd-sel" title="SpinDay auswählen" style="display:none"></select>
      </div>
    </div>
    <div class="sd-row" id="sd-admin-r2" style="display:none">
      <button id="sd-new" type="button" class="sec"><svg width="13" height="13" viewBox="0 0 24 24" style="vertical-align:-2px;margin-right:3px"><circle cx="13" cy="9" r="7" fill="#0b5394"/><path d="M8.5 14.5L3 20l2.5 2.5 5.5-5.5z" fill="#9a5b00"/></svg>New</button>
      <button id="sd-del" type="button" class="del-sd">🗑 Delete</button>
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
  modal.innerHTML = `<div class="sd-dialog"><h3 style="margin:0 0 8px;color:#0b5394;font-weight:800">Spielleiter-Login</h3><input id="sd-mail" type="email" placeholder="E-Mail"><input id="sd-pass" type="password" placeholder="Passwort"><div id="sd-err" style="color:red;font-size:13px"></div><div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px"><button id="sd-cls" type="button" style="padding:8px 12px">Abbrechen</button><button id="sd-go" type="button" style="background:#0b5394;color:#fff;border:none;padding:8px 14px;border-radius:6px">Anmelden</button></div></div>`;
  document.body.appendChild(modal);

  const newModal = document.createElement('div');
  newModal.id = 'sd-new-modal';
  newModal.className = 'sd-overlay';
  newModal.innerHTML = `<div class="sd-dialog"><h3 style="margin:0 0 8px;color:#0b5394;font-weight:800">Neues SpinDay Turnier!</h3><input id="sd-new-name" type="text" placeholder="Turniername (z.B. Weihnachtsmarkt)"><div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px"><button id="sd-new-no" type="button" style="padding:8px 14px;border-radius:6px;border:1px solid #d1d5db;background:#f3f4f6">Abbrechen</button><button id="sd-new-yes" type="button" style="background:#0b5394;color:#fff;border:none;padding:8px 14px;border-radius:6px;font-weight:600">Anlegen</button></div></div>`;
  document.body.appendChild(newModal);

  const delModal = document.createElement('div');
  delModal.id = 'sd-del-modal';
  delModal.className = 'sd-overlay';
  delModal.innerHTML = `<div class="sd-dialog"><h3 style="margin:0 0 8px;color:#b3261e;font-weight:800">Sicher?</h3><p id="sd-del-txt" style="margin:0 0 16px;color:#374151;line-height:1.4"></p><div style="display:flex;gap:8px;justify-content:flex-end"><button id="sd-del-no" type="button" style="padding:8px 14px;border-radius:6px;border:1px solid #d1d5db;background:#f3f4f6">Abbrechen</button><button id="sd-del-yes" type="button" style="background:#b3261e;color:#fff;border:none;padding:8px 14px;border-radius:6px;font-weight:600">Löschen</button></div></div>`;
  document.body.appendChild(delModal);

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
  sdk.onload = start;
  document.head.appendChild(sdk);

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
        if (!k.startsWith('sb-') && k !== 'sd_active_tid') {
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

    const ui = () => {
      tag();
      document.body.classList.toggle('viewer-mode', !isAdmin);
      document.getElementById('sd-lbl').textContent = isAdmin ? '🛠️ Spielleiter:' : '👀 Live-Ansicht';
      document.getElementById('sd-in').style.display = isAdmin ? 'none' : 'inline-block';
      document.getElementById('sd-out').style.display = isAdmin ? 'inline-block' : 'none';
      document.getElementById('sd-sel').style.display = isAdmin ? 'inline-block' : 'none';
      document.getElementById('sd-admin-r2').style.display = isAdmin ? 'flex' : 'none';

      const navBtns = Array.from(document.querySelectorAll('nav button'));
      const firstNav = navBtns.at(0);
      const setupH2 = document.querySelector('#view-setup .card:first-child h2');
      if (firstNav) firstNav.textContent = isAdmin ? '1. Einstellungen' : '1. Teilnehmer';
      if (setupH2) setupH2.textContent = isAdmin ? 'Turnier anlegen' : 'Teilnehmerliste';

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

      if (!isAdmin) {
        const hasRounds = document.querySelectorAll('#roundsList details.round').length > 0;
        document.body.classList.toggle('not-started', !hasRounds);
        ['#view-rounds .card', '#view-table .card'].forEach(sel => {
          const box = document.querySelector(sel);
          if (!box) return;
          Array.from(box.childNodes).forEach(el => {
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
           if (hasRounds && !autoSwitched && firstNav && firstNav.classList.contains('active') && navBtns.at(1)) {
       autoSwitched = true;
       navBtns.at(1).click();
     }

      } else {
        document.body.classList.remove('not-started');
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
      Object.keys(localStorage).forEach(k => { if (!k.startsWith('sb-') && k !== 'sd_active_tid') origRemove(k); });
      syncing = false;

      const loaded = await down(false);
      if (!loaded && isAdmin) {
        await sb.from('turniere').upsert({ id: tid, daten: { _presetName: tid }, updated_at: new Date().toISOString() });
      }
      location.reload();
    }

    document.getElementById('sd-sel').addEventListener('change', e => switchTournament(e.target.value));

    document.getElementById('sd-new').addEventListener('click', () => {
      const inp = document.getElementById('sd-new-name');
      inp.value = '';
      document.getElementById('sd-new-modal').style.display = 'flex';
      setTimeout(() => inp.focus(), 50);
    });

    document.getElementById('sd-new-yes').addEventListener('click', async () => {
      const val = document.getElementById('sd-new-name').value.trim();
      if (!val) return;
      document.getElementById('sd-new-modal').style.display = 'none';
      await switchTournament(val);
    });

    document.getElementById('sd-del').addEventListener('click', () => {
      const currentName = document.getElementById('sd-sel').value || tid;
      document.getElementById('sd-del-txt').textContent = 'Soll der SpinDay „' + currentName + '“ wirklich endgültig gelöscht werden?';
      document.getElementById('sd-del-modal').style.display = 'flex';
    });

    document.getElementById('sd-del-yes').addEventListener('click', async () => {
      document.getElementById('sd-del-modal').style.display = 'none';
      const currentName = document.getElementById('sd-sel').value || tid;
      await sb.from('turniere').delete().eq('id', currentName);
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

    document.getElementById('sd-poster').addEventListener('click', () => {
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
      const w = window.open('', '_blank');
      if (!w) { alert('Bitte Pop-ups erlauben, um das PDF zu erstellen.'); return; }
      w.document.write(`<!DOCTYPE html><html lang="de"><head><meta charset="UTF-8"><title>SpinDay – ${tid}</title><style>@page{size:A4 portrait;margin:18mm;}body{font-family:"Segoe UI",Roboto,Arial,sans-serif;margin:0;color:#111827;text-align:center;}.hdr{background:#0b5394;color:#fff;padding:22px 26px;border-radius:14px;display:flex;align-items:center;justify-content:center;gap:20px;-webkit-print-color-adjust:exact;print-color-adjust:exact;}.hdr img{height:76px;width:auto;display:block;}.hdr-txt{text-align:left;border-left:2px solid rgba(255,255,255,.4);padding-left:20px;}.hdr h1{margin:0;font-size:32px;letter-spacing:.5px;}.hdr p{margin:4px 0 0;font-size:17px;font-weight:600;opacity:.95;}.tname{margin:34px 0 10px;font-size:34px;font-weight:800;color:#0b5394;}.sub{font-size:19px;color:#374151;margin:0 0 28px;}.codebox{display:inline-block;padding:24px;border:3px solid #0b5394;border-radius:18px;background:#fff;}.codebox svg{width:270px;height:270px;display:block;}.url{margin-top:26px;font-size:15px;color:#374151;word-break:break-all;background:#f3f4f6;padding:12px 16px;border-radius:8px;display:inline-block;max-width:90%;}.foot{margin-top:34px;font-size:15px;color:#6b7280;}</style></head><body><div class="hdr"><img src="${logoSrc}" alt="SpinDay"><div class="hdr-txt"><h1>SpinDay</h1><p>Let´s SPIN with PASSION</p></div></div><div class="tname">${tid}</div><p class="sub">Live-Ergebnisse, Paarungen &amp; Rangliste direkt auf deinem Smartphone:</p><div class="codebox">${svgCode || '<p>QR-Code wird geladen...</p>'}</div><br><div class="url">${shareUrl}</div><div class="foot">QR-Code einfach mit der Smartphone-Kamera scannen oder Link im Browser öffnen.</div><script>window.onload=()=>setTimeout(()=>window.print(),300);</script></body></html>`);
      w.document.close();
    });
    let syncTimer = null;
    localStorage.setItem = (k, v) => {
      origSet(k, v);
      if (isAdmin && !syncing && !k.startsWith('sb-') && k !== 'sd_active_tid') {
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

    async function up() {
      const snap = {};
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k.startsWith('sb-') && k !== 'sd_active_tid') snap[k] = localStorage.getItem(k);
      }
      try {
        const { error } = await sb.from('turniere').upsert({ id: tid, daten: snap, updated_at: new Date().toISOString() });
        if (error) {
          sdWarn('Speichern in der Cloud fehlgeschlagen: ' + error.message);
          return false;
        }
      } catch (e) {
        sdWarn('Speichern fehlgeschlagen – keine Internetverbindung? Daten bleiben auf diesem Gerät.');
        return false;
      }
      sdWarnClear();
      return true;
    }

    async function down(rel) {
      const { data } = await sb.from('turniere').select('daten').eq('id', tid).single();
      if (data && data.daten && Object.keys(data.daten).length > 0) {
        syncing = true;
        Object.keys(localStorage).forEach(k => { if (!k.startsWith('sb-') && k !== 'sd_active_tid') origRemove(k); });
        Object.entries(data.daten).forEach(([k, v]) => {
          if (k !== '_presetName') origSet(k, v);
        });
        syncing = false;
        if (rel) location.reload();
        return true;
      }
      return false;
    }

    let liveCh = null;
    function subscribeLive() {
      if (liveCh) sb.removeChannel(liveCh);
      liveCh = sb.channel('live-' + tid).on('postgres_changes', { event: '*', schema: 'public', table: 'turniere', filter: 'id=eq.' + tid }, p => {
      if (!isAdmin && p.new && p.new.daten) {
        syncing = true;
        Object.entries(p.new.daten).forEach(([k, v]) => {
          if (k !== '_presetName') origSet(k, v);
        });
        syncing = false;
        location.reload();
      }
    }).subscribe();
    }

    document.getElementById('sd-go').addEventListener('click', async () => {
      const email = document.getElementById('sd-mail').value.trim();
      const password = document.getElementById('sd-pass').value;
      const err = document.getElementById('sd-err');
      err.textContent = 'Prüfe...';
      const { error } = await sb.auth.signInWithPassword({ email, password });
      if (error) {
        err.textContent = error.message;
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
        const before = JSON.stringify(localStorage);
        await down(false);
        if (JSON.stringify(localStorage) !== before) {
          location.reload();
          return;
        }
        ui();
        setInterval(async () => {
          const prev = JSON.stringify(localStorage);
          await down(false);
          if (JSON.stringify(localStorage) !== prev) location.reload();
        }, 10000);
      } else {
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
