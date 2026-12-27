/* Live hero background: five soft music-staff lines flowing behind the portrait, a few notes riding on them.
   Also sizes the desktop portrait: top of the head level with the top of the name, faded out above the work tiles. */
(function () {
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var TAU = Math.PI * 2, hero = document.querySelector('.hero'), fine = window.matchMedia && matchMedia('(hover:hover) and (pointer:fine)').matches;
  var mouse = { on: 0, x: 0, y: 0, ex: 0, ey: 0 };
  function note(x, px, py, s, two, alpha) {
    x.save(); x.translate(px, py); x.scale(s, s); x.fillStyle = x.strokeStyle = 'rgba(94,240,148,' + alpha + ')'; x.lineWidth = 1.6; x.lineCap = 'round';
    function head(hx) { x.save(); x.translate(hx, 0); x.rotate(-.35); x.beginPath(); x.ellipse(0, 0, 5.4, 3.9, 0, 0, TAU); x.fill(); x.restore(); x.beginPath(); x.moveTo(hx + 4.7, -1); x.lineTo(hx + 4.7, -25); x.stroke(); }
    head(0);
    if (two) { head(17); x.lineWidth = 4; x.lineCap = 'butt'; x.beginPath(); x.moveTo(3.9, -24); x.lineTo(22.5, -24); x.stroke(); }
    else { x.beginPath(); x.moveTo(4.7, -25); x.quadraticCurveTo(6, -18, 12, -14); x.stroke(); }
    x.restore();
  }
  function topIn(el) { var y = 0; while (el && el !== hero) { y += el.offsetTop; el = el.offsetParent; } return y; }   /* ignores entrance animations */
  function Scene(host) {
    var cv = document.createElement('canvas'), x = cv.getContext('2d'), man = host.querySelector('img'), W, H, D, cx, cy, mw, small, desk = host.className === 'hscene', self = this;
    var lay = document.createElement('canvas'), lx = lay.getContext('2d'), sil = document.createElement('canvas'), sx = 0, sy = 0, sw = 0, sh = 0;
    cv.setAttribute('aria-hidden', 'true'); host.insertBefore(cv, host.firstChild); this.visible = true;
    /* the light on the portrait is its own layer (img/me_light.webp holds where light can land), so it travels with the scene */
    var lc = document.createElement('canvas'), q = lc.getContext('2d'), map = new Image(), lw = 0, lh = 0;
    lc.className = 'mlight'; lc.setAttribute('aria-hidden', 'true'); man.insertAdjacentElement('afterend', lc); map.src = 'img/me_light.webp?v=3';
    map.onload = function () { if (still) self.draw(2); };
    function lamp(t) {                                         /* the lamp circles behind the shoulders: left, over the hair, right, and back */
      var s = t * .75, x = Math.sin(s), beat = .5 + .5 * Math.sin(t * 2.1) * Math.sin(t * .9 + 1);
      return { x: x, l: Math.pow(Math.max(0, -x), 1.2), r: Math.pow(Math.max(0, x), 1.2), up: Math.pow(Math.max(0, 1 - Math.abs(x) * 1.05), .8), p: .84 + .16 * beat };
    }
    function relight(t) {                                      /* three directions in one sprite (left, top, right), mixed by where the lamp is */
      if (!map.naturalWidth || !lw) return;
      var a = lamp(t), cw = map.naturalWidth / 3, ch = map.naturalHeight, w = [a.l, a.up, a.r], i, g, sx0 = lw * (.53 + a.x * .52);
      q.globalCompositeOperation = 'source-over'; q.clearRect(0, 0, lw, lh); q.globalCompositeOperation = 'lighter';
      for (i = 0; i < 3; i++) { q.globalAlpha = Math.min(1, (.10 + .90 * w[i]) * a.p); q.drawImage(map, i * cw, 0, cw, ch, 0, 0, lw, lh); }
      q.globalAlpha = 1; q.globalCompositeOperation = 'destination-in';                      /* nearest the lamp is brightest, so it runs along the edge */
      g = q.createRadialGradient(sx0, lh * .30, lw * .10, sx0, lh * .30, lw * .95); g.addColorStop(0, '#000'); g.addColorStop(.45, 'rgba(0,0,0,.82)'); g.addColorStop(1, 'rgba(0,0,0,.16)');
      q.fillStyle = g; q.fillRect(0, 0, lw, lh);
    }
    this.fit = function () {
      if (!desk) return;
      var h = hero.getBoundingClientRect(), n = hero.querySelector('h1'), art = hero.querySelector('.artist'), tl = hero.querySelector('.tiles');
      if (!n || !art || !tl) return;
if (!host.offsetWidth) { tl.removeAttribute('style'); hero.querySelectorAll('.verified,.listen').forEach(function (e) { ['left', 'right', 'top', 'bottom'].forEach(function (k) { e.style.removeProperty(k); }); }); return; }
      var ar = document.documentElement.classList.contains('ar'), fs = parseFloat(getComputedStyle(n).fontSize);
      var cap = topIn(n) + (ar ? fs * .30 : fs * .09);                                         /* top of the letters */
      var ld = hero.querySelector('.lead').getBoundingClientRect(), ab = art.getBoundingClientRect(), ax = ab.left - h.left, ay = topIn(art);
      var x0 = ar ? 40 : ld.right - h.left + 64, x1 = ar ? ld.left - h.left - 64 : h.width - 40, room = x1 - x0, wide = room > 550;
      var put = function (el, l, t) { el.style.setProperty('left', l - ax + 'px', 'important'); el.style.setProperty('right', 'auto', 'important'); el.style.setProperty('top', t - ay + 'px', 'important'); el.style.setProperty('bottom', 'auto', 'important'); };
      var ih, iw, il, th = 88, tw = 440, ver = hero.querySelector('.verified'), lis = hero.querySelector('.listen');
      if (wide) {
        ih = Math.min((h.height - cap) / .95, room * (room > 760 ? .80 : 1.04) * 1882 / 1824); iw = ih * 1824 / 1882; il = (x0 + x1) / 2 - iw * .53;
        put(lis, il + iw * .30 - lis.offsetWidth, cap + ih * .13); put(ver, il + iw * .76, cap + ih * .20);
      } else {
        ih = Math.min((h.height - th - 40 - cap) / .86, h.width * .54 * 1882 / 1824); iw = ih * 1824 / 1882;
        il = ar ? -h.width * .03 : h.width * 1.03 - iw;
        put(ver, ar ? il + iw * .755 + 14 : il + iw * .325 - ver.offsetWidth - 14, cap + ih * .075);
        put(lis, ar ? il + iw * .755 : il + iw * .325 - lis.offsetWidth, cap + ih * .185);
      }
      /* the four previews: one quiet row where the portrait has already melted away */
      tw = Math.min(tw, h.width - 40, iw * .92);
      put(tl, Math.max(16, Math.min(h.width - tw - 16, il + iw * .53 - tw / 2)), Math.min(h.height - th - 34, cap + ih * .86));
      tl.style.width = tw + 'px'; tl.style.height = th + 'px';
      self.box = { x0: x0, x1: x1, cap: cap, ih: ih, iw: iw, il: il, wide: wide, font: getComputedStyle(n).fontFamily, ar: ar };
      man.style.height = ih + 'px'; man.style.width = iw + 'px'; man.style.top = cap - ih * .021 + 'px'; man.style.left = il + 'px'; man.style.right = 'auto';
    };
    this.size = function () {
      this.fit();
      var r = host.getBoundingClientRect(), m = man.getBoundingClientRect();
      if (!r.width || !m.width) { W = 0; return; }
      D = Math.min(window.devicePixelRatio || 1, 2); W = r.width; H = r.height; small = W < 620; mw = m.width;
      cv.width = Math.round(W * D); cv.height = Math.round(H * D);
      lay.width = cv.width; lay.height = cv.height;
      sx = man.offsetLeft - cv.offsetLeft; sy = man.offsetTop - cv.offsetTop; sw = man.offsetWidth; sh = man.offsetHeight;
      lw = lc.width = Math.round(Math.min(sw * D, 900)); lh = lc.height = Math.round(lw * sh / sw);
      lc.style.width = sw + 'px'; lc.style.height = sh + 'px'; lc.style.left = man.offsetLeft + 'px'; lc.style.top = man.offsetTop + 'px';
      if (man.complete && man.naturalWidth) {                   /* solid body shape; only lets go where the portrait has already faded out */
        sil.width = Math.round(sw * D); sil.height = Math.round(sh * D); var s = sil.getContext('2d'), sg = s.createLinearGradient(0, 0, 0, sil.height);
        s.drawImage(man, 0, 0, sil.width, sil.height); s.globalCompositeOperation = 'destination-in';
        sg.addColorStop(0, '#000'); sg.addColorStop(.74, '#000'); sg.addColorStop(.92, 'rgba(0,0,0,0)'); s.fillStyle = sg; s.fillRect(0, 0, sil.width, sil.height);
      }
      cx = man.offsetLeft + mw * .53; cy = man.offsetTop + m.height * .30;
    };
    /* the lines answer the pointer like plucked strings */
    var plucks = [], lastY = null;
    if (desk && fine && !still) hero.addEventListener('mousemove', function (e) {
      var r = hero.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top, t = performance.now() / 1000;
      mouse.on = 1; mouse.x = px / r.width - .5; mouse.y = py / r.height - .5;
      if (W && lastY !== null) for (var i = 0; i < 5; i++) { var y = yAt(px, i, t); if ((lastY - y) * (py - y) <= 0 && lastY !== py) { plucks[i] = { x: px, t: t, a: Math.min(9, 3 + Math.abs(py - lastY) * .5) }; } }
      lastY = py;
    });
    function yAt(px, i, t) {                                   /* line i of 5 at px */
      var pk = plucks[i], pl = 0, dt; if (pk && (dt = t - pk.t) < 2.2 && dt >= 0) pl = pk.a * Math.exp(-dt * 2.3) * Math.sin(dt * 34) * Math.exp(-Math.pow((px - pk.x) / 150, 2));
      var u = px / W, e = (px - cx) / mw, gap = mw * (.018 + .020 * (.5 + .5 * Math.sin(u * 5.2 - t * .22)));
      return cy + mw * .20 + Math.sin(u * 6.4 + t * .30) * mw * .075 + Math.sin(u * 11 - t * .21) * mw * .026 - (small ? 0 : Math.exp(-e * e * 2.2) * mw * .06) + (i - 2) * gap + pl;
    }
    this.draw = function (t) {
      if (!W) return;
      if (desk && fine && !still) { mouse.ex += (mouse.x - mouse.ex) * .06; mouse.ey += (mouse.y - mouse.ey) * .06; }
      x.setTransform(D, 0, 0, D, 0, 0); x.clearRect(0, 0, W, H);
      relight(t);
      var a0 = lamp(t), gx = cx + a0.x * mw * .26, g = x.createRadialGradient(gx, cy, 0, gx, cy, mw * (desk ? .85 : .56)), i, px;   /* the glow behind leans with the same light */
      g.addColorStop(0, 'rgba(0,200,83,.50)'); g.addColorStop(.4, 'rgba(0,150,62,.24)'); g.addColorStop(1, 'rgba(0,60,25,0)');
      x.fillStyle = g; x.fillRect(0, 0, W, H);
      /* low light behind the jacket: it is what the fade melts into */
      x.save(); x.translate(cx, cy + mw * .46); x.scale(1, .62); g = x.createRadialGradient(0, 0, 0, 0, 0, mw * (desk ? .78 : .52));
      g.addColorStop(0, 'rgba(0,190,80,.46)'); g.addColorStop(.5, 'rgba(0,150,62,.24)'); g.addColorStop(1, 'rgba(0,70,30,0)');
      x.fillStyle = g; x.fillRect(-mw, -mw, mw * 2, mw * 2); x.restore();
      /* everything that moves is drawn on its own layer, then cut to the outline of the body, so it always passes behind */
      var main = x; x = lx; x.setTransform(D, 0, 0, D, 0, 0); x.clearRect(0, 0, W, H);
      if (desk && this.box) {
        var b = this.box, k, y;
        {                                     /* a wide silk of thin lines, pinched beside the copy and open behind the portrait */
          var N = 30, mx = (mouse.ex + .5) * W, my = (mouse.ey + .5) * H; x.lineWidth = 1;
          for (k = 0; k < N; k++) {
            var f = (k - (N - 1) / 2) / (N / 2), al = .34 * (1 - Math.abs(f) * .62);
            g = x.createLinearGradient(b.ar ? b.x1 : b.x0, 0, b.ar ? b.x0 : b.x1, 0); g.addColorStop(0, 'rgba(30,215,96,.03)'); g.addColorStop(.35, 'rgba(30,215,96,' + al + ')'); g.addColorStop(1, 'rgba(94,240,148,' + al + ')');
            x.strokeStyle = g; x.beginPath();
            for (px = -8; px <= W + 12; px += 12) {
              var u = (b.ar ? W - px : px) / W, open = Math.pow(Math.max(0, (u - .30) / .70), .8);
              y = cy + mw * .10 + f * H * .46 * open * (.72 + .28 * Math.sin(u * 7 - t * .25)) + Math.sin(u * 6 + t * .32 + f * 1.5) * mw * .09 + Math.sin(u * 13 - t * .22 + f * 2.2) * mw * .03;
              if (fine && !still) { var dx = px - mx, dy = y - my; y += mouse.on * dy * .75 * Math.exp(-(dx * dx) / 16000 - dy * dy / 9000); }
              x.lineTo(px, y);
            }
            x.stroke();
          }
        }
      }
      var L = Math.max(0, (cx - mw * 1.25) / W), Rr = Math.min(1, (cx + mw * 1.25) / W), c = Math.min(.999, Math.max(.001, cx / W));
      g = x.createLinearGradient(0, 0, W, 0);
      g.addColorStop(0, 'rgba(30,215,96,' + (L > 0 ? .05 : .22) + ')'); if (L > 0) g.addColorStop(L, 'rgba(30,215,96,.07)');
      g.addColorStop(c, 'rgba(30,215,96,.55)'); if (Rr < 1) g.addColorStop(Rr, 'rgba(30,215,96,.07)'); g.addColorStop(1, 'rgba(30,215,96,' + (Rr < 1 ? .05 : .30) + ')');
      x.strokeStyle = g; x.lineWidth = small ? 1 : 1.3;
      if (!desk) for (i = 0; i < 5; i++) { x.beginPath(); for (px = -8; px <= W + 8; px += 8) x.lineTo(px, yAt(px, i, t)); x.stroke(); }
      for (i = 0; i < (small ? 4 : 6); i++) {
        var span = mw * (small ? 1.1 : 1.9), q = ((i / (small ? 4 : 6)) + t * .012) % 1, nx = cx - span * .5 + span * q;
        note(x, nx, yAt(nx, (i * 2) % 5, t), small ? .62 : .95, i % 2, .62 * Math.pow(Math.sin(q * Math.PI), .7));
      }
      if (sil.width > 1) { x.globalCompositeOperation = 'destination-out'; x.drawImage(sil, sx, sy, sw, sh); x.globalCompositeOperation = 'source-over'; }
      x = main; x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(lay, 0, 0);
    };
    var again = function () { self.size(); self.draw(still ? 2 : performance.now() / 1000); };
    new IntersectionObserver(function (e) { self.visible = e[0].isIntersecting; }).observe(host);
    if (window.ResizeObserver) new ResizeObserver(again).observe(host);
    if (!man.complete) man.addEventListener('load', again);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(again);
    again();
  }
  var all = [].map.call(document.querySelectorAll('.hscene,.portrait.blend'), function (h) { return new Scene(h); });
  if (still) return;
  var last = 0;
  (function loop(ms) {
    requestAnimationFrame(loop);
    if (document.hidden || ms - last < 30) return; last = ms;
    all.forEach(function (s) { if (s.visible) s.draw(ms / 1000); });
  })(0);
})();
