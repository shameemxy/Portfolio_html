/* About: key phrases get underlined as they come into view. */
(function () {
  var marks = document.querySelectorAll('.u');
  if (!('IntersectionObserver' in window)) { marks.forEach(function (m) { m.classList.add('is-in'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { threshold: 0.9 });
  marks.forEach(function (m) { io.observe(m); });
})();
