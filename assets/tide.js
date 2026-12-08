(function () {
  // NOAA CO-OPS high/low predictions for Alameda, CA (station 9414750), in UTC.
  // The buoy and its waterline sit between the high and low the tide is moving between,
  // on a cosine curve, recomputed every minute. Data refreshes every six hours.
  var STATION = '9414750', BAND_TOP = 0.14, BAND_SPAN = 0.72;
  // Drawn wave tile: 1682 x 49 source px shown at 15%; its stroke is centred 26 px down. Seams fall in level troughs.
  var S = 0.15, TW = 1682 * S, TC = 26 * S, SINK = 94, PAD = 10;
  // Centre of the drawn stroke, every 4 source px, for cutting the buoy off at the water.
  var CL = [24.6,25.0,25.0,25.0,25.0,24.4,23.1,21.6,19.2,15.4,11.8,11.6,14.6,18.1,21.0,23.0,24.4,25.5,26.0,26.0,25.9,25.4,24.3,22.9,21.0,18.2,14.3,10.9,10.7,12.9,15.0,16.9,18.4,19.9,21.1,21.9,22.4,22.9,23.0,22.9,22.4,21.6,20.5,18.9,16.2,12.4,9.5,10.4,13.5,16.3,18.9,21.2,23.2,25.0,26.4,27.4,27.9,28.0,27.7,27.0,26.0,24.6,22.9,20.6,17.4,14.0,12.8,14.8,17.6,20.1,22.0,23.5,24.7,25.6,26.0,26.0,26.0,26.0,25.8,25.1,24.5,23.6,22.2,20.3,17.6,15.5,16.0,18.2,20.3,21.9,23.5,24.9,26.1,27.1,27.9,28.4,28.8,29.0,28.8,28.4,27.9,27.0,26.1,25.1,23.8,22.4,20.6,19.3,19.6,21.5,23.4,25.1,26.6,28.0,29.1,30.0,30.7,31.0,31.0,30.9,30.3,29.4,28.1,26.4,23.9,20.6,16.9,15.2,16.9,19.4,21.4,23.1,24.7,26.1,27.1,27.9,28.4,28.9,28.9,28.6,28.1,27.6,26.9,25.8,24.5,22.9,20.6,17.9,16.1,16.5,17.9,19.2,20.3,21.4,22.4,23.1,23.8,24.4,24.9,25.2,25.5,25.5,25.4,25.1,24.6,23.9,23.2,22.2,20.9,19.5,17.7,15.9,16.0,18.4,20.9,23.1,25.0,26.6,27.9,28.9,29.6,30.1,30.4,30.5,30.6,30.6,30.4,30.1,29.7,29.1,28.4,27.4,26.4,24.8,22.7,21.4,21.9,23.2,24.4,25.6,26.8,27.9,28.9,29.9,30.6,31.3,31.8,32.0,32.0,31.7,30.9,29.8,28.5,26.7,24.4,21.5,18.8,18.8,21.1,23.8,26.1,28.1,29.9,31.6,33.1,34.2,35.2,36.0,36.6,37.0,36.8,36.4,35.9,35.0,33.9,32.4,30.6,28.0,24.9,22.5,22.9,24.7,26.6,28.4,29.9,31.4,32.8,34.0,35.1,36.0,36.8,37.4,37.6,37.6,37.5,37.4,36.9,35.9,34.6,32.9,30.3,27.1,24.2,23.9,25.6,27.4,29.0,30.4,31.4,32.3,32.9,33.4,33.5,33.3,32.8,32.3,31.6,30.7,29.6,28.3,26.5,24.1,21.3,19.4,20.9,23.5,25.7,27.6,29.4,30.7,31.8,32.4,32.5,32.5,32.1,31.2,30.0,28.4,26.6,24.5,21.9,19.4,19.3,21.4,23.5,25.4,27.0,28.4,29.8,30.8,31.6,32.2,32.6,32.9,32.8,32.4,32.1,31.6,30.8,29.7,28.2,25.4,21.6,19.4,20.6,23.1,25.1,26.8,28.1,29.4,30.1,30.7,31.0,31.0,30.9,30.2,29.1,27.6,25.4,22.4,18.6,15.3,14.7,16.7,18.8,20.7,22.6,24.4,26.1,27.9,29.6,31.0,32.4,33.7,34.7,35.7,36.6,37.3,37.9,38.0,37.6,37.0,36.3,35.2,33.9,32.2,30.1,27.6,25.3,24.8,26.2,27.9,29.5,30.9,31.9,32.9,33.6,33.9,34.0,34.0,33.7,33.0,31.9,30.0,27.6,24.4,20.5,17.0,16.3,17.9,19.6,21.2,22.6,24.0,25.1,26.2,27.2,28.1,28.9,29.4,29.9,30.3,30.6,30.6,30.5,30.2,29.6,28.9,27.6,26.1,24.0,21.3,17.9,15.1,15.4,17.9,19.8,21.4,22.7,23.9,24.6];
  var body = document.body;
  var buoy = document.getElementById('buoy');
  var tideline = document.getElementById('tideline');
  var water = document.getElementById('t-water');
  var nowEl = document.getElementById('t-now');
  var extremes = null, pct = 50, lastPointer = 'mouse', loadedAt = 0;

  function ymd(d) { return d.toISOString().slice(0, 10).replace(/-/g, ''); }
  function parseUTC(s) { return new Date(s.replace(' ', 'T') + 'Z'); }
  function fmtTime(d) {
    return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'America/Los_Angeles' });
  }
  function fmtExtreme(e) { return fmtTime(e.t) + ', ' + e.v.toFixed(1) + ' ft'; }

  // Cut the buoy off along the drawn wave beneath it, so it sits in the water as it rocks.
  function lineAt(u) {   // u in source px along the tile
    var i = u / 4, i0 = Math.floor(i), f = i - i0, n = CL.length - 1;
    var a = CL[Math.min(i0, n)], b = CL[Math.min(i0 + 1, n)];
    return a + (b - a) * f;
  }
  // Lay copies of the drawn wave (and the water's edge) side by side, anchored to the right edge.
  // Drawn inline as one picture, so there are no tile seams in any browser.
  function layWave() {
    var w = window.innerWidth, n = Math.ceil(w / TW) + 1, ns = 'http://www.w3.org/2000/svg';
    [['line-g', '#wave-line'], ['edge-g', '#wave-edge'], ['harbor-g', '#wave-line']].forEach(function (p) {
      var g = document.getElementById(p[0]); if (!g) return; g.textContent = '';
      for (var k = 0; k < n; k++) {
        var u = document.createElementNS(ns, 'use');
        u.setAttribute('href', p[1]);
        u.setAttribute('transform', 'translate(' + (w - (k + 1) * TW).toFixed(3) + ' 0) scale(' + S + ')');
        g.appendChild(u);
      }
    });
  }
  function clipBuoy() {
    var w = window.innerWidth, left = w - 84, pts = ['0px -20px', '70px -20px'];
    for (var lx = 70; lx >= 0; lx -= 2) {
      var u = ((((left + lx - w) % TW) + TW) % TW) / S;
      pts.push(lx + 'px ' + (SINK + PAD - TC + lineAt(u) * S + 0.4).toFixed(2) + 'px');
    }
    buoy.style.clipPath = 'polygon(' + pts.join(', ') + ')';
  }

  function place() {
    var vh = window.innerHeight, y = vh * (BAND_TOP + BAND_SPAN * pct / 100);
    document.documentElement.style.setProperty('--bt', (vh * BAND_TOP) + 'px');
    document.documentElement.style.setProperty('--bb', (vh * (BAND_TOP + BAND_SPAN)) + 'px');
    buoy.style.top = (y - SINK - PAD) + 'px';
    tideline.style.top = (y - TC) + 'px';
    water.style.top = (y - TC) + 'px';
    nowEl.style.top = (pct > 50 ? y - 26 : y + 10) + 'px';   // keep the reading clear of the High / Low rows
  }

  function load() {
    var now = new Date();
    var from = new Date(now.getTime() - 86400000), to = new Date(now.getTime() + 2 * 86400000);
    var url = 'https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?product=predictions&interval=hilo'
      + '&station=' + STATION + '&datum=MLLW&units=english&time_zone=gmt&format=json&application=tideline.world'
      + '&begin_date=' + ymd(from) + '&end_date=' + ymd(to);
    fetch(url).then(function (r) { return r.json(); }).then(function (j) {
      if (!j.predictions || !j.predictions.length) throw new Error('no data');
      loadedAt = Date.now();
      extremes = j.predictions.map(function (p) { return { t: parseUTC(p.t), v: parseFloat(p.v) }; });
      render();
    }).catch(function () { /* no data: the buoy stays hidden */ });
  }

  function render() {
    if (!extremes) return;
    var now = new Date(), prev = null, next = null;
    for (var i = 0; i < extremes.length; i++) {
      if (extremes[i].t <= now) prev = extremes[i];
      else { next = extremes[i]; break; }
    }
    if (!prev || !next) return;
    var high = prev.v > next.v ? prev : next, low = prev.v > next.v ? next : prev;
    var f = (now - prev.t) / (next.t - prev.t);
    var h = prev.v + (next.v - prev.v) * (1 - Math.cos(Math.PI * f)) / 2;
    pct = Math.max(0, Math.min(100, (high.v - h) / (high.v - low.v) * 100));
    document.getElementById('t-date').textContent = 'Alameda, ' + now.toLocaleDateString('en-US',
      { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'America/Los_Angeles' });
    document.getElementById('t-high').textContent = fmtExtreme(high);
    document.getElementById('t-low').textContent = fmtExtreme(low);
    nowEl.textContent = 'Now ' + h.toFixed(1) + ' ft, ' + (next.v > prev.v ? 'rising' : 'falling');
    buoy.setAttribute('aria-label', 'Tide at Alameda: ' + h.toFixed(1) + ' feet, ' + (next.v > prev.v ? 'rising' : 'falling'));
    place();
    if (buoy.hidden) {
      buoy.hidden = false; tideline.hidden = false;
      document.getElementById('tick-h').hidden = false; document.getElementById('tick-l').hidden = false;
      requestAnimationFrame(function () { requestAnimationFrame(function () { body.classList.remove('placing'); }); });
    }
  }

  // Open: hover on desktop; tap to open and tap again (or anywhere) to close on phones; Enter / Esc by keyboard.
  function setOpen(v) { body.classList.toggle('tide-open', v); buoy.setAttribute('aria-expanded', v ? 'true' : 'false'); }
  function isOpen() { return body.classList.contains('tide-open'); }
  document.addEventListener('pointerdown', function (e) {
    lastPointer = e.pointerType || 'mouse';
    if (isOpen() && lastPointer !== 'mouse' && !buoy.contains(e.target)) setOpen(false);
  });
  buoy.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') setOpen(true); });
  buoy.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') setOpen(false); });
  buoy.addEventListener('click', function (e) {
    if (e.detail === 0 || lastPointer !== 'mouse') setOpen(!isOpen());   // keyboard or touch
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });

  // Phones: the buoy floats in a strip of water at the foot of the page. Tap it for the full tide; tap anywhere to close.
  var harbor = document.getElementById('harbor'), takeover = document.getElementById('takeover');
  if (harbor) harbor.addEventListener('click', function () { if (extremes) setOpen(true); });
  takeover.addEventListener('click', function () { setOpen(false); });

  window.addEventListener('resize', function () {
    body.classList.add('placing'); layWave(); clipBuoy(); place();
    requestAnimationFrame(function () { requestAnimationFrame(function () { body.classList.remove('placing'); }); });
  });

  function snap() {
    body.classList.add('placing'); render();
    requestAnimationFrame(function () { requestAnimationFrame(function () { body.classList.remove('placing'); }); });
  }
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState !== 'visible') return;
    if (Date.now() - loadedAt > 6 * 3600000) load(); else snap();
  });

  layWave();
  clipBuoy();
  load();
  setInterval(render, 60000);
  setInterval(load, 6 * 3600000);
})();
