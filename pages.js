// Pages: the site is one file, but each part opens as its own page (#about, #ai, #work, #services, #contact).
// Old links keep working: #clients opens Home at the clients, #cases opens Work at the case studies, #wrapped opens About at Wrapped.
(function () {
  var MAP = { home: 'home', clients: 'home', about: 'about', wrapped: 'about', ai: 'ai', work: 'work', cases: 'work', services: 'services', contact: 'contact' };
  var ORDER = ['home', 'about', 'ai', 'work', 'services', 'contact'];
  var NAMES = { home: 'Home', about: 'About', ai: 'Made with AI', work: 'Work', services: 'Services', contact: 'Contact' };
  var secs = document.querySelectorAll('main>section[data-pg]'), P = window.KMPages = { page: '' };
  function key() { var h = location.hash.replace(/^#/, ''); return h.charAt(0) === '/' ? 'services' : MAP[h] ? h : 'home'; }
  function title() {
    if (document.body.classList.contains('svc-on')) return;
    var T = window.KM_T || function (x) { return x; }, ar = document.documentElement.classList.contains('ar');
    document.title = P.page === 'home' ? (ar ? 'كيرلس مجدي · مصمم عروض تقديمية ووسائط متعددة' : 'Kerollos Magdy · Presentation & Multimedia Designer') : T(NAMES[P.page]) + ' · ' + T('Kerollos Magdy');
  }
  function navTo() {                              // phones: the menu is one scrolling row, so bring the open page's link into view
    var n = document.querySelector('.side>.nav'), a = n && n.querySelector('a.on'); if (!a || n.scrollWidth <= n.clientWidth) return;
    var A = a.getBoundingClientRect(), N = n.getBoundingClientRect(); n.scrollBy({ left: (A.left + A.right - N.left - N.right) / 2, behavior: 'instant' });
  }
  function route() {
    var k = key(), pg = MAP[k], sub = location.hash.charAt(1) === '/' && location.hash !== '#/services', was = P.page; P.page = pg;
    document.body.setAttribute('data-page', pg);
    secs.forEach(function (s) { s.classList.toggle('pg-on', (' ' + s.getAttribute('data-pg') + ' ').indexOf(' ' + pg + ' ') > -1); });
    var nx = ORDER[(ORDER.indexOf(pg) + 1) % ORDER.length], a = document.getElementById('nextpg');
    a.href = '#' + nx; document.getElementById('nextpgT').textContent = NAMES[nx];
    if (was && !sub) {
      var el = document.getElementById(k), top = k === pg ? 0 : el.getBoundingClientRect().top + scrollY - 20;
      window.scrollTo({ top: top, behavior: was === pg ? 'smooth' : 'instant' });
    }
    title(); setTimeout(function () {          // after the other scripts have reacted: refresh the title, the player and anything measured while hidden
      title(); window.dispatchEvent(new CustomEvent('km:page', { detail: pg })); window.dispatchEvent(new Event('resize')); navTo();
    }, 0);
  }
  P.go = function (k) { if (location.hash === '#' + k) { window.scrollTo({ top: 0, behavior: 'instant' }); return; } location.hash = '#' + k; route(); };
  P.step = function (d) { P.go(ORDER[(ORDER.indexOf(P.page) + d + ORDER.length) % ORDER.length]); };
  window.addEventListener('hashchange', route); route();
  window.addEventListener('load', function () { title(); var k = key(); setTimeout(function () { navTo(); if (k !== MAP[k]) document.getElementById(k).scrollIntoView(); else if (location.hash) window.scrollTo({ top: 0, behavior: 'instant' }); }, 60); });
})();
