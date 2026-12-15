(function() {
  const SUPABASE_URL = 'https://' + 'bnzrhylsnogglhdmsufa' + '.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_ch8e0PkEMsCnrcgWU4TFTQ__kOWjSZx';

  const style = document.createElement('style');
  style.textContent = `
    body.viewer-mode .admin-only,
    body.viewer-mode #sec-setup input,
    body.viewer-mode #sec-setup select,
    body.viewer-mode #sec-setup button,
    body.viewer-mode .sets input,
    body.viewer-mode .mfoot button,
    body.viewer-mode button[data-act="edit"],
    body.viewer-mode button[data-act="save"] {
      display: none !important;
    }
    #spinday-auth-bar {
      background: #083d6e;
      color: #fff;
      padding: 8px 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.9rem;
    }
    #spinday-auth-bar button {
      background: #fff;
      color: #0b5394;
      border: none;
      padding: 5px 12px;
      border-radius: 5px;
      font-weight: 600;
      cursor: pointer;
    }
    #spinday-login-modal {
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(17,24,39,.55);
      z-index: 9999;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }
    #spinday-login-box {
      background: #fff;
      padding: 22px;
      border-radius: 10px;
      width: 100%;
      max-width: 360px;
      box-shadow: 0 10px 25px rgba(0,0,0,.25);
    }
    #spinday-login-box input {
      display: block !important;
      width: 100%;
      padding: 10px;
      margin: 10px 0;
      border: 1px solid #d1d5db;
      border-radius: 6px;
      font-size: 1rem;
    }
  `;
  document.head.appendChild(style);

  const bar = document.createElement('div');
  bar.id = 'spinday-auth-bar';
  bar.innerHTML = `
    <span id="spinday-role-label">👀 Zuschauer-Modus (Live)</span>
    <div>
      <button id="spinday-login-btn" type="button">🔐 Spielleiter-Login</button>
      <button id="spinday-logout-btn" type="button" style="display:none;">Abmelden</button>
    </div>
  `;
  document.body.insertBefore(bar, document.body.firstChild);

  const modal = document.createElement('div');
  modal.id = 'spinday-login-modal';
  modal.innerHTML = `
    <div id="spinday-login-box">
      <h3 style="margin-top:0; color:#0b5394;">Spielleiter-Login</h3>
      <input type="email" id="admin-email" placeholder="Admin E-Mail">
      <input type="password" id="admin-password" placeholder="Passwort">
      <p id="login-error" style="color:#b3261e; font-size:0.85rem; display:none;"></p>
      <div style="display:flex; gap:8px; justify-content:flex-end; margin-top:14px;">
        <button id="spinday-cancel-btn" type="button" style="background:#f3f4f6; border:1px solid #d1d5db; padding:8px 14px; border-radius:6px; cursor:pointer;">Abbrechen</button>
        <button id="spinday-submit-btn" type="button" style="background:#0b5394; color:#fff; border:none; padding:8px 14px; border-radius:6px; font-weight:600; cursor:pointer;">Anmelden</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  // Modal-Buttons sofort aktivieren
  document.getElementById('spinday-login-btn').onclick = () => {
    document.getElementById('spinday-login-modal').style.display = 'flex';
  };
  document.getElementById('spinday-cancel-btn').onclick = () => {
    document.getElementById('spinday-login-modal').style.display = 'none';
  };

  // Supabase SDK laden
  const sdk = document.createElement('script');
  sdk.src = 'https://' + 'cdn.jsdelivr.net' + '/npm/@supabase/supabase-js@2';
  sdk.onload = initSupabase;
  sdk.onerror = () => {
    alert('Fehler beim Laden der Datenbank-Verbindung. Bitte Internet prüfen.');
  };
  document.head.appendChild(sdk);

  function initSupabase() {
    const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
    const urlParams = new URLSearchParams(window.location.search);
    const TURNIER_ID = urlParams.get('t') || 'aktuelles-turnier';

    let isAdmin = false;
    let isSyncing = false;

    function tagAdminElements() {
      document.querySelectorAll('.card').forEach(card => {
        const h2 = card.querySelector('h2');
        if (h2 && (h2.textContent.includes('Turnier anlegen') || h2.textContent.includes('Sichern & Laden'))) {
          card.classList.add('admin-only');
        }
      });
      document.querySelectorAll('button').forEach(btn => {
        const t = btn.textContent || '';
        if (t.includes('Nächste Runde auslosen') || t.includes('Letzte Runde zurücknehmen')) {
          btn.classList.add('admin-only');
        }
      });
    }

    function updateUI() {
      tagAdminElements();
      if (isAdmin) {
        document.body.classList.remove('viewer-mode');
        document.getElementById('spinday-role-label').textContent = '🛠️ Spielleiter-Modus (Admin)';
        document.getElementById('spinday-login-btn').style.display = 'none';
        document.getElementById('spinday-logout-btn').style.display = 'inline-block';
      } else {
        document.body.classList.add('viewer-mode');
        document.getElementById('spinday-role-label').textContent = '👀 Zuschauer-Modus (Live)';
        document.getElementById('spinday-login-btn').style.display = 'inline-block';
        document.getElementById('spinday-logout-btn').style.display = 'none';
      }
    }

    new MutationObserver(() => { if (!isAdmin) tagAdminElements(); })
      .observe(document.body, { childList: true, subtree: true });

    const origSetItem = localStorage.setItem.bind(localStorage);
    localStorage.setItem = function(key, value) {
      origSetItem(key, value);
      if (isAdmin && !isSyncing && !key.startsWith('sb-')) {
        syncUp();
      }
    };

    async function syncUp() {
      const snapshot = {};
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k.startsWith('sb-')) snapshot[k] = localStorage.getItem(k);
      }
      await sb.from('turniere').upsert({
        id: TURNIER_ID,
        daten: snapshot,
        updated_at: new Date().toISOString()
      });
    }

    async function syncDown(reload = false) {
      const { data } = await sb.from('turniere').select('daten').eq('id', TURNIER_ID).single();
      if (data && data.daten) {
        isSyncing = true;
        Object.entries(data.daten).forEach(([k, v]) => origSetItem(k, v));
        isSyncing = false;
        if (reload) location.reload();
      }
    }

    sb.channel('spinday-live')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'turniere',
        filter: `id=eq.${TURNIER_ID}`
      }, payload => {
        if (!isAdmin && payload.new && payload.new.daten) {
          isSyncing = true;
          Object.entries(payload.new.daten).forEach(([k, v]) => origSetItem(k, v));
          isSyncing = false;
          location.reload();
        }
      })
      .subscribe();

    document.getElementById('spinday-submit-btn').onclick = async function() {
      const email = document.getElementById('admin-email').value.trim();
      const password = document.getElementById('admin-password').value;
      const errEl = document.getElementById('login-error');
      errEl.style.display = 'none';

      const { error } = await sb.auth.signInWithPassword({ email, password });
      if (error) {
        errEl.textContent = 'Login fehlgeschlagen: ' + error.message;
        errEl.style.display = 'block';
      } else {
        document.getElementById('spinday-login-modal').style.display = 'none';
        isAdmin = true;
        updateUI();
        await syncUp();
      }
    };

    document.getElementById('spinday-logout-btn').onclick = async function() {
      await sb.auth.signOut();
      isAdmin = false;
      updateUI();
    };

    (async () => {
      const { data: { session } } = await sb.auth.getSession();
      isAdmin = !!session;
      updateUI();
      if (!isAdmin) {
        const hasLocal = Array.from({ length: localStorage.length }, (_, i) => localStorage.key(i)).some(k => !k.startsWith('sb-'));
        await syncDown(!hasLocal);
      }
    })();
  }
})();
