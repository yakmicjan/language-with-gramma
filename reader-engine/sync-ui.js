/* Shared Family Sync + Profile tools UI (English). Needs reader-core.js first. */
(function () {
  const core = window.ReaderEngine && window.ReaderEngine.core;
  if (!core) return;

  const css = document.createElement('style');
  css.textContent = `
    .lwg-sync-box{border:2px dashed #94a3b8;border-radius:14px;padding:14px 16px;margin:14px 0;background:#f8fafc;color:#1e293b;font-family:'Segoe UI',system-ui,sans-serif;text-align:left;direction:ltr}
    .lwg-sync-box h4{margin:0 0 6px;font-size:17px}
    .lwg-sync-box p{margin:0 0 10px;font-size:13px;color:#475569;line-height:1.45}
    .lwg-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:8px}
    .lwg-row input[type=text]{flex:1;min-width:150px;border:2px solid #cbd5e1;border-radius:10px;padding:9px 12px;font-size:15px}
    .lwg-btn{border:2px solid #6366f1;background:#eef2ff;color:#3730a3;border-radius:10px;padding:9px 14px;font-weight:700;font-size:14px;cursor:pointer;min-height:44px;font-family:inherit}
    .lwg-btn.danger{border-color:#f43f5e;background:#fff1f2;color:#9f1239}
    .lwg-msg{font-size:14px;font-weight:700;padding:8px 10px;border-radius:8px;margin-top:6px}
    .lwg-msg.ok{background:#d1fae5;color:#065f46}.lwg-msg.bad{background:#fee2e2;color:#991b1b}
    .lwg-mini{border:1.5px solid #cbd5e1;background:#fff;border-radius:999px;min-width:44px;min-height:44px;font-size:16px;cursor:pointer;margin-inline-start:4px}
  `;
  document.head.appendChild(css);

  function reloadSoon() { setTimeout(() => location.reload(), 900); }

  // ---------- Cloud sync (Firebase Firestore REST, no sign-in; doc id = SHA-256 of Family Code) ----------
  const FB = { apiKey: 'AIzaSyBBYQ8f7Bl0_aO9mzVj4sHlFW-LiaElAUw', projectId: 'language-project-9be7f' };
  const MIN_CODE = 12;
  async function docUrl(code) {
    const bytes = new TextEncoder().encode('lwg:' + code.trim().toLowerCase());
    const hash = await crypto.subtle.digest('SHA-256', bytes);
    const id = Array.from(new Uint8Array(hash)).map((b) => b.toString(16).padStart(2, '0')).join('');
    return `https://firestore.googleapis.com/v1/projects/${FB.projectId}/databases/(default)/documents/families/${id}`;
  }
  // Returns { ok, error, changed }
  // Uses Firestore optimistic concurrency (currentDocument.updateTime / exists=false)
  // and retries read -> merge -> write up to 2 times on conflict (Spec Section 7.3).
  async function cloudSync() {
    const code = core.getFamilyCode();
    if (code.length < MIN_CODE) return { ok: false, error: `Family Code must be at least ${MIN_CODE} characters (e.g. blue-giraffe-7342-sunrise).` };
    if (!window.crypto || !crypto.subtle) return { ok: false, error: 'Cloud sync needs a secure (https) page.' };
    try {
      const url = await docUrl(code);
      const before = JSON.stringify(core.loadProfiles());
      for (let attempt = 0; attempt < 3; attempt++) {
        let updateTime = null;
        let docExists = false;
        const r = await fetch(`${url}?key=${FB.apiKey}`);
        if (r.ok) {
          docExists = true;
          const doc = await r.json();
          updateTime = doc && doc.updateTime ? doc.updateTime : null;
          const text = doc && doc.fields && doc.fields.data && doc.fields.data.stringValue;
          if (text) {
            const res = core.importAndMergeFamilyBackup(text);
            if (!res.ok) return { ok: false, error: res.error };
          }
        } else if (r.status !== 404) {
          return { ok: false, error: `Cloud error ${r.status}. Check the Firestore rules.` };
        }
        const body = { fields: {
          data: { stringValue: JSON.stringify(core.buildFamilyBackupObject()) },
          updatedAt: { stringValue: new Date().toISOString() }
        } };
        const precond = docExists && updateTime
          ? `&currentDocument.updateTime=${encodeURIComponent(updateTime)}`
          : (!docExists ? '&currentDocument.exists=false' : '');
        const w = await fetch(`${url}?key=${FB.apiKey}&updateMask.fieldPaths=data&updateMask.fieldPaths=updatedAt${precond}`, {
          method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
        });
        if (w.ok) {
          return { ok: true, changed: before !== JSON.stringify(core.loadProfiles()) };
        }
        // Precondition failed (concurrent write on another device): retry read -> merge -> write!
        if ((w.status === 400 || w.status === 409 || w.status === 412) && attempt < 2) {
          continue;
        }
        return { ok: false, error: `Could not save online (${w.status}). Check the Firestore rules.` };
      }
      return { ok: false, error: 'Sync conflict — please try again in a moment.' };
    } catch (e) {
      return { ok: false, error: 'Offline or blocked — progress is still saved on this device.' };
    }
  }

  function mountCloud(container) {
    const box = document.createElement('div');
    box.className = 'lwg-sync-box';
    box.innerHTML = `
      <h4>☁️ Online Sync</h4>
      <p>Set the same long Family Code on every device, then tap Sync. Progress from all devices is merged and saved online automatically — no files needed. (Sync also runs when a page opens.)</p>
      <div class="lwg-row"><input type="text" class="lwg-code" maxlength="60" placeholder="e.g. blue-giraffe-7342-sunrise" /><button type="button" class="lwg-btn lwg-gen">🎲 Make one</button></div>
      <div class="lwg-row"><button type="button" class="lwg-btn lwg-sync">☁️ Sync now</button></div>
      <div class="lwg-msg" hidden></div>`;
    container.appendChild(box);
    const code = box.querySelector('.lwg-code');
    const msg = box.querySelector('.lwg-msg');
    code.value = core.getFamilyCode();
    const say = (t, ok) => { msg.hidden = false; msg.textContent = t; msg.className = 'lwg-msg ' + (ok ? 'ok' : 'bad'); };
    box.querySelector('.lwg-gen').onclick = () => {
      const w = ['blue','green','red','happy','tiny','brave','sunny','quiet','giraffe','panda','lion','owl','river','mountain','star','cloud','apple','lemon','drum','kite','cedar','amber','coral','olive'];
      const pick = () => {
        const buf = new Uint32Array(1);
        if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(buf);
        else buf[0] = Math.floor(Math.random() * 1e9);
        return w[buf[0] % w.length];
      };
      const numBuf = new Uint32Array(1);
      if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(numBuf);
      else numBuf[0] = Math.floor(Math.random() * 1e9);
      const digits = String(100000 + (numBuf[0] % 900000));
      code.value = `${pick()}-${pick()}-${digits}-${pick()}-${pick()}`;
    };
    box.querySelector('.lwg-sync').onclick = async () => {
      core.setFamilyCode(code.value);
      say('Syncing…', true);
      const res = await cloudSync();
      if (!res.ok) { say(res.error, false); return; }
      say('✓ Synced! ' + (res.changed ? 'New data merged — reloading…' : 'Everything is up to date.'), true);
      if (res.changed) reloadSoon();
    };
    return box;
  }

  // Auto-sync: when a page opens, every 2 minutes while open, and when the page is hidden/shown
  (function autoSync() {
    const ready = () => navigator.onLine && core.getFamilyCode().length >= MIN_CODE;
    const isHome = /\/(index\.html)?$/.test(location.pathname) && !/\/(grade3-reading|shoresh-lab|adult-seforim|letter-playground|find-and-seek)\//.test(location.pathname);
    let busy = false;
    async function run(allowReload) {
      if (busy || !ready()) return;
      busy = true;
      const res = await cloudSync();
      busy = false;
      if (res.ok && res.changed) {
        window.dispatchEvent(new CustomEvent('lwg:synced'));
        if (allowReload) location.reload();
      }
    }
    if (!sessionStorage.getItem('lwg_synced_once')) {
      sessionStorage.setItem('lwg_synced_once', '1');
      run(isHome);
    }
    setInterval(() => { if (document.visibilityState === 'visible') run(false); }, 120000);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') run(false);          // upload when leaving / locking the phone
      else run(isHome);                                               // pull latest when coming back (reload only on Home)
    });
  })();

  function mountBackup(container) {
    mountCloud(container);
    const box = document.createElement('div');
    box.className = 'lwg-sync-box';
    box.innerHTML = `
      <h4>💾 Manual Backup (optional)</h4>
      <p>Use the same Family Code on every device. <b>Export</b> a backup on one device, then <b>Import &amp; Merge</b> it on another — progress is <u>added together</u> (nothing is overwritten).</p>
      <div class="lwg-row"><input type="text" class="lwg-code" maxlength="40" placeholder="e.g. cohen-family" /><button type="button" class="lwg-btn lwg-save">Save code</button></div>
      <div class="lwg-row">
        <button type="button" class="lwg-btn lwg-export">⬇ Export Backup</button>
        <label class="lwg-btn" style="display:inline-flex;align-items:center">⬆ Import &amp; Merge<input type="file" class="lwg-file" accept=".json,application/json" hidden></label>
      </div>
      <div class="lwg-msg" hidden></div>`;
    container.appendChild(box);
    const code = box.querySelector('.lwg-code');
    const msg = box.querySelector('.lwg-msg');
    code.value = core.getFamilyCode();
    const say = (t, ok) => { msg.hidden = false; msg.textContent = t; msg.className = 'lwg-msg ' + (ok ? 'ok' : 'bad'); };
    box.querySelector('.lwg-save').onclick = () => { core.setFamilyCode(code.value); say('✓ Family Code saved', true); };
    box.querySelector('.lwg-export').onclick = () => { core.setFamilyCode(code.value); core.downloadFamilyBackup(); say('✓ Backup downloaded', true); };
    box.querySelector('.lwg-file').onchange = (ev) => {
      const f = ev.target.files && ev.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        const res = core.importAndMergeFamilyBackup(String(r.result));
        if (!res.ok) { say(res.error, false); return; }
        say(`✓ Merged! ${res.mergedProfiles} updated, ${res.addedProfiles} added. Reloading…`, true);
        reloadSoon();
      };
      r.readAsText(f);
      ev.target.value = '';
    };
    return box;
  }

  // Adds ✏️ rename and 🗑️ delete for the ACTIVE profile next to a profile bar element
  function mountProfileTools(barEl) {
    const wrap = document.createElement('span');
    wrap.innerHTML = '<button type="button" class="lwg-mini" title="Rename this profile">✏️</button><button type="button" class="lwg-mini" title="Delete this profile">🗑️</button>';
    barEl.appendChild(wrap);
    const [ren, del] = wrap.querySelectorAll('button');
    const current = () => {
      const ps = core.loadProfiles();
      const id = core.getActiveProfileId(ps);
      return { ps, p: ps.find((x) => x.id === id) };
    };
    ren.onclick = () => {
      const { ps, p } = current();
      const nn = p && window.prompt('New name:', p.name);
      if (nn && core.renameProfile(ps, p.id, nn)) location.reload();
    };
    del.onclick = () => {
      const { ps, p } = current();
      if (!p) return;
      if (ps.length <= 1) { window.alert('You need at least one profile.'); return; }
      if (!window.confirm(`Delete "${p.name}" and all their progress?`)) return;
      if (core.deleteProfile(ps, p.id)) location.reload();
    };
  }

  window.LWGSync = { mountBackup, mountCloud, mountProfileTools, cloudSync };
})();
