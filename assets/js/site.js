(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function countUp(el) {
    var to = parseInt(el.getAttribute('data-to'), 10);
    if (reduce || !to) { el.textContent = to; return; }
    var start = null, dur = 1800;
    el.textContent = '0';
    function tick(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / dur, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  var items = document.querySelectorAll('.rv');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      el.classList.add('in');
      el.querySelectorAll('.count').forEach(countUp);
      io.unobserve(el);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
  items.forEach(function (el) { io.observe(el); });
})();

(function () {
  var tk = document.querySelector('.tk');
  if (!tk) return;
  var track = tk.querySelector('.tk-track');
  var mobile = window.matchMedia('(max-width: 720px)');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var speed = 0.035; // pixels per millisecond
  var pos = 0, last = 0, hover = false, focus = false, drag = null, moved = false;

  function half() { return track.scrollWidth / 2; }
  function wrap() { var h = half(); if (h <= 0) return; while (pos >= h) pos -= h; while (pos < 0) pos += h; }
  function paint() { track.style.transform = 'translate3d(' + (-pos) + 'px,0,0)'; }

  function tick(t) {
    if (!last) last = t;
    var dt = Math.min(t - last, 64);
    last = t;
    if (!mobile.matches) {
      if (!reduce && !hover && !focus && !drag && !document.hidden) pos += speed * dt;
      wrap(); paint();
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  tk.addEventListener('mouseenter', function () { hover = true; });
  tk.addEventListener('mouseleave', function () { hover = false; });
  tk.addEventListener('focusin', function (e) {
    focus = true;
    var card = e.target.closest && e.target.closest('.tk-card');
    if (card && !mobile.matches) { pos = card.offsetLeft - 24; wrap(); paint(); }
  });
  tk.addEventListener('focusout', function () { focus = false; });

  tk.addEventListener('pointerdown', function (e) {
    if (mobile.matches || e.pointerType !== 'mouse' || e.button !== 0) return;
    drag = { x: e.clientX, start: pos }; moved = false;
  });
  window.addEventListener('pointermove', function (e) {
    if (!drag) return;
    var dx = e.clientX - drag.x;
    if (Math.abs(dx) > 4) { moved = true; tk.classList.add('drag'); }
    pos = drag.start - dx; wrap(); paint();
  });
  window.addEventListener('pointerup', function () {
    if (!drag) return;
    drag = null;
    setTimeout(function () { tk.classList.remove('drag'); }, 0);
  });
  tk.addEventListener('click', function (e) { if (moved) { e.preventDefault(); moved = false; } }, true);
  tk.addEventListener('wheel', function (e) {
    if (mobile.matches || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault(); pos += e.deltaX; wrap(); paint();
  }, { passive: false });
  mobile.addEventListener('change', function () { track.style.transform = ''; pos = 0; });
})();
