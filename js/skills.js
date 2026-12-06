/* Skills patch bay: choose a category, a cable plugs into the rack and its technologies light up. */
(function () {
  var catsEl = document.getElementById('skills-cats');
  var rack = document.getElementById('skills-rack');
  var rig = document.getElementById('rig');
  var cable = document.getElementById('skills-cable');
  if (!catsEl || !SP.skills) return;
  var path = cable.querySelector('path'), dots = cable.querySelectorAll('circle');
  var buttons = [], rows = [], sel = 0;
  var NS = 'http://www.w3.org/2000/svg';

  SP.skills.forEach(function (g, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'cat'; b.textContent = g.name;
    b.addEventListener('click', function () { select(i); });
    catsEl.appendChild(b); buttons.push(b);

    var row = document.createElement('div'); row.className = 'rack__row'; row.setAttribute('role', 'list'); row.setAttribute('aria-label', g.name);
    g.items.forEach(function (it) {
      var p = document.createElement('div'); p.className = 'plate'; p.setAttribute('role', 'listitem');
      var svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('aria-hidden', 'true');
      var d = document.createElementNS(NS, 'path'); d.setAttribute('d', it.path); svg.appendChild(d);
      var lab = document.createElement('span'); lab.textContent = it.name;
      p.appendChild(svg); p.appendChild(lab); row.appendChild(p);
    });
    rack.appendChild(row); rows.push(row);
  });

  function drawCable() {
    if (!SP.desktop.matches || window.innerWidth <= 900) return;
    var R = rig.getBoundingClientRect(), C = catsEl.getBoundingClientRect(), K = rack.getBoundingClientRect();
    var b = buttons[sel].getBoundingClientRect(), r = rows[sel].getBoundingClientRect();
    var x0 = C.right - R.left, y0 = b.top + b.height / 2 - R.top;
    var x1 = K.left - R.left, y1 = r.top + 60 - R.top;
    var mid = (x1 - x0) / 2;
    var dstr = 'M ' + x0 + ' ' + y0 + ' C ' + (x0 + mid) + ' ' + y0 + ', ' + (x1 - mid) + ' ' + y1 + ', ' + x1 + ' ' + y1;
    path.setAttribute('d', dstr); path.style.d = 'path("' + dstr + '")';
    dots[0].setAttribute('cx', x0); dots[0].setAttribute('cy', y0); dots[1].setAttribute('cx', x1); dots[1].setAttribute('cy', y1);
  }

  function select(i) {
    sel = i;
    buttons.forEach(function (b, j) { b.setAttribute('aria-pressed', String(j === i)); });
    rows.forEach(function (row, j) { row.querySelectorAll('.plate').forEach(function (p) { p.classList.toggle('is-lit', j === i); }); });
    drawCable();
  }

  select(0);
  window.addEventListener('resize', drawCable);
  window.addEventListener('load', drawCable);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawCable);
  if (window.ResizeObserver) new ResizeObserver(drawCable).observe(rig);
})();
