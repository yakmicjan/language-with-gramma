/* Connects Letter Playground to shared Reader Profiles + Cloud Sync */
(function () {
  const core = window.ReaderEngine && window.ReaderEngine.core;
  const sync = window.LWGSync;
  if (!core || !sync) return;

  const css = document.createElement('style');
  css.textContent = `
    .lp-prof-bar{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;align-items:center;margin:4px auto 8px;padding:0 12px}
    .lp-pchip{border:2px solid #cbd5e1;background:rgba(255,255,255,.92);border-radius:999px;padding:6px 14px 6px 6px;font-size:15px;font-weight:700;display:inline-flex;gap:6px;align-items:center;cursor:pointer;min-height:44px}
    .lp-pchip.active{border-color:#6366f1;background:#eef2ff;color:#3730a3}
    .lp-pdot{width:24px;height:24px;border-radius:50%;color:#fff;display:grid;place-items:center;font-size:12px}
    .lp-padd{border:2px dashed #94a3b8;background:rgba(255,255,255,.78);border-radius:999px;padding:6px 14px;font-size:15px;font-weight:700;cursor:pointer;min-height:44px}
  `;
  document.head.appendChild(css);

  function renderProfileBar() {
    const bar = document.getElementById('lpProfileBar');
    if (!bar) return;
    const profiles = core.loadProfiles();
    const active = core.getActiveProfileId(profiles);
    bar.innerHTML = '';
    const lbl = document.createElement('span');
    lbl.textContent = 'Player:';
    lbl.style.cssText = 'font-weight:800;font-size:15px;color:#334155;';
    bar.appendChild(lbl);

    profiles.forEach((p) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'lp-pchip' + (p.id === active ? ' active' : '');
      const d = document.createElement('span');
      d.className = 'lp-pdot';
      d.style.background = p.color;
      d.textContent = (p.name || '?').charAt(0).toUpperCase();
      const n = document.createElement('span');
      n.textContent = p.name;
      b.appendChild(d);
      b.appendChild(n);
      b.onclick = () => {
        if (p.id === active) return;
        core.setActiveProfileId(p.id);
        location.reload();
      };
      bar.appendChild(b);
    });

    const add = document.createElement('button');
    add.type = 'button';
    add.className = 'lp-padd';
    add.textContent = '＋ Add Player';
    add.onclick = () => {
      const name = window.prompt('Player name (no password):');
      if (!name || !name.trim()) return;
      const ps = core.loadProfiles();
      const np = core.makeProfile(name.trim(), ps.length);
      ps.push(np);
      core.saveProfiles(ps);
      core.setActiveProfileId(np.id);
      location.reload();
    };
    bar.appendChild(add);
    sync.mountProfileTools(bar);
  }

  renderProfileBar();

  // Mount Online Sync & Backup inside Letter Playground's Parent Settings (#tab-options)
  const resetRow = document.querySelector('#tab-options .danger-row');
  if (resetRow && resetRow.parentNode) {
    const holder = document.createElement('div');
    resetRow.parentNode.insertBefore(holder, resetRow);
    sync.mountBackup(holder);
  }

  // Refresh progress & settings live without reloading the page (reloading kicked players back to game select!)
  window.addEventListener('lwg:synced', () => {
    if (window.LWG && typeof window.LWG.refreshFromSync === 'function') {
      window.LWG.refreshFromSync();
    }
    renderProfileBar();
  });
})();
