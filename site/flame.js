/* Lampertown living flame
 * One shared WebGL shader draws a smooth, ever-changing oil-lamp flame into every
 * lamp on the page. Any element with class "flame" (or a data-lampflame attribute)
 * gets a flame drawn inside its box: the flame stands on the box's bottom tenth and
 * fills about two-thirds of its height, like the old painted flame frames.
 *
 * Options, as data attributes on the element:
 *   data-flame-h     flame height as a share of the box (default .7)
 *   data-flame-w     flame width as a share of the box width (default .3)
 *   data-flame-base  where the flame sits, from the box's bottom (default .1)
 *   data-flame-calm  0..1, how still the flame is (default 0; 1 = gentle candle)
 *
 * If WebGL is missing, nothing changes: the page's own frame swapping keeps working.
 * Elements that are upgraded get the class "gl" and the CSS variable --fl (0..1),
 * the live flicker, which the page uses to breathe each lamp's glow in step.
 */
(function () {
  'use strict';
  if (window.LampFlame) return;

  const VS = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
  const FS = `precision mediump float;
varying vec2 v;
uniform float uT,uSeed,uAspect,uH,uW,uBase,uSway,uLift,uCalm;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x),u.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*noise(p);p=p*2.07+vec2(1.7,9.2);a*=.5;}return s;}
void main(){
 float t=uT+uSeed*37.;
 float H=uH*uLift;
 float y=(v.y-uBase)/H;                       /* 0 at the wick, 1 at the tip */
 float yy=clamp(y,0.,1.);
 float x=(v.x-.5)*uAspect/H;                  /* across, in flame heights */
 float turb=1.-uCalm*.65;
 /* the whole flame leans and sways, more at the top */
 x-=uSway*yy*yy*1.15;
 /* rising turbulence licks the sides */
 float n=fbm(vec2(x*7.+uSeed*3.,y*2.6-t*2.9));
 float n2=noise(vec2(x*16.,y*6.-t*5.3));
 x+=((n-.5)*.16+(n2-.5)*.05)*pow(yy,1.35)*turb;
 /* teardrop: round belly low, long taper to a point */
 float W=uW*.5*uAspect/H;
 float w=W*pow(yy,.36)*pow(1.-yy,1.25)/.385;
 w=max(w,1e-4);
 float d=abs(x)/w;
 /* soft body, tips torn by noise so the top flickers apart */
 float e=fbm(vec2(x*11.,y*4.2-t*4.1+uSeed));
 float top=1.-smoothstep(.72,1.02,y+(e-.5)*.34*turb);
 float bottom=smoothstep(-.05,.035,y);
 float body=(1.-smoothstep(.45,1.,d))*top*bottom;
 /* round the base below the wick */
 float under=y<0.?exp(-(x*x)/(W*W*.08)-y*y*900.):0.;
 body=max(body,under*.6);
 /* bright core, low and narrow */
 float core=(1.-smoothstep(0.,.7,d))*(1.-smoothstep(.1,.62,y))*bottom;
 float inner=(1.-smoothstep(.1,.95,d))*(1.-smoothstep(.35,1.,y));
 vec3 deep=vec3(.93,.27,.04), orange=vec3(1.,.5,.08), gold=vec3(1.,.8,.3), hot=vec3(1.,.97,.86);
 vec3 c=mix(deep,orange,smoothstep(0.,.3,body));
 c=mix(c,gold,inner);
 c=mix(c,hot,core);
 c=mix(c,deep,smoothstep(.62,1.,y)*.55*(1.-core));
 /* the blue foot of an oil flame */
 float blue=(1.-smoothstep(.0,.13,y))*smoothstep(.25,.95,d)*bottom;
 c=mix(c,vec3(.32,.48,1.),blue*.85);
 float a=body*(1.-blue*.35);
 /* a faint warm bloom hugging the flame */
 float bloom=exp(-d*d*.9)*(1.-smoothstep(.0,1.15,y))*smoothstep(-.25,.1,y)*.22;
 a=clamp(a+bloom*(1.-a),0.,1.);
 c=mix(vec3(1.,.6,.18),c,body/(a+1e-4));
 gl_FragColor=vec4(c*a,a);
}`;

  // smooth 1D value noise for the JS-side flicker (height, lean, glow)
  const R = [];
  for (let i = 0; i < 256; i++) R.push(Math.random());
  const n1 = x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return R[i & 255] * (1 - u) + R[(i + 1) & 255] * u; };

  let gl = null, glc = null, prog = null, U = {};
  function initGL() {
    glc = document.createElement('canvas');
    glc.width = 1024; glc.height = 1024;
    const o = {premultipliedAlpha: true, alpha: true, antialias: false, preserveDrawingBuffer: true, depth: false, stencil: false};
    gl = glc.getContext('webgl', o) || glc.getContext('experimental-webgl', o);
    if (!gl) return false;
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
    try {
      prog = gl.createProgram();
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
      gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link');
    } catch (e) { console.warn('LampFlame: shader failed', e); gl = null; return false; }
    gl.useProgram(prog);
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    ['uT', 'uSeed', 'uAspect', 'uH', 'uW', 'uBase', 'uSway', 'uLift', 'uCalm'].forEach(k => U[k] = gl.getUniformLocation(prog, k));
    gl.clearColor(0, 0, 0, 0);
    glc.addEventListener('webglcontextlost', e => { e.preventDefault(); gl = null; });
    return true;
  }

  const flames = new Set();
  const RM = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : {matches: false};
  const num = (el, k, d) => { const s = el.getAttribute('data-flame-' + k); const v = parseFloat(s); return s != null && !isNaN(v) ? v : d; };

  function add(el) {
    if (!el || el.__lampFlame) return el && el.__lampFlame;
    if (!gl) return null;
    const cv = document.createElement('canvas');
    cv.className = 'lfcv';
    cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;display:block';
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    el.appendChild(cv);
    el.classList.add('gl');
    const f = {el, cv, ctx: cv.getContext('2d'), seed: Math.random() * 10, w: 0, h: 0,
      o: {h: num(el, 'h', .7), w: num(el, 'w', .34), base: num(el, 'base', .1), calm: num(el, 'calm', 0)}};
    el.__lampFlame = f;
    flames.add(f);
    kick();
    return f;
  }

  // a flame that lives only on a canvas (for WebGL scenes that use it as a texture).
  // Call the returned touch() every frame the canvas is in use; onDraw runs after each redraw.
  function canvas(w, h, opts) {
    if (!gl) return null;
    const cv = document.createElement('canvas');
    cv.width = w; cv.height = h;
    const o = Object.assign({h: .7, w: .34, base: .1, calm: 0}, opts || {});
    const f = {el: null, cv, ctx: cv.getContext('2d'), seed: Math.random() * 10, w, h, o, used: 0, onDraw: o.onDraw || null};
    flames.add(f);
    return {canvas: cv, touch() { f.used = performance.now(); kick(); }, set onDraw(fn) { f.onDraw = fn; }};
  }

  function scan(root) {
    if (!gl) return;
    (root || document).querySelectorAll('.flame:not(.gl),[data-lampflame]:not(.gl)').forEach(add);
  }

  function visible(el) {
    if (!el.isConnected || !el.getClientRects().length) return null;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return null;
    if (r.bottom < -50 || r.top > innerHeight + 50 || r.right < -50 || r.left > innerWidth + 50) return null;
    if (getComputedStyle(el).visibility === 'hidden') return null;
    return r;
  }

  let raf = 0, last = 0;
  function kick() { if (!raf) raf = requestAnimationFrame(frame); }
  // Every frame: pack all visible flames side by side into the one GL canvas (an atlas), draw them all,
  // then copy each piece to its own 2D canvas. One GPU snapshot per frame, however many lamps are lit.
  const AW = 1024, AH = 1024;
  function frame(now) {
    raf = 0;
    if (!gl) return;
    if (document.hidden) return; // resumes on visibilitychange
    const still = RM.matches;
    const t = still ? 3.0 : now / 1000;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let any = false;
    const jobs = [];
    flames.forEach(f => {
      let w, h, aspect;
      if (f.el) {
        if (!f.el.isConnected) { flames.delete(f); return; }
        const r = visible(f.el);
        if (!r) return;
        w = Math.max(8, Math.min(256, Math.round(r.width * dpr)));
        h = Math.max(12, Math.min(384, Math.round(r.height * dpr)));
        aspect = r.width / r.height;
        if (f.w !== w || f.h !== h) { f.cv.width = f.w = w; f.cv.height = f.h = h; f.drawn = false; }
      } else {
        // a canvas-only flame (e.g. a 3D sprite texture): drawn while its owner keeps touching it
        if (now - f.used > 600) return;
        w = f.w; h = f.h; aspect = w / h;
      }
      any = true;
      if (still && f.drawn) return;
      jobs.push({f, w, h, aspect});
    });
    if (jobs.length) {
      if (glc.width !== AW) { glc.width = AW; glc.height = AH; }
      gl.viewport(0, 0, AW, AH);
      gl.clear(gl.COLOR_BUFFER_BIT);
      let x = 0, y = 0, row = 0;
      const placed = [];
      for (const j of jobs) {
        if (x + j.w > AW) { x = 0; y += row; row = 0; }
        if (y + j.h > AH) break; // the rest wait for the next frame
        j.x = x; j.y = y; x += j.w + 2; row = Math.max(row, j.h + 2);
        const f = j.f, s = f.seed * 13.7, o = f.o, calm = o.calm, amp = 1 - calm * .6;
        const lift = 1 + ((n1(t * 2.1 + s) - .5) * .16 + (n1(t * 6.3 + s + 50) - .5) * .06) * amp;
        const sway = ((n1(t * .9 + s + 100) - .5) * .16 + (n1(t * 2.7 + s + 150) - .5) * .07) * amp;
        j.glow = .72 + (lift - .92) * 1.6 + (n1(t * 9 + s) - .5) * .12 * amp;
        gl.viewport(j.x, AH - j.y - j.h, j.w, j.h);
        gl.uniform1f(U.uT, t * (1 - calm * .35));
        gl.uniform1f(U.uSeed, f.seed);
        gl.uniform1f(U.uAspect, j.aspect);
        gl.uniform1f(U.uH, o.h);
        gl.uniform1f(U.uW, o.w);
        gl.uniform1f(U.uBase, o.base);
        gl.uniform1f(U.uSway, sway);
        gl.uniform1f(U.uLift, lift);
        gl.uniform1f(U.uCalm, calm);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        placed.push(j);
      }
      for (const j of placed) {
        const f = j.f;
        f.ctx.clearRect(0, 0, j.w, j.h);
        f.ctx.drawImage(glc, j.x, j.y, j.w, j.h, 0, 0, j.w, j.h);
        if (f.onDraw) f.onDraw();
        if (f.el) f.el.style.setProperty('--fl', j.glow.toFixed(3));
        f.drawn = true;
      }
    }
    if (still) return;
    // keep running while flames exist; idle cheaply when none are on screen
    if (flames.size) { if (any) raf = requestAnimationFrame(frame); else setTimeout(kick, 400); }
  }


  if (!initGL()) { window.LampFlame = {ok: false, add: () => null, scan: () => {}, canvas: () => null}; return; }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) kick(); });
  addEventListener('scroll', kick, {passive: true});
  addEventListener('resize', kick);
  if (RM.addEventListener) RM.addEventListener('change', () => { flames.forEach(f => f.drawn = false); kick(); });
  const start = () => {
    scan();
    new MutationObserver(ms => { for (const m of ms) if (m.addedNodes.length) { scan(); break; } })
      .observe(document.body, {childList: true, subtree: true});
  };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
  window.LampFlame = {ok: true, add, scan, kick, canvas};
})();
