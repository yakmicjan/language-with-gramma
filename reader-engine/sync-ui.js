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

  function mountBackup(container) {
    const box = document.createElement('div');
    box.className = 'lwg-sync-box';
    box.innerHTML = `
      <h4>👪 Family Code &amp; Backup</h4>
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

  window.LWGSync = { mountBackup, mountProfileTools };
})();
