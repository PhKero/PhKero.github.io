// Visit counter (GoatCounter: no cookies). Off while CODE is empty.
// A link ending in ?ref=<name> is counted as /for/<name>, and each page opened from it as /for/<name>/<page>.
(function () {
  var CODE = 'phkero';
  if (!/^[a-z0-9-]+$/.test(CODE)) return;
  var ref = (new URLSearchParams(location.search).get('ref') || '').toLowerCase();
  if (!/^[a-z0-9-]{2,40}$/.test(ref)) ref = '';
  var base = ref ? '/for/' + ref : '/', seen = {};
  window.goatcounter = { path: function () { return base; }, no_events: true };
  if (ref) window.addEventListener('km:page', function (e) {
    var p = e.detail, g = window.goatcounter;
    if (!/^[a-z]+$/.test(p) || p === 'home' || seen[p] || !g.count) return;
    seen[p] = 1; g.count({ path: function () { return base + '/' + p; }, title: ref + ': ' + p, event: true });
  });
  var s = document.createElement('script'); s.async = true; s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://' + CODE + '.goatcounter.com/count'); document.head.appendChild(s);
})();
