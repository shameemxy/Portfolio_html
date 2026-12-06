/* Page ruler with a paper plane. The plane rides scroll progress down the rail, banks with
   scroll speed, and points up when you scroll back. Ticks are real section stops. */
(function () {
  var ruler = document.getElementById('ruler');
  var rail = document.getElementById('ruler-rail');
  var plane = document.getElementById('ruler-plane');
  var STOPS = [['Home', 'top'], ['Work', 'work'], ['About', 'about'], ['Wins', 'achievements'], ['Skills', 'skills'], ['Résumé', 'resume'], ['Contact', 'contact'], ['Footer', 'footer']];
  var ticks = [], stops = [], maxScroll = 1, railH = 1;
  var lastY = window.pageYOffset, vel = 0, angle = 90, dir = 1;

  function build() {
    rail.querySelectorAll('.tick').forEach(function (n) { n.remove(); });
    ticks = []; stops = [];
    maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    railH = rail.clientHeight;
    STOPS.forEach(function (s) {
      var el = document.getElementById(s[1]); if (!el) return;
      var at = Math.min(SP.flowTop(el), maxScroll);
      var b = document.createElement('button'); b.type = 'button'; b.className = 'tick';
      b.style.top = (at / maxScroll * 100) + '%';
      b.setAttribute('aria-label', 'Go to ' + s[0]);
      b.innerHTML = '<span class="tick__label">' + s[0] + '</span>';
      b.addEventListener('click', function () { SP.scrollToEl(el); });
      rail.appendChild(b); ticks.push(b); stops.push(at);
    });
  }

  function frame() {
    var y = window.pageYOffset, dy = y - lastY; lastY = y;
    vel += (dy - vel) * 0.18;
    if (Math.abs(dy) > 0.5) dir = dy > 0 ? 1 : -1;
    var p = Math.min(1, Math.max(0, y / maxScroll));
    var bank = Math.max(-28, Math.min(28, vel * 1.4));
    var target = (dir > 0 ? 90 : -90) + (dir > 0 ? bank : -bank);
    angle += (target - angle) * 0.14;
    var sway = Math.sin(p * 26) * 5;
    plane.style.transform = 'translate(' + (-13 + sway) + 'px,' + (rail.offsetTop + p * railH - 8.5) + 'px) rotate(' + angle.toFixed(1) + 'deg)';
    var active = 0; stops.forEach(function (s, i) { if (s <= y + window.innerHeight * 0.4) active = i; });
    ticks.forEach(function (t, i) { t.classList.toggle('is-active', i === active); });
    requestAnimationFrame(frame);
  }

  function init() { build(); }
  window.addEventListener('load', init);
  window.addEventListener('resize', init);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(init);
  init();
  if (SP.reduced.matches) { plane.style.transition = 'none'; }
  requestAnimationFrame(frame);
})();
