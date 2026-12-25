// Services: Gulf Social Studio (#/svc-medical) and Gulf Deck Studio (#/svc-decks). The proposals and the request form (#/request/medical, #/request/decks) open as
// views that replace the page. The form posts to the owner's Google Apps Script web app, which saves each request in its
// own Drive folder, adds a row to his sheet and emails him.
(function () {
  var RQ_URL = 'https://script.google.com/macros/s/AKfycbxL0DxZlNj0t_xtaRjnKPBTFlOcxQoCYc1kh_fCXbhlXHpVVbxkbElkwzBU1Gnt--Ws/exec';   // the Apps Script web app's /exec address (set when the script is deployed)
  var MAX = 25 * 1024 * 1024;
  var EMAIL = 'kerollosmagdymegalaa@gmail.com';

  // ---------- the views ----------
  var views = document.querySelectorAll('.svc-view');
  function route() {
    var h = (location.hash || '').split('/'), id = h[0] === '#' ? (h[1] === 'request' ? 'request' : h[1]) : '';
    var view = id && document.querySelector('.svc-view[data-view="' + id + '"]');
    if (h[0] === '#' && h[1] === 'services') {   // back to the Services section of the page
      document.body.classList.remove('svc-on'); views.forEach(function (v) { v.hidden = true; }); document.title = document.title.replace(/^.*· Kerollos Magdy$/, 'Kerollos Magdy · Portfolio');
      var s = document.getElementById('services'); if (s) setTimeout(function () { s.scrollIntoView({ block: 'start' }); }, 30);
      return;
    }
    document.body.classList.toggle('svc-on', !!view);
    views.forEach(function (v) { v.hidden = v !== view; });
    if (view) {
      window.scrollTo(0, 0);
      setTimeout(function () { document.querySelectorAll('.nav a').forEach(function (x) { x.classList.toggle('on', x.getAttribute('href') === '#services'); }); }, 50);
      view.querySelectorAll('.rv').forEach(function (e) { e.classList.add('in'); });
      document.title = (view.getAttribute('data-title') || 'Services') + ' · Kerollos Magdy';
    } else document.title = document.title.replace(/^.*· Kerollos Magdy$/, 'Kerollos Magdy · Portfolio');
  }
  window.addEventListener('hashchange', route); route();

  // ---------- the floating "Use this service" button on the proposal ----------
  (function () {
    var b = document.createElement('a'); b.className = 'svc-float'; b.hidden = true; b.href = '#/request/medical';
    b.innerHTML = '<span>Use this service</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>';
    document.body.appendChild(b);
    function cta() { var v = document.querySelector('.svc-view[data-view="svc-medical"]:not([hidden]),.svc-view[data-view="svc-decks"]:not([hidden])'); return v ? v.querySelector('.svc-cta') : null; }
    function upd() {
      var c = cta(); if (!c) { b.hidden = true; return; }
      b.href = c.querySelector('a[href^="#/request/"]').getAttribute('href');
      var r = c.getBoundingClientRect();
      b.classList.toggle('away', r.top < innerHeight * 0.8 && r.bottom > 0); b.hidden = false;
    }
    b.addEventListener('click', function (e) {
      var c = cta(); if (!c) return; e.preventDefault();
      var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      c.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'center' });
      var go = c.querySelector('a[href^="#/request/"]'); if (go) setTimeout(function () { try { go.focus({ preventScroll: true }); } catch (x) {} }, still ? 0 : 600);
    });
    window.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd);
    window.addEventListener('hashchange', function () { b.hidden = true; setTimeout(upd, 60); setTimeout(upd, 500); });
    setTimeout(upd, 60);
  })();

  // ---------- the decks: strips with arrows and a counter, before/after sliders, slides full size ----------
  document.querySelectorAll('[data-deck]').forEach(function (d) {
    var tr = d.querySelector('.dk-track'), pg = tr.children, ct = d.querySelector('.dk-count'), pv = d.querySelector('[data-prev]'), nx = d.querySelector('[data-next]');
    function step() { return pg[0].offsetWidth + 14; }
    function shown() { return Math.max(1, Math.round((tr.clientWidth + 14) / step())); }
    function at() { return Math.max(0, Math.min(pg.length - 1, Math.round(Math.abs(tr.scrollLeft) / step()))); }
    function upd() { if (!pg[0].offsetWidth) return; var k = at(), v = shown(), last = Math.min(pg.length, k + v); ct.textContent = (v > 1 ? (k + 1) + '–' + last : k + 1) + ' / ' + pg.length; pv.disabled = k === 0; nx.disabled = last >= pg.length; }
    function go(k) { k = Math.max(0, Math.min(pg.length - shown(), k)); tr.scrollTo({ left: (getComputedStyle(tr).direction === 'rtl' ? -1 : 1) * k * step(), behavior: 'smooth' }); }
    pv.addEventListener('click', function () { go(at() - 1); }); nx.addEventListener('click', function () { go(at() + 1); });
    var t = 0; tr.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(upd, 60); }, { passive: true });
    window.addEventListener('resize', upd); window.addEventListener('hashchange', function () { setTimeout(upd, 80); }); setTimeout(upd, 80);
  });
  document.querySelectorAll('.ba-st').forEach(function (s) { s.querySelector('input').addEventListener('input', function () { s.style.setProperty('--p', this.value + '%'); }); });
  (function () {
    var v = document.querySelector('.svc-view[data-view="svc-decks"]'); if (!v) return;
    var d = document.createElement('dialog'), set = [], k = 0; d.className = 'dk-full'; d.setAttribute('aria-label', 'Slide, full size');
    d.innerHTML = '<img alt=""><button type="button" data-c aria-label="Close">✕</button><button type="button" data-p aria-label="Previous slide">‹</button><button type="button" data-n aria-label="Next slide">›</button>';
    document.body.appendChild(d); var im = d.querySelector('img');
    function show(n) { k = (n + set.length) % set.length; im.src = set[k][0]; im.alt = set[k][1]; d.querySelector('[data-p]').hidden = d.querySelector('[data-n]').hidden = set.length < 2; }
    v.addEventListener('click', function (e) {
      var b = e.target.closest('[data-sl],[data-ba]'); if (!b) return;
      if (b.hasAttribute('data-ba')) { set = b.getAttribute('data-ba').split(',').map(function (n) { return ['img/services/decks/' + n + '.webp', '']; }); show(0); }
      else { var g = (b.closest('.dk-track,.dk-hero-sl,.dk-range') || v).querySelectorAll('[data-sl] img'); set = Array.prototype.map.call(g, function (i) { return [i.getAttribute('src'), i.alt]; }); show(Array.prototype.indexOf.call(g, b.querySelector('img'))); }
      d.showModal();
    });
    d.querySelector('[data-p]').onclick = function () { show(k - 1); }; d.querySelector('[data-n]').onclick = function () { show(k + 1); };
    d.addEventListener('click', function (e) { if (e.target === d || e.target.hasAttribute('data-c')) d.close(); });
    d.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') show(k + 1); if (e.key === 'ArrowLeft') show(k - 1); });
    window.addEventListener('hashchange', function () { if (d.open) d.close(); });
  })();

  // ---------- the form ----------
  var form = document.getElementById('rq'); if (!form) return;
  var done = document.getElementById('rq-done'), msg = form.querySelector('.rq-msg'), bar = form.querySelector('.rq-progress'), barI = bar.querySelector('i');
  var sendBtn = form.querySelector('button[type=submit]');
  function values(name) { return Array.prototype.map.call(form.querySelectorAll('[name=' + name + ']:checked:not(:disabled)'), function (i) { return i.value; }); }

  var otherBox = form.querySelector('[data-other]'), otherText = form.querySelector('[name=campaign_other]');
  function syncOther() { otherText.hidden = !otherBox.checked; }
  otherBox.addEventListener('change', function () { syncOther(); if (otherBox.checked) otherText.focus(); }); syncOther();

  // file lists, and drag and drop onto each box
  form.querySelectorAll('[data-drop]').forEach(function (box) {
    var input = box.querySelector('input[type=file]'), list = box.querySelector('.flist');
    function show() { list.innerHTML = ''; Array.prototype.forEach.call(input.files, function (f) { var s = document.createElement('span'); s.textContent = f.name + ' · ' + (f.size / 1048576).toFixed(1) + ' MB'; list.appendChild(s); }); }
    input.addEventListener('change', show);
    ['dragenter', 'dragover'].forEach(function (ev) { box.addEventListener(ev, function (e) { e.preventDefault(); box.classList.add('over'); }); });
    ['dragleave', 'drop'].forEach(function (ev) { box.addEventListener(ev, function () { box.classList.remove('over'); }); });
    box.addEventListener('drop', function (e) { e.preventDefault(); if (e.dataTransfer && e.dataTransfer.files.length) { try { input.files = e.dataTransfer.files; } catch (x) {} show(); } });
  });

  // the voice note: recorded in the browser, kept until sent
  var voice = { blob: null, ext: 'webm', rec: null, chunks: [] }, vbox = document.getElementById('rq-voice');
  var bRec = vbox.querySelector('[data-rec]'), bStop = vbox.querySelector('[data-stop]'), bDel = vbox.querySelector('[data-del]'), au = vbox.querySelector('audio'), vState = vbox.querySelector('[data-rec-state]');
  if (!(navigator.mediaDevices && window.MediaRecorder)) { bRec.disabled = true; vState.textContent = 'Voice notes are not available in this browser; please type your notes.'; }
  bRec.addEventListener('click', function () {
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      var type = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'].filter(function (t) { return MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t); })[0] || '';
      voice.rec = new MediaRecorder(stream, type ? { mimeType: type } : undefined); voice.chunks = [];
      voice.ext = /mp4/.test(type) ? 'm4a' : /ogg/.test(type) ? 'ogg' : 'webm';
      voice.rec.ondataavailable = function (e) { if (e.data.size) voice.chunks.push(e.data); };
      voice.rec.onstop = function () {
        stream.getTracks().forEach(function (t) { t.stop(); });
        voice.blob = new Blob(voice.chunks, { type: voice.rec.mimeType || 'audio/webm' });
        au.src = URL.createObjectURL(voice.blob); au.hidden = false; bDel.hidden = false; bRec.hidden = false; bStop.hidden = true;
        vState.textContent = 'Voice note ready (' + Math.round(voice.blob.size / 1024) + ' KB).';
      };
      voice.rec.start(); bRec.hidden = true; bStop.hidden = false; vState.innerHTML = '<span class="rec-dot"></span> Recording…';
    }, function () { vState.textContent = 'The microphone was not allowed. You can type your notes instead.'; });
  });
  bStop.addEventListener('click', function () { if (voice.rec && voice.rec.state !== 'inactive') voice.rec.stop(); });
  bDel.addEventListener('click', function () { voice.blob = null; au.hidden = true; au.removeAttribute('src'); bDel.hidden = true; vState.textContent = ''; });

  // the country code shown in its little box (the select itself is invisible on top of it)
  (function () {
    var sel = form.querySelector('select[name=whatsapp_cc]'); if (!sel) return;
    var show = sel.parentNode.querySelector('.cc-show');
    function upd() { var o = sel.selectedOptions[0]; if (o) show.textContent = o.textContent.split(' ')[0] + ' ' + o.getAttribute('data-code'); }
    sel.addEventListener('change', upd); upd();
  })();

  // the service: social media posts or presentations; only its own questions show and are sent
  function deck() { return form.querySelector('[name=kind]:checked').value === 'deck'; }
  function syncKind() {
    var on = deck() ? 'deck' : 'social';
    form.querySelectorAll('[data-k]').forEach(function (e) { e.hidden = e.getAttribute('data-k') !== on; });
    document.getElementById('rq-back').setAttribute('href', deck() ? '#/svc-decks' : '#/svc-medical');
  }
  form.querySelectorAll('[name=kind]').forEach(function (r) { r.addEventListener('change', syncKind); });
  function preset() { var h = location.hash.split('/'); if (h[1] !== 'request') return;
    if (form.hidden) { form.reset(); form.querySelectorAll('.flist').forEach(function (l) { l.innerHTML = ''; }); form.hidden = false; done.hidden = true; sendBtn.disabled = false; bar.hidden = true; say(''); syncOther(); }   // a new request after one was sent
    form.querySelector('[name=kind][value=' + (h[2] === 'decks' ? 'deck' : 'social') + ']').checked = true; syncKind(); }
  window.addEventListener('hashchange', preset); syncKind(); preset();

  function say(t, err) { msg.textContent = t; msg.classList.toggle('err', !!err); }
  function post(o) {
    return fetch(RQ_URL, { method: 'POST', body: JSON.stringify(o) }).then(function (r) { return r.json(); }).then(function (j) { if (!j.ok) throw new Error(j.error || 'Something went wrong.'); return j; });
  }
  function b64(file) { return new Promise(function (res, rej) { var r = new FileReader(); r.onload = function () { res(String(r.result).split(',')[1] || ''); }; r.onerror = rej; r.readAsDataURL(file); }); }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements, dk = deck(), need = ['name', 'email', 'whatsapp', 'brand', dk ? 'slides' : 'posts'], miss = [];
    need.forEach(function (n) { if (!String(f[n].value).trim()) miss.push(f[n]); });
    if (miss.length) { say('Please fill the fields marked *.', true); miss[0].focus(); return; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.value.trim())) { say('Please check the email address.', true); f.email.focus(); return; }
    var files = [];
    [[dk ? 'deck_content' : 'content', 'content'], ['logo', 'logo'], ['pack', 'pack'], ['other', 'other']].concat(dk ? [['template', 'other']] : []).forEach(function (k) { Array.prototype.forEach.call(f[k[0]].files, function (file) { files.push({ kind: k[1], file: file, as: k[0] === 'template' ? 'TEMPLATE - ' + file.name : file.name }); }); });
    if (voice.blob) files.push({ kind: 'voice', file: new File([voice.blob], 'voice-note.' + voice.ext, { type: voice.blob.type }) });
    var big = files.filter(function (x) { return x.file.size > MAX; });
    if (big.length) { say(big[0].file.name + ' is larger than 25 MB. Please send a smaller file, or share a link in the notes.', true); return; }
    if (!RQ_URL) { say('The form is being connected. Please email me at ' + EMAIL + ' for now.', true); return; }
    var data = {
      action: 'start', website_url_hp: f.website_url_hp.value, service: dk ? 'Presentations · Medical' : 'Medical', name: f.name.value, email: f.email.value,
      whatsapp: ((f.whatsapp_cc && f.whatsapp_cc.selectedOptions[0]) ? f.whatsapp_cc.selectedOptions[0].getAttribute('data-code') + ' ' : '') + f.whatsapp.value.trim(), brand: f.brand.value, product: f.product.value, instagram: dk ? '' : f.instagram.value, website: f.website.value,
      campaign: dk ? [] : values('campaign'), campaign_other: !dk && otherBox.checked ? otherText.value : '', posts: dk ? f.slides.value : f.posts.value, sizes: dk ? [] : values('sizes'),
      deadline: dk ? f.deck_deadline.value : f.deadline.value, language: dk ? f.deck_language.value : f.language.value,
      slides: dk ? f.slides.value : '', deck_style: dk ? values('deck_style')[0] : ''
    };
    var steps = files.length + 2, step = 0;
    function tick(t) { step++; barI.style.width = Math.round(step / steps * 100) + '%'; if (t) say(t); }
    sendBtn.disabled = true; bar.hidden = false; barI.style.width = '3%'; say('Sending…');
    post(data).then(function (r) {
      tick('Sending files…'); var token = r.token, chain = Promise.resolve();
      files.forEach(function (x, k) {
        chain = chain.then(function () { say('Sending ' + x.file.name + ' (' + (k + 1) + ' of ' + files.length + ')…'); return b64(x.file); })
          .then(function (d) { return post({ action: 'file', token: token, kind: x.kind, name: x.as || x.file.name, mime: x.file.type, data: d }); })
          .then(function () { tick(); });
      });
      return chain.then(function () { return post({ action: 'finish', token: token, notes: (dk ? 'PRESENTATION: ' + f.slides.value + ' slides. Style: ' + values('deck_style')[0] + '.\n\n' : '') + f.notes.value }); });
    }).then(function () {
      tick(); form.hidden = true; done.hidden = false; done.focus(); try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (x) {}
    }).catch(function (err) {
      sendBtn.disabled = false; bar.hidden = true; say((err && err.message ? err.message + ' ' : '') + 'If it keeps failing, email me at ' + EMAIL + '.', true);
    });
  });
})();
