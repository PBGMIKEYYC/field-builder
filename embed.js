/* Field builder embed loader.
   Put this in a Squarespace Code block (one builder per page):
     <div data-field-builder="zone"></div>
     <script src="https://pbgmikeyyc.github.io/field-builder/embed.js"></script>
   Builders: zone (100 x 50), pag (80 x 150), apl (100 x 180).
   The builder's HTML is fetched from this site and placed straight into the page,
   so it behaves exactly like code pasted into the block, but updates by itself. */
(function () {
  var base = (document.currentScript && document.currentScript.src || '').replace(/[^\/]*$/, '');
  var mounts = document.querySelectorAll('[data-field-builder]');
  Array.prototype.forEach.call(mounts, function (m) {
    if (m.getAttribute('data-fb-loaded')) return;
    m.setAttribute('data-fb-loaded', '1');
    var name = (m.getAttribute('data-field-builder') || 'zone').replace(/[^a-z0-9-]/gi, '');
    m.innerHTML = '<p style="font:14px Arial,sans-serif;opacity:.7;padding:20px 0">Loading the field builder…</p>';
    // a fresh copy every minute, so changes show up without waiting on caches
    var url = base + name + '.html?v=' + Math.floor(Date.now() / 60000);
    fetch(url, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.text();
    }).then(function (html) {
      var doc = new DOMParser().parseFromString(html, 'text/html');
      m.innerHTML = '';
      Array.prototype.forEach.call(doc.head.querySelectorAll('style, link[rel="stylesheet"], link[rel="preconnect"]'), function (n) {
        m.appendChild(document.importNode(n, true));
      });
      var scripts = [];
      // setup scripts in the page head (e.g. the APL builder picking its field) run first
      Array.prototype.forEach.call(doc.head.querySelectorAll('script'), function (n) { if (!n.src) scripts.push(n.textContent); });
      Array.prototype.forEach.call(doc.body.childNodes, function (n) {
        if (n.nodeName === 'SCRIPT') scripts.push(n.textContent);
        else m.appendChild(document.importNode(n, true));
      });
      scripts.forEach(function (code) {
        var s = document.createElement('script');
        s.textContent = code;
        m.appendChild(s);
      });
    }).catch(function () {
      m.innerHTML = '<p style="font:14px Arial,sans-serif;padding:20px 0">The field builder could not be loaded. Please refresh the page.</p>';
    });
  });
})();
