/* Floating Home button: always visible on every app page, returns to the app select screen. */
(function () {
  if (document.getElementById('lwgHomeFab')) return;
  var a = document.createElement('a');
  a.id = 'lwgHomeFab';
  a.href = '../index.html';
  a.title = 'Home / App Select';
  a.setAttribute('aria-label', 'Home');
  a.textContent = '\uD83C\uDFE0';
  a.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:60;width:52px;height:52px;border-radius:50%;' +
    'background:#fff;border:3px solid #6366f1;box-shadow:0 6px 16px rgba(0,0,0,.25);display:grid;place-items:center;' +
    'font-size:26px;text-decoration:none;opacity:.92;';
  document.body.appendChild(a);
})();
