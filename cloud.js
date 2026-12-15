(function() {
  const SUPABASE_URL = 'https://' + 'bnzrhylsnogglhdmsufa' + '.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_ch8e0PkEMsCnrcgWU4TFTQ__kOWjSZx';

  const css = document.createElement('style');
  css.textContent = `
    body.viewer-mode .admin-only,
    body.viewer-mode #sec-setup,
    body.viewer-mode nav button:first-child,
    body.viewer-mode details.help,
    body.viewer-mode button[data-act="slips"],
    body.viewer-mode .sets input,
    body.viewer-mode .mfoot button,
    body.viewer-mode button[data-act="edit"],
    body.viewer-mode button[data-act="save"] { display: none !important; }
    #sd-bar { max-width: 1100px; margin: 24px auto 32px; padding: 12px 16px; background: #fff; border: 1px solid #d1d5db; border-radius: 10px; color: #374151; display: flex; justify-content: space-between; align-items: center; font-size: 14px; }
    #sd-bar button { background: #0b5394; color: #fff; border: none; padding: 7px 14px; border-radius: 6px; font-weight: 600; cursor: pointer; }
    #sd-bar button#sd-out { background: #fff; color: #b3261e; border: 1px solid #b3261e; }
    #sd-modal { display: none; position: fixed; inset: 0; background: rgba(0,0,0,.6); z-index: 100000; align-items: center; justify-content: center; padding: 16px; }
    #sd-box { background: #fff; padding: 20px; border-radius: 10px; width: 100%; max-width: 350px; }
    #sd-box input { display: block !important; width: 100%; padding: 10px; margin: 10px 0; border: 1px solid #ccc; border-radius: 6px; font-size: 16px; }
  `;
  document.head.appendChild(css);

  const bar = document.createElement('div');
  bar.id = 'sd-bar';
  bar.innerHTML = `<span id="sd-lbl">👀 Zuschauer (lädt...)</span><div><button id="sd-in" type="button">🔐 Spielleiter-Login</button><button id="sd-out" type="button" style="display:none">Abmelden</button></div>`;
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
  sdk.onerror = () => { document.getElementById('sd-lbl').textContent = '⚠ Offline / SDK-Fehler'; };
  document.head.appendChild(sdk);

  function start() {
    const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
    const tid = new URLSearchParams(location.search).get('t') || 'aktuelles-turnier';
    let isAdmin = false, syncing = false;

    const tag = () => {
      document.querySelectorAll('button').forEach(b => {
        const txt = b.textContent || '';
        if (txt.includes('Nächste Runde') || txt.includes('Letzte Runde') || txt.includes('Ergebniszettel')) b.classList.add('admin-only');
      });
    };

    const ui = () => {
      tag();
      document.body.classList.toggle('viewer-mode', !isAdmin);
      document.getElementById('sd-lbl').textContent = isAdmin ? '🛠️ Spielleiter-Modus (Online)' : '👀 Zuschauer-Ansicht (Live)';
      document.getElementById('sd-in').style.display = isAdmin ? 'none' : 'inline-block';
      document.getElementById('sd-out').style.display = isAdmin ? 'inline-block' : 'none';
      if (!isAdmin) {
        const navBtns = document.querySelectorAll('nav button');
        if (navBtns[0] && navBtns[0].classList.contains('active') && navBtns[1]) navBtns[1].click();
      }
    };

    new MutationObserver(() => { if (!isAdmin) tag(); }).observe(document.body, { childList: true, subtree: true });

    const origSet = localStorage.setItem.bind(localStorage);
    localStorage.setItem = (k, v) => { origSet(k, v); if (isAdmin && !syncing && !k.startsWith('sb-')) up(); };

    async function up() {
      const snap = {};
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k.startsWith('sb-')) snap[k] = localStorage.getItem(k);
      }
      await sb.from('turniere').upsert({ id: tid, daten: snap, updated_at: new Date().toISOString() });
    }

    async function down(rel) {
      const { data } = await sb.from('turniere').select('daten').eq('id', tid).single();
      if (data && data.daten) {
        syncing = true;
        Object.entries(data.daten).forEach(([k, v]) => origSet(k, v));
        syncing = false;
        if (rel) location.reload();
      }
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
      if (error) { err.textContent = error.message; }
      else { err.textContent = ''; document.getElementById('sd-modal').style.display = 'none'; isAdmin = true; ui(); await up(); }
    });

    document.getElementById('sd-out').addEventListener('click', async () => {
      await sb.auth.signOut(); isAdmin = false; ui();
    });

    (async () => {
      const { data: { session } } = await sb.auth.getSession();
      isAdmin = !!session;
      ui();
      if (!isAdmin) {
        const has = Object.keys(localStorage).some(k => !k.startsWith('sb-'));
        await down(!has);
      }
    })();
  }
})();
