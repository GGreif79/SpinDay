(function() {
  const SUPABASE_URL = 'https://' + 'bnzrhylsnogglhdmsufa' + '.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_ch8e0PkEMsCnrcgWU4TFTQ__kOWjSZx';

  const css = document.createElement('style');
  css.textContent = `
    body.viewer-mode .admin-only,
    body.viewer-mode nav button:first-child,
    body.viewer-mode details.help,
    body.viewer-mode button[data-act="slips"],
    body.viewer-mode .sets input,
    body.viewer-mode .mfoot button,
    body.viewer-mode button[data-act="edit"],
    body.viewer-mode button[data-act="save"],
    body.viewer-mode #sec-setup .card:not(#sd-viewer-roster),
    body.viewer-mode #sec-setup input,
    body.viewer-mode #sec-setup select,
    body.viewer-mode #sec-setup button,
    body.viewer-mode #sec-setup .del,
    body.viewer-mode #sec-setup .chk { display: none !important; }
    body.viewer-mode #sec-setup.has-roster { display: block !important; }
    body.viewer-mode #sec-setup.has-roster .card:first-child { display: block !important; }
    body.viewer-mode #sec-setup.has-roster .card:first-child > *:not(h2):not(#plTable) { display: none !important; }
    body.viewer-mode #plTable input { border: none !important; background: transparent !important; padding: 4px !important; font-weight: 600; color: #111827 !important; pointer-events: none; }
    #sd-bar { max-width: 1100px; margin: 24px auto 32px; padding: 12px 16px; background: #fff; border: 1px solid #d1d5db; border-radius: 10px; color: #374151; display: flex; flex-wrap: wrap; gap: 10px; justify-content: space-between; align-items: center; font-size: 14px; }
    #sd-bar select { padding: 7px 10px; border: 1px solid #0b5394; border-radius: 6px; font-size: 14px; font-weight: 600; color: #0b5394; background: #fff; max-width: 220px; }
    #sd-bar button { background: #0b5394; color: #fff; border: none; padding: 7px 12px; border-radius: 6px; font-weight: 600; cursor: pointer; font-size: 13px; }
    #sd-bar button.sec { background: #e8f0fa; color: #0b5394; }
    #sd-bar button#sd-out { background: #fff; color: #b3261e; border: 1px solid #b3261e; }
    #sd-modal { display: none; position: fixed; inset: 0; background: rgba(0,0,0,.6); z-index: 100000; align-items: center; justify-content: center; padding: 16px; }
    #sd-box { background: #fff; padding: 20px; border-radius: 10px; width: 100%; max-width: 350px; }
    #sd-box input { display: block !important; width: 100%; padding: 10px; margin: 10px 0; border: 1px solid #ccc; border-radius: 6px; font-size: 16px; }
  `;
  document.head.appendChild(css);

  const bar = document.createElement('div');
  bar.id = 'sd-bar';
  bar.innerHTML = `
    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
      <span id="sd-lbl">👀 Zuschauer</span>
      <select id="sd-sel" title="Turnier auswählen"></select>
      <button id="sd-new" type="button" class="sec" style="display:none">+ Turnier</button>
      <button id="sd-share" type="button" class="sec">🔗 Link</button>
    </div>
    <div>
      <button id="sd-in" type="button">🔐 Spielleiter-Login</button>
      <button id="sd-out" type="button" style="display:none">Abmelden</button>
    </div>
  `;
  const mainEl = document.querySelector('main');
  if (mainEl) mainEl.appendChild(bar); else document.body.appendChild(bar);

  const modal = document.createElement('div');
  modal.id = 'sd-modal';
  modal.innerHTML = `<div id="sd-box"><h3 style="margin:0 0 8px;color:#0b5394">Spielleiter-Login</h3><input id="sd-mail" type="email" placeholder="E-Mail"><input id="sd-pass" type="password" placeholder="Passwort"><div id="sd-err" style="color:red;font-size:13px"></div><div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px"><button id="sd-cls" type="button" style="padding:8px 12px">Abbrechen</button><button id="sd-go" type="button" style="background:#0b5394;color:#fff;border:none;padding:8px 14px;border-radius:6px">Anmelden</button></div></div>`;
  document.body.appendChild(modal);

  document.getElementById('sd-in').addEventListener('click', () => { document.getElementById('sd-modal').style.display = 'flex'; });
  document.getElementById('sd-cls').addEventListener('click', () => { document.getElementById('sd-modal').style.display = 'none'; });

  const sdk = document.createElement('script');
  sdk.src = 'https://' + 'cdn.jsdelivr.net' + '/npm/@supabase/supabase-js@2';
  sdk.onload = start;
  document.head.appendChild(sdk);

  function start() {
    const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
    const params = new URLSearchParams(location.search);
    let tid = params.get('t') || localStorage.getItem('sd_active_tid') || 'Aktuelles-Turnier';
    localStorage.setItem('sd_active_tid', tid);

    let isAdmin = false, syncing = false, deleting = false;
    const origSet = localStorage.setItem.bind(localStorage);
    const origRemove = localStorage.removeItem.bind(localStorage);

    const getNameInput = () => document.querySelector('#sec-setup input[type="text"]');

    function syncNameToSetupInput(name) {
      const inp = getNameInput();
      if (inp && name && name !== 'Aktuelles-Turnier' && inp.value !== name) {
        inp.value = name;
        inp.dispatchEvent(new Event('input', { bubbles: true }));
      }
    }

    const tag = () => {
      document.querySelectorAll('button').forEach(b => {
        const txt = b.textContent || '';
        if (txt.includes('Nächste Runde') || txt.includes('Letzte Runde') || txt.includes('Ergebniszettel')) b.classList.add('admin-only');
      });
    };

    const ui = () => {
      tag();
      document.body.classList.toggle('viewer-mode', !isAdmin);
      document.getElementById('sd-lbl').textContent = isAdmin ? '🛠️ Admin:' : '👀 Turnier:';
      document.getElementById('sd-in').style.display = isAdmin ? 'none' : 'inline-block';
      document.getElementById('sd-out').style.display = isAdmin ? 'inline-block' : 'none';
      document.getElementById('sd-new').style.display = isAdmin ? 'inline-block' : 'none';

      if (!isAdmin) {
        const hasRounds = document.querySelectorAll('#roundsList details.round').length > 0;
        const setupSec = document.getElementById('sec-setup');
        const navBtns = document.querySelectorAll('nav button');
        if (hasRounds) {
          if (setupSec) setupSec.classList.remove('has-roster');
          if (navBtns[0] && navBtns[0].classList.contains('active') && navBtns[1]) navBtns[1].click();
        } else if (setupSec) {
          setupSec.classList.add('has-roster');
        }
      }
    };
    new MutationObserver(() => { if (!isAdmin) tag(); }).observe(document.body, { childList: true, subtree: true });

    // 1. Wenn Admin im Feld "Turniername" tippt -> Dropdown & Supabase-ID angleichen
    let renameTimer = null;
    document.addEventListener('input', e => {
      if (!isAdmin || syncing) return;
      const inp = getNameInput();
      if (e.target === inp) {
        const clean = inp.value.trim();
        if (!clean || clean === tid) return;
        clearTimeout(renameTimer);
        renameTimer = setTimeout(async () => {
          const oldTid = tid;
          tid = clean;
          origSet('sd_active_tid', tid);
          const url = new URL(location.href);
          url.searchParams.set('t', tid);
          history.replaceState(null, '', url.toString());
          await sb.from('turniere').delete().eq('id', oldTid);
          await up();
          await loadTournamentList();
        }, 700);
      }
    });

    // 2. Wenn Admin auf "Neues Turnier (alles löschen)" klickt -> aus Supabase löschen
    document.addEventListener('click', async e => {
      if (!isAdmin) return;
      const btn = e.target.closest('button');
      if (!btn) return;
      const txt = btn.textContent || '';
      if (txt.includes('Neues Turnier')) {
        deleting = true;
        setTimeout(() => { deleting = false; }, 1500);
      } else if (deleting && (txt.trim() === 'OK' || txt.includes('Löschen'))) {
        deleting = false;
        const deletedId = tid;
        await sb.from('turniere').delete().eq('id', deletedId);
        const { data } = await sb.from('turniere').select('id').order('updated_at', { ascending: false }).limit(1);
        const nextId = (data && data[0]) ? data[0].id : 'Aktuelles-Turnier';
        setTimeout(() => switchTournament(nextId), 200);
      }
    }, true);

    async function loadTournamentList() {
      const { data } = await sb.from('turniere').select('id, updated_at').order('updated_at', { ascending: false });
      const sel = document.getElementById('sd-sel');
      const ids = new Set((data || []).map(r => r.id));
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
        syncNameToSetupInput(tid);
        await up();
      }
      location.reload();
    }

    document.getElementById('sd-sel').addEventListener('change', e => switchTournament(e.target.value));

    document.getElementById('sd-new').addEventListener('click', async () => {
      const raw = prompt('Name für das neue Turnier (z.B. Montag-Turnier):');
      if (!raw || !raw.trim()) return;
      await switchTournament(raw.trim());
    });

    document.getElementById('sd-share').addEventListener('click', async () => {
      const shareUrl = location.origin + location.pathname + '?t=' + encodeURIComponent(tid);
      try {
        await navigator.clipboard.writeText(shareUrl);
        alert('Link kopiert:\n' + shareUrl);
      } catch (e) {
        prompt('Link zum Kopieren:', shareUrl);
      }
    });

    localStorage.setItem = (k, v) => {
      origSet(k, v);
      if (isAdmin && !syncing && !deleting && !k.startsWith('sb-') && k !== 'sd_active_tid') up();
    };

    async function up() {
      const snap = {};
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k.startsWith('sb-') && k !== 'sd_active_tid') snap[k] = localStorage.getItem(k);
      }
      await sb.from('turniere').upsert({ id: tid, daten: snap, updated_at: new Date().toISOString() });
    }

    async function down(rel) {
      const { data } = await sb.from('turniere').select('daten').eq('id', tid).single();
      if (data && data.daten && Object.keys(data.daten).length > 0) {
        syncing = true;
        Object.keys(localStorage).forEach(k => { if (!k.startsWith('sb-') && k !== 'sd_active_tid') origRemove(k); });
        Object.entries(data.daten).forEach(([k, v]) => origSet(k, v));
        syncing = false;
        if (rel) location.reload();
        return true;
      }
      return false;
    }

    sb.channel('live').on('postgres_changes', { event: '*', schema: 'public', table: 'turniere', filter: 'id=eq.' + tid }, p => {
      if (!isAdmin && p.new && p.new.daten) {
        syncing = true;
        Object.entries(p.new.daten).forEach(([k, v]) => origSet(k, v));
        syncing = false;
        location.reload();
      }
    }).subscribe();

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
      await loadTournamentList();
      ui();
      if (!isAdmin) {
        await down(false);
        ui();
      } else {
        syncNameToSetupInput(tid);
      }
    })();
  }
})();
