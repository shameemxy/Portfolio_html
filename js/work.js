/* Renders the seven project sheets from SP.projects into #work-mount. */
(function () {
  var mount = document.getElementById('work-mount');
  var cfg = SP.config;
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }

  function img(o, extra) { return '<img src="' + o.src + '" width="' + o.w + '" height="' + o.h + '" alt="' + esc(o.alt) + '" loading="lazy" decoding="async">' + (extra || ''); }
  function browser(o, inside) {
    return '<div class="tilt"><figure class="browser"><div class="browser__bar" aria-hidden="true"><i></i><i></i><i></i><b></b></div><div class="browser__screen">' + img(o, inside) + '</div></figure></div>';
  }
  function phone(o) { return '<figure class="phone">' + img(o) + '</figure>'; }

  function media(p) {
    var m = p.media;
    if (m.kind === 'browser') {
      var inside = m.motif === 'scan' ? '<i class="motif-scan" aria-hidden="true"></i>' : '';
      var tape = m.motif === 'tape' ? '<div class="motif-tape" aria-hidden="true"><span>' + new Array(5).join('SUSPICIOUS LINK · VERIFY THE SENDER · CHECK BEFORE YOU CLICK · ') + '</span><span>' + new Array(5).join('SUSPICIOUS LINK · VERIFY THE SENDER · CHECK BEFORE YOU CLICK · ') + '</span></div>' : '';
      return tape + browser(m, inside);
    }
    if (m.kind === 'pulse') {
      return '<div class="devices"><div class="phonewrap"><div class="motif-rings" aria-hidden="true"><i></i><i></i><i></i></div>' + phone(m.phone) + '</div>' + browser(m.browser) + '</div>';
    }
    if (m.kind === 'ice') {
      var bars = '', hs = [58, 76, 44, 88, 66, 52, 80, 40, 72, 60, 84, 48];
      for (var i = 0; i < hs.length; i++) bars += '<i style="--h:' + hs[i] + '%;--d:' + (i * 0.3).toFixed(1) + 's"></i>';
      return '<div class="motif-bars" aria-hidden="true">' + bars + '</div>' + phone(m.phone);
    }
    var lines = [64, 42, 78, 30, 56, 70], rows = '';
    for (var j = 0; j < lines.length; j++) rows += '<i style="width:' + lines[j] + '%;--d:' + (j * 0.5).toFixed(1) + 's"></i>';
    return '<div class="placeholder" role="img" aria-label="Placeholder for Jamb screenshots, which have not been supplied yet"><p class="mono">Placeholder · real Jamb screenshots to be supplied</p>' + rows + '</div>';
  }

  function links(p) {
    var out = '', repo = cfg.repos[p.id] || cfg.profile, live = cfg.liveUrls[p.id];
    if (live) out += '<a class="btn btn--solid" href="' + esc(live) + '" target="_blank" rel="noopener" data-cursor="open">Live project</a>';
    out += '<a class="btn ' + (live ? 'btn--line' : 'btn--solid') + '" href="' + esc(repo) + '" target="_blank" rel="noopener" data-cursor="open">GitHub</a>';
    return out;
  }

  function motifText(p) {
    if (p.motif === 'ecg') return '<svg class="motif-ecg" viewBox="0 0 440 44" aria-hidden="true"><path pathLength="100" d="M0 22H120L134 22L146 6L160 40L172 14L182 22H300L314 22L326 8L340 38L352 18L362 22H440" fill="none" stroke="currentColor" style="color:var(--p-mono)" stroke-width="2" stroke-linejoin="round"/></svg>';
    if (p.motif === 'steps') return '<div class="motif-steps" aria-hidden="true"><div class="track"><i class="fill"></i><i class="node n1"></i><i class="node n2"></i><i class="node n3"></i></div><ol class="mono"><li>Submitted</li><li>Assigned</li><li>Resolved</li></ol></div>';
    return '';
  }

  var frag = document.createDocumentFragment();
  SP.projects.forEach(function (p, i) {
    var e = p.env, sec = document.createElement('section');
    sec.className = 'sheet project project--' + p.id;
    sec.id = i === 0 ? 'work' : p.id;
    sec.setAttribute('aria-labelledby', p.id + '-title');
    sec.setAttribute('data-section', p.name);
    sec.style.cssText = '--p-bg:' + e.bg + ';--p-ink:' + e.ink + ';--p-acc:' + e.acc + ';--p-soft:' + e.soft + ';--p-mono:' + e.mono + ';--p-btn:' + e.btn + ';--p-btn-ink:' + e.btnInk;
    var gridMotif = p.motif === 'grid' ? '<div class="motif-grid" aria-hidden="true">' + (function () { var s = ''; for (var k = 0; k < 14; k++) s += '<i style="--d:' + (k * 0.35).toFixed(2) + 's"></i>'; return s; })() + '</div>' : '';
    sec.innerHTML =
      '<div class="sheet__inner project__inner">' +
        '<div class="project__text">' +
          '<h2 class="project__name" id="' + p.id + '-title">' + esc(p.name) + '</h2>' +
          '<p class="project__line">' + esc(p.line) + '</p>' +
          '<p class="project__desc">' + esc(p.desc) + '</p>' +
          '<ul class="project__stack" aria-label="Technologies">' + p.stack.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>' +
          '<div class="project__links ' + (gridMotif ? 'project__links--with-motif' : '') + '">' + links(p) + gridMotif + '</div>' +
          motifText(p) +
        '</div>' +
        '<div class="project__media">' + media(p) + '</div>' +
      '</div>';
    frag.appendChild(sec);
  });
  mount.replaceWith(frag);
})();
