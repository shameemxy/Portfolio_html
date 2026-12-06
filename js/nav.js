/* Navigation: hide on scroll down, return on scroll up, active section, smooth anchors, mobile menu. */
(function () {
  var nav = document.getElementById('nav');
  var burger = document.getElementById('burger');
  var menu = document.getElementById('menu');
  var links = Array.prototype.slice.call(document.querySelectorAll('[data-nav]'));
  var lastY = window.pageYOffset;

  function setMenu(open) {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', String(!open));
    if (open) menu.removeAttribute('inert'); else menu.setAttribute('inert', '');
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (open) nav.classList.remove('is-hidden');
  }
  burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('is-open')) { setMenu(false); burger.focus(); } });

  function onScroll() {
    var y = window.pageYOffset;
    if (!menu.classList.contains('is-open')) {
      if (y > lastY + 6 && y > 140) nav.classList.add('is-hidden');
      else if (y < lastY - 6 || y < 80) nav.classList.remove('is-hidden');
    }
    lastY = y;
    markActive(y);
  }

  var keyed = null;
  function sections() {
    if (keyed) return keyed;
    keyed = [];
    document.querySelectorAll('main .sheet').forEach(function (s) {
      var key = s.classList.contains('project') ? 'work' : s.id;
      keyed.push({ el: s, key: key });
    });
    return keyed;
  }
  function markActive(y) {
    var probe = y + window.innerHeight * 0.4, current = null;
    sections().forEach(function (s) { if (SP.flowTop(s.el) <= probe) current = s.key; });
    links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('data-nav') === current); });
  }

  /* Smooth anchor navigation that understands pinned sections. */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href').slice(1);
    var target = id ? document.getElementById(id) : document.getElementById('top');
    if (!target) return;
    e.preventDefault();
    if (menu.classList.contains('is-open')) setMenu(false);
    SP.scrollToEl(target);
    try { history.replaceState(null, '', '#' + id); } catch (err) {}
  });

  SP.scrollToEl = function (el) {
    var top = Math.max(0, SP.flowTop(el));
    window.scrollTo({ top: top, behavior: SP.reduced.matches ? 'auto' : 'smooth' });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('load', function () { keyed = null; onScroll(); });
})();
