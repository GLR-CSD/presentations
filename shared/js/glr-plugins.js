/* GLR Media Creative — gedeelde reveal.js-plugins/controllers (offline)
   Vanilla JS, geen externe libs. Wordt als klassiek <script> geladen na
   reveal.js. Detecteert zelf de aanwezige componenten in de presentatie.

   Componenten
   -----------
   1. Les-timer   <div class="timer" data-timer="30:00"> ... </div>
      met daarin .t-dial (svg met .t-track/.t-prog), .t-time, .t-start, .t-reset
   2. Kleurenwiel <span class="harm-wheel" data-hues="0,6" data-shades="0"></span>
   3. Ontbrekende beelden: een <img> of data-background-image zonder bestand
      krijgt een blueprint-kader met de bestandsnaam (.visual-pending / .bg-pending)

   Zowel een klassieke IIFE (auto-init op DOMContentLoaded) als een
   programmatische API via window.GLRPlugins. */
(function () {
  'use strict';

  /* ------------------------------------------------------------ timer --- */
  function parseTime(t) {
    var parts = String(t || '20:00').split(':');
    var m = parseInt(parts[0], 10) || 0;
    var s = parts[1] ? parseInt(parts[1], 10) : 0;
    return m * 60 + s;
  }

  function formatTime(sec) {
    sec = Math.max(0, sec);
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  function initTimer(el) {
    if (el.dataset.glrTimerReady === '1') return;
    el.dataset.glrTimerReady = '1';

    var total = parseTime(el.getAttribute('data-timer'));
    var remaining = total;
    var running = false;
    var tick = null;
    var prog = el.querySelector('.t-prog');
    var timeEl = el.querySelector('.t-time');
    var btnStart = el.querySelector('.t-start');
    var btnReset = el.querySelector('.t-reset');
    var R = 54;
    var C = 2 * Math.PI * R;
    if (prog) prog.style.strokeDasharray = C.toFixed(1);

    function render() {
      if (timeEl) timeEl.textContent = formatTime(remaining);
      var frac = total > 0 ? remaining / total : 0;
      if (prog) prog.style.strokeDashoffset = (C * (1 - frac)).toFixed(1);
    }

    function stop() {
      if (tick) { clearInterval(tick); tick = null; }
      running = false;
      if (btnStart) btnStart.textContent = 'Start';
    }

    function start() {
      if (running || remaining <= 0) return;
      running = true;
      if (btnStart) btnStart.textContent = 'Pauze';
      tick = setInterval(function () {
        remaining -= 1;
        render();
        if (remaining <= 0) { stop(); el.classList.add('t-done'); }
      }, 1000);
    }

    if (btnStart) btnStart.addEventListener('click', function () { running ? stop() : start(); });
    if (btnReset) btnReset.addEventListener('click', function () {
      stop();
      remaining = total;
      el.classList.remove('t-done');
      render();
    });
    render();
  }

  /* -------------------------------------------------------- kleurenwiel --- */
  var WHEEL_N = 12;
  var WHEEL_R = 33;

  function wheelPoint(i, r) {
    var a = (i * 30 - 90) * Math.PI / 180;
    return [50 + r * Math.cos(a), 50 + r * Math.sin(a)];
  }

  function buildWheel(el) {
    if (el.dataset.glrWheelReady === '1') return;
    el.dataset.glrWheelReady = '1';

    var shades = el.getAttribute('data-shades') === '1';
    var hues = (el.getAttribute('data-hues') || '').split(',')
      .map(function (s) { return parseInt(s, 10); })
      .filter(function (n) { return !isNaN(n); });
    var svg = '<svg viewBox="0 0 100 100" aria-hidden="true">';
    svg += '<circle cx="50" cy="50" r="' + WHEEL_R + '" fill="none" stroke="#E5E7EB" stroke-width="7"/>';
    if (!shades && hues.length > 1) {
      var d = hues.map(function (i, k) {
        var p = wheelPoint(i, WHEEL_R);
        return (k ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1);
      }).join(' ');
      svg += '<path d="' + d + ' Z" fill="none" stroke="rgba(17,17,17,.30)" stroke-width="1.6"/>';
    }
    for (var i = 0; i < WHEEL_N; i++) {
      var p = wheelPoint(i, WHEEL_R);
      var fill;
      var selected;
      if (shades) {
        var l = 24 + (i / (WHEEL_N - 1)) * 54;
        fill = 'hsl(210,58%,' + l.toFixed(0) + '%)';
        selected = (i % 3 === 0);
      } else {
        fill = 'hsl(' + (i * 30) + ',68%,55%)';
        selected = hues.indexOf(i) >= 0;
      }
      svg += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' +
        (selected ? 7.5 : 5) + '" fill="' + fill + '"' +
        (selected ? ' stroke="#111111" stroke-width="2.4"' : ' opacity="0.5"') + '/>';
    }
    svg += '</svg>';
    el.innerHTML = svg;
  }


  /* ------------------------------------------- drukproef: imprint + vlag --- */
  function initProof() {
    var R = window.Reveal;
    if (!R || document.querySelector('.glr-imprint') || /[?&]print-pdf/.test(location.search)) return;
    var parts = location.pathname.replace(/\/index\.html$/, '').split('/').filter(Boolean);
    var name = parts.slice(-2).join(' / ').replace(/\.html$/, '');
    var key = 'glr-resume:' + location.pathname.replace(/\/index\.html$/, '/');
    var bar = '<img src="' + (document.querySelector('link[href*="glr-tokens.css"],link[href*="glr-theme.css"]').href.replace(/css\/glr-[a-z]+\.css.*$/, 'img/glr-logo-green.svg')) + '" alt="">';
    var imp = document.createElement('div');
    imp.className = 'glr-imprint';
    imp.innerHTML = bar + '<span>' + name.replace(/</g, '&lt;') + '</span><span class="p"></span>';
    var flag = document.createElement('div');
    flag.className = 'glr-flag';
    flag.setAttribute('aria-hidden', 'true');
    document.body.appendChild(imp);
    document.body.appendChild(flag);
    var pEl = imp.querySelector('.p');

    function update() {
      var total = R.getTotalSlides();
      var idx = R.getSlidePastCount ? R.getSlidePastCount() + 1 : (R.getIndices().h + 1);
      pEl.textContent = String(idx).padStart(2, '0') + ' / ' + String(total).padStart(2, '0');
      var cur = R.getCurrentSlide();
      var dark = false;
      if (cur) {
        var m = getComputedStyle(cur).color.match(/\d+(\.\d+)?/g) || [0, 0, 0];
        dark = (0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]) / 255 > 0.5;
      }
      imp.classList.toggle('is-dark', dark);
      try { localStorage.setItem(key, JSON.stringify({ i: idx, n: total, t: document.title.replace(/ — GLR CSD$/, ''), d: Date.now() })); } catch (e) {}
    }
    R.on('slidechanged', update);
    R.on('fragmentshown', update);
    update();

    /* vlag: waar je gebleven was (bij heropenen zonder hash) */
    try {
      var saved = JSON.parse(localStorage.getItem(key) || 'null');
      if (saved && saved.i > 1 && !location.hash && saved.n === R.getTotalSlides()) {
        flag.textContent = 'verder: ' + saved.i;
        flag.classList.add('on');
        flag.style.pointerEvents = 'auto';
        flag.style.cursor = 'pointer';
        flag.setAttribute('role', 'button');
        flag.tabIndex = 0;
        flag.removeAttribute('aria-hidden');
        var go = function () { R.slide(saved.i - 1); flag.classList.remove('on'); };
        flag.addEventListener('click', go);
        flag.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
        R.on('slidechanged', function () { flag.classList.remove('on'); });
      }
    } catch (e) {}
  }

  /* ------------------------------------- ontbrekende beelden (blueprint) --- */
  /* Alleen relatieve paden: we lezen het ruwe attribuut, niet img.src (dat
     wordt door de browser omgezet naar http://localhost/...). */
  var EXTERNAL = /^(https?:|data:|blob:|mailto:|\/\/)/i;

  function rawPath(value) {
    var v = (value || '').trim();
    return v && !EXTERNAL.test(v) ? v : '';
  }

  /* toon het pad vanaf assets/ (de preview geeft het omgerekende pad ../presentations/…/assets/…) */
  function shortPath(p) { return String(p).replace(/^.*?\/(assets\/)/, '$1'); }

  function markImgPending(img) {
    var path = rawPath(img.getAttribute('src') || img.getAttribute('data-src'));
    if (!path || img.dataset.glrPending === '1') return;
    img.dataset.glrPending = '1';
    var box = document.createElement('div');
    box.className = ('visual-pending ' + (img.getAttribute('class') || '')).trim();
    box.setAttribute('role', 'img');
    box.setAttribute('aria-label', 'Beeld ontbreekt: ' + shortPath(path));
    box.setAttribute('data-src', shortPath(path));
    var w = parseFloat(img.getAttribute('width'));
    var h = parseFloat(img.getAttribute('height'));
    if (w > 0 && h > 0) box.style.setProperty('--ratio', w + ' / ' + h);
    img.parentNode.insertBefore(box, img);
    img.style.display = 'none';
  }

  function watchImg(img) {
    if (img.dataset.glrPendingReady === '1') return;
    if (!rawPath(img.getAttribute('src') || img.getAttribute('data-src'))) return;
    img.dataset.glrPendingReady = '1';
    if (img.complete && img.getAttribute('src') && img.naturalWidth === 0) markImgPending(img);
    else { var was = img.getAttribute('src'); img.addEventListener('error', function () { if (img.getAttribute('src') === was) markImgPending(img); }); }
  }

  /* reveal kopieert de klassen van de <section> bij het aanmaken naar
     .slide-background; daarom zetten we bg-pending op beide. */
  function applyBgPending(section) {
    var path = section.getAttribute('data-glr-bg-missing');
    if (!path) return;
    section.classList.add('bg-pending');
    var bg = section.slideBackgroundElement;
    if (bg) {
      bg.classList.add('bg-pending');
      bg.setAttribute('data-bg-pending', shortPath(path));
    }
  }

  function watchBackground(section) {
    var path = rawPath(section.getAttribute('data-background-image'));
    if (!path) return;
    if (section.dataset.glrBgProbed !== '1') {
      section.dataset.glrBgProbed = '1';
      var probe = new Image();
      probe.onerror = function () {
        // een trage 404 van een oud pad mag een net gekozen beeld niet als "ontbrekend" markeren
        if (section.getAttribute('data-background-image') !== path) return;
        section.setAttribute('data-glr-bg-missing', path);
        applyBgPending(section);
      };
      probe.src = path;
    }
    applyBgPending(section);
  }

  function initPendingVisuals(scope) {
    var ctx = scope || document;
    Array.prototype.forEach.call(ctx.querySelectorAll('.reveal .slides img'), watchImg);
    Array.prototype.forEach.call(ctx.querySelectorAll('.reveal .slides section[data-background-image]'), watchBackground);
    /* de achtergrondlagen bestaan pas na reveal's ready: nog eens kijken */
    var R = window.Reveal;
    if (R && R.on && !initPendingVisuals.hooked) {
      initPendingVisuals.hooked = true;
      R.on('ready', function () { initPendingVisuals(document); });
    }
  }

  /* ------------------------------------------------------ pdf-export --- */
  /* DeckTape draait met het reveal-subcommando (scripts/lib/pdf-assets.js) en
     zet fragmenten daarmee uit: elke slide staat op één pagina met alle
     klik-inhoud zichtbaar. html.glr-pdf laat de nieuwe bouwstenen daarbij hun
     eindstand tonen (zie "print / pdf" in glr-theme.css). Ook handmatig met
     ?pdf; dan zetten we fragmenten zelf uit, zodat je de pdf-weergave in een
     gewone browser kunt controleren. */
  function initExportMode() {
    if (navigator.webdriver || /[?&]pdf(=|&|$)/.test(location.search)) {
      document.documentElement.classList.add('glr-pdf');
      var R = window.Reveal;
      if (R && R.on && R.configure) {
        R.on('ready', function () { R.configure({ fragments: false }); });
      }
    }
  }
  initExportMode();

  /* ---------------------------------------------------------------- api --- */
  function initAll(scope) {
    var ctx = scope || document;
    Array.prototype.forEach.call(ctx.querySelectorAll('.timer'), initTimer);
    Array.prototype.forEach.call(ctx.querySelectorAll('.harm-wheel'), buildWheel);
    initPendingVisuals(ctx);
  }

  function initAllWithProof(scope) { initAll(scope); initProof(); }
  window.GLRPlugins = { initTimers: initTimer, initWheels: buildWheel, initAll: initAllWithProof, initProof: initProof, initPendingVisuals: initPendingVisuals };

  function boot() { initAll(document); }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
