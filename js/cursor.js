/* Cursor: a diamond and a ring. The ring takes on a label over links and projects,
   contracts on press, and steps aside over form fields. Pointer devices only. */
(function () {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  var el = document.getElementById('cursor');
  var dot = el.querySelector('.cursor__dot'), ring = el.querySelector('.cursor__ring'), label = el.querySelector('.cursor__label');
  document.documentElement.classList.add('has-cursor');
  var x = -100, y = -100, rx = -100, ry = -100, raf = 0, shown = false;
  var LABELS = { view: 'View', open: 'Open' };

  function frame() {
    var k = SP.reduced.matches ? 1 : 0.22;
    rx += (x - rx) * k; ry += (y - ry) * k;
    dot.style.transform = 'translate(' + x + 'px,' + y + 'px) rotate(45deg)';
    ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px)';
    raf = (Math.abs(x - rx) > 0.1 || Math.abs(y - ry) > 0.1) ? requestAnimationFrame(frame) : 0;
  }
  function kick() { if (!raf) raf = requestAnimationFrame(frame); }

  window.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    x = e.clientX; y = e.clientY;
    if (!shown) { rx = x; ry = y; shown = true; el.classList.remove('is-hidden'); }
    var t = e.target.closest ? e.target.closest('[data-cursor], a, button, input, textarea, label, select') : null;
    var kind = t && t.getAttribute && t.getAttribute('data-cursor');
    var isField = t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
    el.classList.toggle('is-text', !!isField);
    el.classList.toggle('is-view', kind === 'view');
    el.classList.toggle('is-open', kind === 'open');
    el.classList.toggle('is-link', !!t && !kind && !isField);
    if (kind) label.textContent = LABELS[kind] || '';
    kick();
  }, { passive: true });
  window.addEventListener('pointerdown', function () { el.classList.add('is-down'); });
  window.addEventListener('pointerup', function () { el.classList.remove('is-down'); });
  document.addEventListener('pointerleave', function () { el.classList.add('is-hidden'); shown = false; });
  el.classList.add('is-hidden');
})();
