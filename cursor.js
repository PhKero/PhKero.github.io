// The site's own mouse pointer: a soft white arrow (no colour, no glow) that moves a little in every state.
//   resting: sways slowly · over a link or button: leans with a small bounce · click: presses in and sends out a thin ring
//   over a text field: turns into a blinking text bar, and steps aside while typing
// Only for a real mouse. With reduced motion, inside dialogs and inside the interactive files, the still arrow from services.css is used.
(function () {
  if (!window.matchMedia || !matchMedia('(hover:hover) and (pointer:fine)').matches || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  var R = document.documentElement, c = document.createElement('div'), rest = 0;
  c.className = 'kcur'; c.setAttribute('aria-hidden', 'true');
  c.innerHTML = '<i class="k-ring"></i><span class="k-arrow"><svg viewBox="0 0 26 26"><path d="M5.5 3.2C4.2 2.7 2.7 4.2 3.2 5.5L9.6 22.3C10.2 23.9 12.5 23.8 13 22.2L14.9 16C15.1 15.5 15.5 15.1 16 14.9L22.2 13C23.8 12.5 23.9 10.2 22.3 9.6Z"/></svg></span>' +
    '<span class="k-text"><svg viewBox="0 0 16 28"><path class="o" d="M4 3.5h8M8 3.5v21M4 24.5h8"/><path d="M4 3.5h8M8 3.5v21M4 24.5h8"/></svg></span>';
  document.body.appendChild(c);
  var TEXT = 'textarea,[contenteditable],input:not([type=checkbox]):not([type=radio]):not([type=file]):not([type=range]):not([type=date]):not([type=button]):not([type=submit])',
    LINK = 'a[href],button:not(:disabled),label,summary,select,input,[role=button],[role=tab],[onclick]';
  function hide() { R.classList.remove('kcur-on'); }
  function on(e) {
    var t = e.target && e.target.closest ? e.target : R;
    if (e.pointerType !== 'mouse' || t.closest('iframe,dialog') || e.clientX >= R.clientWidth) { hide(); return; }
    c.style.transform = 'translate3d(' + e.clientX + 'px,' + e.clientY + 'px,0)';
    R.classList.add('kcur-on');
    var tx = !!t.closest(TEXT), ln = !tx && !!t.closest(LINK);
    c.classList.toggle('text', tx); c.classList.toggle('link', ln); c.classList.remove('typing', 'rest');
    clearTimeout(rest); rest = setTimeout(function () { c.classList.add('rest'); }, 600);
  }
  addEventListener('pointermove', on, { passive: true }); addEventListener('pointerover', on, { passive: true });
  addEventListener('pointerdown', function (e) {
    if (e.pointerType !== 'mouse') return;
    c.classList.add('down'); c.classList.remove('hit'); void c.offsetWidth; c.classList.add('hit');   // restart the ring
  }, true);
  ['pointerup', 'pointercancel', 'dragend'].forEach(function (n) { addEventListener(n, function () { c.classList.remove('down'); }, true); });
  addEventListener('keydown', function (e) { if (c.classList.contains('text') && e.key.length === 1) c.classList.add('typing'); });
  R.addEventListener('mouseleave', hide); addEventListener('blur', hide);
})();
