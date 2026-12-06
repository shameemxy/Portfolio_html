/* Final wiring once everything has loaded. */
(function () {
  window.addEventListener('load', function () {
    if (window.ScrollTrigger) ScrollTrigger.refresh();
    if (location.hash && document.getElementById(location.hash.slice(1))) {
      var el = document.getElementById(location.hash.slice(1));
      setTimeout(function () { window.scrollTo(0, SP.flowTop(el)); }, 60);
    }
  });
})();
