// The log filter. "All" shows everything; a kind shows only its entries. The choice lives in the URL hash so a filtered view can be shared.
(function () {
  var btns = document.querySelectorAll('.filters .f'), cards = document.querySelectorAll('#list .card');
  if (!btns.length) return;
  function show(k) {
    btns.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.k === k); });
    var n = 0;
    cards.forEach(function (c) { c.hidden = !(k === 'all' || c.dataset.k === k); if (!c.hidden) n++; });
    var e = document.getElementById('empty'); if (e) e.hidden = n > 0;
  }
  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.dataset.k; show(k);
      history.replaceState(null, '', k === 'all' ? location.pathname : '#' + k);
    });
  });
  var start = location.hash.slice(1);
  show(['fixing', 'making', 'sailing'].indexOf(start) > -1 ? start : 'all');
})();
