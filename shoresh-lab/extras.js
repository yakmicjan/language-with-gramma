(function () {
  if (!window.LWGSync) return;
  const actions = document.querySelector('.topbar-actions');
  if (!actions) return;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'pill-btn';
  btn.textContent = '⚙️ Parents';
  actions.appendChild(btn);

  const bg = document.createElement('div');
  bg.style.cssText = 'position:fixed;inset:0;z-index:200;background:rgba(15,23,42,.55);display:none;place-items:center;padding:16px;overflow:auto';
  const card = document.createElement('div');
  card.style.cssText = 'background:#fff;border-radius:18px;max-width:520px;width:100%;padding:18px 20px;font-family:Segoe UI,system-ui,sans-serif;direction:ltr;text-align:left';
  card.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center"><h2 style="margin:0">Parent Settings</h2><button type="button" class="lwg-btn" id="slabClose">✕</button></div><div id="slabBody"></div>';
  bg.appendChild(card);
  document.body.appendChild(bg);
  const body = card.querySelector('#slabBody');
  window.LWGSync.mountBackup(body);

  const reset = document.createElement('button');
  reset.type = 'button';
  reset.className = 'lwg-btn danger';
  reset.textContent = '↺ Reset Shoresh Lab score';
  reset.onclick = () => {
    if (!confirm('Reset the score and streak to 0?')) return;
    try { localStorage.setItem('slab_score_v1', JSON.stringify({ score: 0, streak: 0 })); } catch (e) {}
    location.reload();
  };
  body.appendChild(reset);

  btn.onclick = () => {
    const a = 2 + Math.floor(Math.random() * 7), b = 3 + Math.floor(Math.random() * 6);
    const ans = window.prompt(`Parents only: what is ${a} + ${b}?`);
    if (Number(ans) === a + b) bg.style.display = 'grid';
  };
  card.querySelector('#slabClose').onclick = () => { bg.style.display = 'none'; };
})();
