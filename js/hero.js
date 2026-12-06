/* Hero: a GPU liquid (domain-warped noise, contour lines, lit surface) that swells under the
   pointer, plus the inspector lens. Falls back to a static SVG pool without WebGL2, under
   reduced motion, or when the hero is off-screen. */
(function () {
  var hero = document.getElementById('top');
  var inner = hero.querySelector('.hero__inner');
  var canvas = document.getElementById('liquid');
  var lens = document.getElementById('lens');
  var ring = document.getElementById('lens-ring');
  var readout = document.getElementById('lens-readout');
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  var VERT = '#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  var FRAG = [
    '#version 300 es', 'precision highp float;',
    'uniform vec2 uRes;uniform float uT;uniform vec2 uM;uniform float uMs;out vec4 o;',
    'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
    'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}',
    'float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}',
    'float field(vec2 p){',
    ' vec2 q=p*1.35;float t=uT*.06;',
    ' vec2 w=vec2(fbm(q+vec2(0.,t)),fbm(q+vec2(5.2,1.3)-t));',
    ' float f=fbm(q+w*1.6+t);',
    ' vec2 c=vec2(.42,-.2)*vec2(uRes.x/uRes.y,1.);vec2 e=(p-c)*vec2(.9,1.1);',
    ' float pool=exp(-dot(e,e)*1.7);',
    ' vec2 d=p-uM;float bump=uMs*.26*exp(-dot(d,d)*7.);',
    ' return f*.5+pool*.66+bump;}',
    'void main(){',
    ' vec2 uv=gl_FragCoord.xy/uRes;vec2 p=(uv-.5)*vec2(uRes.x/uRes.y,1.);',
    ' float F=field(p);vec2 e=vec2(.005,0.);',
    ' vec2 g=vec2(field(p+e.xy)-field(p-e.xy),field(p+e.yx)-field(p-e.yx));',
    ' float body=smoothstep(.6,.612,F);',
    ' vec3 bg=vec3(.067,.071,.086);',
    ' float lv=F*18.;float aa=fwidth(lv);float c=abs(fract(lv)-.5);',
    ' float line=smoothstep(.5-1.6*aa,.5,c);',
    ' float la=line*.2*smoothstep(.12,.55,F)*(1.-body);',
    ' vec3 N=normalize(vec3(-g*14.,1.));vec3 L=normalize(vec3(-.5,.6,.75));',
    ' float dif=clamp(dot(N,L),0.,1.);float depth=smoothstep(.6,.98,F);',
    ' vec3 base=mix(vec3(.15,.27,.71),vec3(.37,.5,.95),depth);',
    ' vec3 col=mix(bg,base*(.62+.7*dif),body);',
    ' col+=vec3(.75,.82,1.)*pow(clamp(dot(reflect(-L,N),vec3(0.,0.,1.)),0.,1.),28.)*.5*body;',
    ' col+=vec3(.55,.65,1.)*.3*body*(1.-smoothstep(.612,.66,F));',
    ' col+=vec3(.94,.93,.91)*la;',
    ' col*=1.-.35*dot(uv-.5,uv-.5)*1.4;',
    ' col+=(h(gl_FragCoord.xy)-.5)/255.;',
    ' o=vec4(col,1.);}'
  ].join('\n');

  var gl, prog, uRes, uT, uM, uMs, running = false, visible = true, raf = 0, t0 = performance.now();
  var mx = 0.7, my = 0.35, tx = 0.7, ty = 0.35, strength = 0, tStrength = 0;
  var lensR = 0, lensTarget = 0, lx = 0, ly = 0, ltx = 0, lty = 0, inside = false;

  function fallback() { hero.classList.add('hero--static'); }

  function initGL() {
    if (SP.reduced.matches) return fallback();
    gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) return fallback();
    function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; } return s; }
    var v = sh(gl.VERTEX_SHADER, VERT), f = sh(gl.FRAGMENT_SHADER, FRAG);
    if (!v || !f) return fallback();
    prog = gl.createProgram(); gl.attachShader(prog, v); gl.attachShader(prog, f); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return fallback();
    gl.useProgram(prog);
    var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    uRes = gl.getUniformLocation(prog, 'uRes'); uT = gl.getUniformLocation(prog, 'uT'); uM = gl.getUniformLocation(prog, 'uM'); uMs = gl.getUniformLocation(prog, 'uMs');
    resize(); start();
  }

  function resize() {
    if (!gl) return;
    var r = inner.getBoundingClientRect();
    var coarse = !fine;
    var scale = Math.min(window.devicePixelRatio || 1, 1.5) * (coarse ? 0.45 : 0.7);
    canvas.width = Math.max(2, Math.round(r.width * scale)); canvas.height = Math.max(2, Math.round(r.height * scale));
    gl.viewport(0, 0, canvas.width, canvas.height);
    if (!running) draw(0);
  }

  function draw(now) {
    if (!gl) return;
    var aspect = canvas.width / canvas.height;
    mx += (tx - mx) * 0.08; my += (ty - my) * 0.08; strength += (tStrength - strength) * 0.06;
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uT, (now - t0) / 1000);
    gl.uniform2f(uM, (mx - 0.5) * aspect, my - 0.5);
    gl.uniform1f(uMs, strength);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function lensFrame() {
    lx += (ltx - lx) * 0.22; ly += (lty - ly) * 0.22; lensR += (lensTarget - lensR) * 0.16;
    lens.style.setProperty('--lx', lx.toFixed(1) + 'px'); lens.style.setProperty('--ly', ly.toFixed(1) + 'px'); lens.style.setProperty('--lr', Math.max(0, lensR).toFixed(1) + 'px');
    ring.style.transform = 'translate(' + lx.toFixed(1) + 'px,' + ly.toFixed(1) + 'px) scale(' + (lensR / 130).toFixed(3) + ')';
    readout.textContent = 'X ' + Math.round(lx) + ' · Y ' + Math.round(ly);
  }

  function loop(now) {
    if (!running) return;
    draw(now);
    if (fine) lensFrame();
    raf = requestAnimationFrame(loop);
  }
  function start() { if (running || !gl || !visible || document.hidden) return; running = true; raf = requestAnimationFrame(loop); }
  function stop() { running = false; cancelAnimationFrame(raf); }

  /* Pointer: liquid swells under it; the lens opens around it. */
  if (fine) {
    var DOWNSHIFT = 130;
    ring.parentNode; /* ring is a sibling inside .hero__inner */
    inner.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      var r = inner.getBoundingClientRect();
      var x = e.clientX - r.left, y = e.clientY - r.top;
      tx = x / r.width; ty = 1 - y / r.height; tStrength = 1;
      ltx = x; lty = y;
      if (!inside) { lx = x; ly = y; inside = true; ring.classList.add('is-on'); }
      lensTarget = DOWNSHIFT;
      if (!SP.reduced.matches && gl && !running) start();
    });
    inner.addEventListener('pointerleave', function () { tStrength = 0; lensTarget = 0; inside = false; ring.classList.remove('is-on'); });
    inner.addEventListener('pointerdown', function () { lensTarget = 170; });
    inner.addEventListener('pointerup', function () { lensTarget = inside ? 130 : 0; });
    /* Lens stays out of the way of the buttons. */
    var foot = hero.querySelector('.hero__foot');
    foot.addEventListener('pointerenter', function () { lensTarget = 0; });
    foot.addEventListener('pointerleave', function () { if (inside) lensTarget = 130; });
    if (SP.reduced.matches) { lens.style.display = 'none'; ring.style.display = 'none'; }
  }

  new IntersectionObserver(function (en) { visible = en[0].isIntersecting; if (visible) start(); else stop(); }, { threshold: 0 }).observe(hero);
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else start(); });
  window.addEventListener('resize', resize);
  if (window.ResizeObserver) new ResizeObserver(resize).observe(inner);
  SP.reduced.addEventListener && SP.reduced.addEventListener('change', function () { if (SP.reduced.matches) { stop(); fallback(); } });

  initGL();
})();
