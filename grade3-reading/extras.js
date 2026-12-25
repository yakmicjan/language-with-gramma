(function () {
  if (!window.LWGSync) return;
  const bar = document.querySelector('.profile-bar');
  if (bar) window.LWGSync.mountProfileTools(bar);
  const voice = document.querySelector('#parentModal .voice-box');
  if (voice && voice.parentNode) {
    const holder = document.createElement('div');
    voice.parentNode.insertBefore(holder, voice);
    window.LWGSync.mountBackup(holder);
  }
})();
