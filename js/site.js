// maxwellhandler.com, every page: the phone menu.

// Phone menu (640px and under). A native <button>, so Enter and Space work.
(function () {
  var btn = document.getElementById('menu-btn');
  var panel = document.getElementById('menu-panel');
  if (!btn || !panel) return;

  function setOpen(open) {
    panel.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.textContent = open ? 'Close' : 'Menu';
  }

  btn.addEventListener('click', function () {
    setOpen(!panel.classList.contains('is-open'));
  });
  panel.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && panel.classList.contains('is-open')) {
      setOpen(false);
      btn.focus();
    }
  });
})();
