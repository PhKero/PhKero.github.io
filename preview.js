// Card previews: point at a card and its pages turn by themselves; tall pieces scroll, wide single pieces pan.
// Films use the <video> already in the card. Everything is muted and loads only when pointed at.
(function () {
  if (!matchMedia('(hover:hover)').matches || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  var V = '?v=2';
  // pages in img/pv per piece; names match the piece's file in docs/
  var N = {abroten:5,abroten_dropcard:2,adboard:5,aerotropa:5,celevia:5,copudix:5,dara:4,dentx:4,dentx_inv:1,derma_popup:1,derma_rollups:4,evatoc:5,fastum:4,hikma_consensus:5,hikma_std:1,hs:5,hyfresh:5,invite:2,kenzal:3,macro_rollup:1,marvel_brochure:5,marvel_flyers:5,medx_calendar:5,medx_report:4,monzeva:5,monzeva_banner:1,monzeva_kit:5,nadx:4,nxplus:5,ozempic:5,plerus_kit:5,royal_flyer:4,sugmadon:1,sugmadon_flyer:2,sun:5,tofanta:4,tofanta_flyer:2,xadago_booklet:5,xadago_brochure:5,xadago_rollup:1,htn:5,triplex:3,pantogar:3,bergo:1,sehetak:1};
  var BY = {n_pantogar:'pantogar',n_htn:'htn',n_triplex:'triplex',n_hikma_std:'hikma_std',n_em_fastum:'fastum',n_em_bergo:'bergo',35:'sehetak'};
  var OWN = {n_pantogar:1,fastum:1,derma_rollups:1,evatoc:1,marvel_flyers:1}; // the cover is not page 1, so page 1 is shown too
  function set(k) { var a = []; for (var i = 0; i < N[k]; i++) a.push('img/pv/' + k + '_' + i + '.webp' + V); return a; }
  function pages(c) {
    var k, a;
    if (c.dataset.ai) { a = AIW[+c.dataset.ai]; k = a[0] === 'plerus' ? 'plerus_kit' : a[0]; }
    else {
      var w = W[+c.dataset.i], v = w[6] || {}, p = PICS[w[1]] || [];
      if (BY[w[1]]) k = BY[w[1]];
      else if (p.length > 1) {                       // these already have their own page images
        a = p.filter(function (x) { return !/_cover\./.test(x); }); if (a.length === p.length) a = a.slice(1);
        return a.slice(0, 5).map(function (x) { return 'img/' + x; });
      } else if (v.pdf) k = v.pdf.replace(/^docs\/|\.pdf$/g, '');
      if (w[1] === 'n_pantogar') return set(k);
    }
    if (!k || !N[k]) return [];
    a = set(k); return a.length > 1 && !OWN[k] ? a.slice(1) : a;
  }
  function load(src) { return new Promise(function (ok, no) { var im = new Image(); im.onload = function () { ok(im); }; im.onerror = no; im.src = src; }); }

  var cur = null;
  function stop() { if (!cur) return; var s = cur; cur = null; clearTimeout(s.t); s.c.classList.remove('pvon'); if (s.box) setTimeout(function () { s.box.remove(); }, 320); }
  function start(c) {
    stop();
    var s = cur = {c: c, list: pages(c), i: 0};
    if (!s.list.length) return;
    s.t = setTimeout(function () { step(s); }, 160);
  }
  function step(s) {
    load(s.list[s.i]).then(function (im) {
      if (cur !== s) return;
      var cv = s.c.querySelector('.cv'), H = cv.clientHeight, Wd = cv.clientWidth, r = im.naturalHeight / im.naturalWidth, one = s.list.length === 1;
      if (!s.box) { s.box = document.createElement('span'); s.box.className = 'pvw'; cv.insertBefore(s.box, cv.querySelector('.play')); }
      var f = document.createElement('span'); f.className = 'pvf'; im.alt = ''; f.appendChild(im);
      var mw = Wd * .9, mh = H * .86, w, h, fr = null, ms = 1400;
      if (r > 1.5 || (one && r > 1.1)) {             // tall: scroll down
        w = Wd * (r > 1.5 ? .52 : .6); h = mh;
        var d = w * r - h; ms = Math.min(9000, Math.max(2400, d / (r > 4 ? 130 : 75) * 1000));
        fr = [{transform: 'none'}, {transform: 'none', offset: .08}, {transform: 'translateY(' + -d + 'px)', offset: .94}, {transform: 'translateY(' + -d + 'px)'}];
      } else {
        w = Math.min(mw, mh / r); h = w * r;
        if (one) {                                   // one wide piece: a slow tour of it, close up
          var z = 1.9, X = w * (z - 1), Y = h * (z - 1), at = function (x, y) { return {transform: 'translate(' + -x + 'px,' + -y + 'px) scale(' + z + ')'}; };
          fr = [at(0, 0), at(X, 0), at(X, Y), at(0, Y), at(0, 0)]; ms = 10000;
        }
      }
      f.style.width = w + 'px'; f.style.height = h + 'px';
      var old = s.box.lastChild; s.box.appendChild(f); f.offsetWidth; f.classList.add('on'); s.c.classList.add('pvon');
      if (old) { old.classList.remove('on'); setTimeout(function () { old.remove(); }, 450); }
      if (fr) im.animate(fr, {duration: ms, easing: 'linear', fill: 'forwards', iterations: one ? Infinity : 1, direction: one && r > 1.1 ? 'alternate' : 'normal'});
      if (one) return;
      s.i = (s.i + 1) % s.list.length; load(s.list[s.i]).catch(function () {});
      s.t = setTimeout(function () { step(s); }, ms);
    }).catch(function () { if (cur === s && s.list.length > 1) { s.list.splice(s.i, 1); s.i %= s.list.length; step(s); } });
  }
  document.addEventListener('pointerover', function (e) {
    if (e.pointerType !== 'mouse') return;
    var c = e.target.closest && e.target.closest('#grid .card,#aigrid .card');
    if (cur && cur.c === c) return;
    if (!c || c.classList.contains('hasv')) { stop(); return; }
    start(c);
  });
  document.documentElement.addEventListener('pointerleave', stop);
  document.addEventListener('click', stop);
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); });
})();
