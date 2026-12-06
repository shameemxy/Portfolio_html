/* Footer: live Mangaluru time, back-to-top, and a still plane when motion is reduced. */
(function () {
  var clock = document.getElementById('clock');
  function tick() {
    try { clock.textContent = new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false }); } catch (e) {}
  }
  tick(); setInterval(tick, 20000);

  document.getElementById('to-top').addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: SP.reduced.matches ? 'auto' : 'smooth' });
  });

  if (SP.reduced.matches) {
    var g = document.getElementById('flight-plane');
    var anim = g && g.querySelector('animateMotion');
    if (anim) { anim.remove(); g.setAttribute('transform', 'translate(1150 150)'); }
  }
})();
