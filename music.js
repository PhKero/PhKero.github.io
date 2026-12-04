// Music touches.
// 1. A sound-wave visualizer beside every section title: thin mirrored bars from the title to the right edge of the
//    box. It breathes softly when the page is still and swells like music while the page scrolls.
// 2. A mini equalizer and a glowing ring in the bottom player bar.
// 3. Small notes, dots and rings floating up in the background (faster while scrolling). Everything stays still with reduced motion.
(function () {
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var waves = [], eqs = [];

  // ---------- the waves beside the titles ----------
  document.querySelectorAll('section .sh h2').forEach(function (h) {
    var c = document.createElement('canvas'); c.className = 'wave'; c.setAttribute('aria-hidden', 'true');
    var small = h.querySelector('small');
    if (small) h.insertBefore(c, small); else h.appendChild(c);
    waves.push({ c: c, seed: Math.random() * 100, on: false, w: 0, h: 0 });
  });

  // ---------- the mini equalizer in the player bar ----------
  var np = document.querySelector('.np'), sm = np && np.querySelector('small');
  if (sm) { var e = document.createElement('span'); e.className = 'eqz np-eq'; e.setAttribute('aria-hidden', 'true'); for (var i = 0; i < 4; i++) e.appendChild(document.createElement('i')); sm.prepend(e); eqs.push(e); }
  var art = np && np.querySelector('.art');

  // ---------- floating elements in the background: small notes, dots and rings drifting up ----------
  var fc = document.createElement('canvas'); fc.className = 'floaters'; fc.setAttribute('aria-hidden', 'true'); document.body.prepend(fc);
  var fx = fc.getContext('2d'), FW = 0, FH = 0, FD = 1, parts = [];
  var GLYPHS = ['♪', '♫', '♬'];
  function fsize() { FD = Math.min(devicePixelRatio || 1, 2); FW = innerWidth; FH = innerHeight; fc.width = FW * FD; fc.height = FH * FD; }
  function spawn(p, anywhere) {
    var kind = Math.random(); p.k = kind < 0.35 ? 'note' : kind < 0.7 ? 'dot' : 'ring';
    p.x = Math.random() * FW; p.y = anywhere ? Math.random() * FH : FH + 30;
    p.s = p.k === 'note' ? 14 + Math.random() * 16 : p.k === 'dot' ? 1.5 + Math.random() * 2.5 : 5 + Math.random() * 9;
    p.v = 8 + Math.random() * 16; p.a = 0.10 + Math.random() * 0.22; p.ph = Math.random() * 6.28; p.sw = 10 + Math.random() * 24;
    p.g = GLYPHS[(Math.random() * 3) | 0]; p.r = (Math.random() - 0.5) * 0.6; return p;
  }
  fsize(); var NP = Math.round(Math.min(46, FW * FH / 26000)); for (var q = 0; q < NP; q++) parts.push(spawn({}, true));
  addEventListener('resize', fsize);
  function floaters(t, dt, energy) {
    fx.setTransform(FD, 0, 0, FD, 0, 0); fx.clearRect(0, 0, FW, FH);
    parts.forEach(function (p) {
      p.y -= p.v * dt * (1 + energy * 5); if (p.y < -40) spawn(p, false);
      var x = p.x + Math.sin(t * 0.5 + p.ph) * p.sw, al = p.a * Math.min(1, (FH - p.y) / 120 + 0.2);
      fx.globalAlpha = al; fx.fillStyle = fx.strokeStyle = '#1ED760';
      if (p.k === 'dot') { fx.beginPath(); fx.arc(x, p.y, p.s, 0, 6.283); fx.fill(); }
      else if (p.k === 'ring') { fx.lineWidth = 1.5; fx.beginPath(); fx.arc(x, p.y, p.s, 0, 6.283); fx.stroke(); }
      else { fx.save(); fx.translate(x, p.y); fx.rotate(p.r + Math.sin(t + p.ph) * 0.15); fx.font = p.s + 'px Montserrat, sans-serif'; fx.fillText(p.g, 0, 0); fx.restore(); }
    });
    fx.globalAlpha = 1;
  }

  // ---------- About like Spotify lyrics: each sentence lights up as it reaches the middle of the screen ----------
  var lyr = [];
  document.querySelectorAll('#about .intro p').forEach(function (p) {
    if (p.classList.contains('big')) { p.classList.add('ly'); lyr.push(p); return; }
    var parts = p.textContent.match(/[^.!?]+[.!?]+\s*/g); if (!parts) return;
    p.textContent = '';
    parts.forEach(function (t) { var s = document.createElement('span'); s.className = 'ly'; s.textContent = t; p.appendChild(s); lyr.push(s); });
  });
  function lyrics() { var lim = innerHeight * 0.62; lyr.forEach(function (s) { var r = s.getBoundingClientRect(); s.classList.toggle('on', r.top + r.height / 2 < lim); }); }
  if (still) lyr.forEach(function (s) { s.classList.add('on'); });
  else { var lq = 0; addEventListener('scroll', function () { if (!lq) lq = requestAnimationFrame(function () { lq = 0; lyrics(); }); }, { passive: true }); lyrics(); }

  // ---------- green underlines: key phrases about me get underlined at random, only where the visitor is looking ----------
  (function () {
    var AR = document.documentElement.classList.contains('ar');
    var P = AR ? ['عروض تقديمية واضحة', 'ست سنوات في الاتصالات الطبية', 'الذكاء الاصطناعي التوليدي جزء من عملي اليومي', 'صيدلي مرخّص',
      'أقرأ العلم، لا الشرائح فقط', 'أنفّذ ملاحظات المراجعة الطبية بسرعة', 'أفهم آليات العمل ونتائج الدراسات والبيانات قبل أن أصمّمها',
      'ليبقى حجم العمل الكبير بجودة عالية', 'مديرًا إبداعيًا لخط إنتاج بالذكاء الاصطناعي', 'أراجع كل قطعة وأتأكد من خلوّها من الأخطاء', 'أراجع المحتوى العلمي بنفسي',
      'جاهزًا للمراجعة الطبية ومراجعة الهوية']
      : ['clear presentations', 'Six years in medical communications', 'generative AI built into my daily workflow', 'licensed pharmacist',
      'I read the science, not just the slides', 'turn around medical-review comments quickly', 'I understand mechanisms, endpoints and data before I design them',
      'high volume stays high quality', 'creative director of an AI production line', 'I review every piece and make sure there are no mistakes', 'I check the science myself',
      'ready for medical and brand review'];
    var boxes = document.querySelectorAll('.hero .lead, #about .intro, #about .why, .ai-intro');
    var hls = [];
    boxes.forEach(function (box) {
      P.forEach(function (ph) {
        var w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT), n;
        while ((n = w.nextNode())) {
          var i = n.nodeValue.indexOf(ph); if (i < 0 || n.parentElement.closest('.hl')) continue;
          var mid = n.splitText(i); mid.splitText(ph.length);
          var s = document.createElement('span'); s.className = 'hl'; mid.parentNode.insertBefore(s, mid); s.appendChild(mid); hls.push(s); break;
        }
      });
    });
    if (!hls.length || still) return;
    function visible(s) { var r = s.getBoundingClientRect(); return r.width && r.top > innerHeight * 0.08 && r.bottom < innerHeight * 0.88; }
    setInterval(function () {
      if (document.hidden) return;
      var on = hls.filter(function (s) { return s.classList.contains('on'); });
      if (on.length >= 2) return;
      var pool = hls.filter(function (s) { return !s.classList.contains('on') && !s.dataset.cool && visible(s); });
      if (!pool.length) return;
      var s = pool[Math.floor(Math.random() * pool.length)];
      s.classList.add('on'); s.dataset.cool = 1;
      setTimeout(function () { s.classList.remove('on'); }, 3200 + Math.random() * 1200);
      setTimeout(function () { delete s.dataset.cool; }, 9000);
    }, 1300);
  })();

  // ---------- Wrapped: the big number counts up when the card comes into view ----------
  var wo = new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return; var b = e.target, n = +b.dataset.wn, suf = b.dataset.ws || '', t0 = 0; wo.unobserve(b);
    if (still) { b.textContent = n + suf; return; }
    (function st(t) { t0 = t0 || t; var k = Math.min((t - t0) / 1400, 1); b.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))) + (k < 1 ? '' : suf); if (k < 1) requestAnimationFrame(st); })(performance.now()); }); }, { threshold: 0.5 });
  document.querySelectorAll('[data-wn]').forEach(function (b) { wo.observe(b); });

  // ---------- hero tiles: each tile cycles through my work (videos, SCORM, slides, e-detailers) ----------
  (function () {
    var box = document.getElementById('tiles'); if (!box) return;
    var V = function (n, l) { return { v: 'vid/tiles/t' + n + '.mp4', l: l }; }, I = function (src, l) { return { i: 'img/' + src, l: l }; };
    var SETS = [
      [V(1, 'Video'), I('ai/evatoc_cover.webp', 'E-detailer'), V(5, 'Video')],
      [I('ai/triplex_1.webp', 'SCORM'), V(2, 'Reel'), I('p/20_0.webp', 'SCORM')],
      [I('ai/monzeva_kit_1.webp', 'Slides'), V(3, 'Video'), I('p/12_0.webp', 'Slides'), V(7, 'Video')],
      [V(4, 'Promo'), I('p/n_hyfresh.webp', 'E-detailer'), V(10, 'Reel'), I('ai/ozempic_1.webp', 'E-detailer')]
    ];
    var tiles = box.children;
    SETS.forEach(function (set, k) {
      var t = tiles[k]; if (!t) return;
      set.forEach(function (it, j) {
        var d = document.createElement('span'); d.className = 'htl' + (j === 0 ? ' on' : '');
        if (it.v) { var v = document.createElement('video'); v.muted = true; v.loop = true; v.playsInline = true; v.preload = j === 0 ? 'auto' : 'none'; v.dataset.src = it.v; if (j === 0) { v.src = it.v; v.autoplay = true; } d.appendChild(v); }
        else { var im = document.createElement('img'); im.src = it.i; im.alt = ''; im.loading = 'lazy'; d.appendChild(im); }
        var b = document.createElement('b'); b.textContent = it.l; d.appendChild(b); t.appendChild(d);
      });
    });
    if (still) return;
    var n = 0;
    setInterval(function () {
      var t = tiles[n % tiles.length]; n++;
      var all = t.querySelectorAll('.htl'); if (all.length < 2) return;
      var cur = [].findIndex.call(all, function (x) { return x.classList.contains('on'); }), nx = all[(cur + 1) % all.length];
      var nv = nx.querySelector('video'); if (nv) { if (!nv.src) nv.src = nv.dataset.src; nv.currentTime = 0; nv.play().catch(function () {}); }
      all[cur].classList.remove('on'); nx.classList.add('on');
      var ov = all[cur].querySelector('video'); if (ov) setTimeout(function () { ov.pause(); }, 900);
    }, 1400);
  })();

  function size(w) {
    var r = w.c.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
    if (Math.round(r.width * d) !== w.c.width || Math.round(r.height * d) !== w.c.height) { w.c.width = Math.round(r.width * d); w.c.height = Math.round(r.height * d); }
    w.w = r.width; w.h = r.height; w.d = d;
  }
  function draw(w, t, energy) {
    var g = w.c.getContext('2d'), W = w.w, H = w.h, d = w.d; if (!W) return;
    g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H);
    var bw = 3, gap = 3, n = Math.floor(W / (bw + gap)), mid = H / 2;
    var grad = g.createLinearGradient(0, 0, W, 0);
    grad.addColorStop(0, 'rgba(0,200,83,1)'); grad.addColorStop(.55, 'rgba(30,215,96,.85)'); grad.addColorStop(1, 'rgba(30,215,96,.12)');
    g.fillStyle = grad;
    var amp = 0.42 + energy * 0.58;
    for (var i = 0; i < n; i++) {
      var x = i * (bw + gap), k = i + w.seed;
      var v = Math.abs(Math.sin(k * 0.083 + t * 1.6) * 0.5 + Math.sin(k * 0.21 - t * 2.6) * 0.32 + Math.sin(k * 0.53 + t * 4.9) * 0.18);
      var taper = Math.min(1, i / 8, (n - i) / 14);                 // soft ends
      var hh = Math.max(2, v * taper * amp * (H - 4));
      var y = mid - hh / 2, r = bw / 2;
      g.beginPath(); g.moveTo(x, y + r); g.arcTo(x, y, x + bw, y, r); g.arcTo(x + bw, y, x + bw, y + hh, r); g.arcTo(x + bw, y + hh, x, y + hh, r); g.arcTo(x, y + hh, x, y, r); g.fill();
    }
  }

  var io = new IntersectionObserver(function (es) { es.forEach(function (en) { waves.forEach(function (w) { if (w.c === en.target) w.on = en.isIntersecting; }); }); });
  waves.forEach(function (w) { io.observe(w.c); size(w); });
  addEventListener('resize', function () { waves.forEach(size); });

  if (still) { waves.forEach(function (w) { size(w); draw(w, 1.3, 0.35); }); floaters(0, 0, 0); return; }

  var lastY = scrollY, energy = 0, t0 = performance.now(), lastT = t0;
  function frame(now) {
    var y = scrollY, v = Math.abs(y - lastY); lastY = y;
    energy += (Math.min(1, v / 36) - energy) * (v > 0 ? 0.3 : 0.05);   // swells with the scroll, settles slowly
    var t = (now - t0) / 1000, dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
    floaters(t, dt, energy);
    waves.forEach(function (w) { if (w.on) { if (!w.w) size(w); draw(w, t, energy); } });
    eqs.forEach(function (s) { Array.prototype.forEach.call(s.children, function (b, i) {
      var val = 0.25 + 0.12 * Math.sin(t * 2 + i) + energy * (0.4 + 0.6 * Math.abs(Math.sin(t * (7 + i * 1.9) + i)));
      b.style.transform = 'scaleY(' + Math.min(1, val).toFixed(3) + ')'; }); });
    if (art) art.style.boxShadow = '0 0 0 ' + (2 + energy * 3).toFixed(1) + 'px rgba(0,200,83,' + (0.25 + energy * 0.6).toFixed(2) + '), 0 0 ' + (energy * 22).toFixed(0) + 'px rgba(0,200,83,' + (energy * 0.7).toFixed(2) + ')';
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
