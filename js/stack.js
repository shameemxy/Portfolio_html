/* Stacked pages, driven by scroll progress.
   Every section is pinned in place while the next one rises over it. The incoming section's
   two upper corners flatten as it lands; the outgoing page scales back and darkens.
   A section taller than the viewport is pinned only once its bottom edge is reached, so its
   full content is always readable. Nothing is fixed: sections keep their normal flow height. */
(function () {
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  var ctx = null;

  function radius() { return Math.min(56, Math.max(28, window.innerWidth * 0.04)); }

  function build() {
    if (ctx) { ctx.revert(); ctx = null; }
    document.querySelectorAll('.sheet__shade').forEach(function (n) { n.remove(); });
    if (!SP.desktop.matches || SP.reduced.matches) return;

    ctx = gsap.context(function () {
      var sheets = gsap.utils.toArray('main .sheet');
      sheets.forEach(function (s, i) {
        s.style.zIndex = String(i + 1);
        var isLast = i === sheets.length - 1;

        if (!isLast) {
          ScrollTrigger.create({
            trigger: s,
            start: function () { return s.offsetHeight > window.innerHeight + 2 ? 'bottom bottom' : 'top top'; },
            end: function () { return '+=' + window.innerHeight; },
            pin: true, pinSpacing: false, anticipatePin: 0, invalidateOnRefresh: true
          });
        }

        if (i > 0) {
          var prev = sheets[i - 1];
          var inner = prev.querySelector('.sheet__inner');
          var shade = document.createElement('i'); shade.className = 'sheet__shade'; shade.setAttribute('aria-hidden', 'true'); prev.appendChild(shade);
          var range = { trigger: s, start: 'top bottom', end: 'top top', scrub: true, invalidateOnRefresh: true };

          gsap.fromTo(s, { borderTopLeftRadius: radius, borderTopRightRadius: radius }, { borderTopLeftRadius: 0, borderTopRightRadius: 0, ease: 'none', scrollTrigger: range });
          gsap.fromTo(inner, { scale: 1 }, { scale: 0.955, transformOrigin: '50% 0%', ease: 'none', scrollTrigger: range });
          gsap.fromTo(shade, { opacity: 0 }, { opacity: 0.5, ease: 'none', scrollTrigger: range });
        }
      });
    });
    ScrollTrigger.refresh();
  }

  build();
  SP.desktop.addEventListener && SP.desktop.addEventListener('change', build);
  SP.reduced.addEventListener && SP.reduced.addEventListener('change', build);
  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
  SP.refreshStack = function () { ScrollTrigger.refresh(); };
})();
