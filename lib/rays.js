// "The light turns": the photo is cut into uneven rays around a heart. Each ray rolls over on its own length.
const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS = `precision highp float;
uniform vec2 R,H,FA,FB;uniform vec4 B;uniform sampler2D A,N;uniform float P,V,Z,E,M,S;
const float K=44.;const float TAU=6.2831853;
float h(float n){return fract(sin(n*12.9898+4.1)*43758.5453);}
float ed(float i){return (i+.62*(h(mod(i,K))-.5))*TAU/K;}
vec3 ph(sampler2D t,vec2 p,vec2 f){vec2 q=(p-B.xy)/B.zw;float ba=B.z/B.w;float ia=.75;vec2 s=ba>ia?vec2(1.,ia/ba):vec2(ba/ia,1.);q=(q-.5)/Z*s+.5+(f-.5)*(1.-s);return texture2D(t,clamp(q,.001,.999)).rgb;}
void main(){
 vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 d=p-H;float r=length(d);float a=atan(d.y,d.x);if(a<0.)a+=TAU;
 float i=floor(a/TAU*K);if(a<ed(i))i-=1.;else if(a>=ed(i+1.))i+=1.;
 float L=ed(i),U=ed(i+1.),c=(L+U)*.5,hw=(U-L)*.5,t=(a-c)/hw,id=mod(i,K);
 float o=V<.5?id/K:V<1.5?abs(id/K*2.-1.):V<2.5?1.-id/K:h(id+3.);
 float q=clamp(P*1.6-o*.6,0.,1.);q=q*q*(3.-2.*q);float phi=q*3.14159265;float co=cos(phi),si=sin(phi);
 float glow=sin(P*3.14159265);
 float tip=M<.5?(p.x-B.x)/B.z:(B.y+B.w-p.y)/B.w;
 float away=M<.5?step(d.x,0.):step(0.,d.y);
 float len=.015+.17*h(id+7.)-E*(.12+.2*h(id+2.));
 float cut=len+pow(abs(t),2.)*.035;
 float fw=1.4/(M<.5?B.z:B.w);
 float inside=mix(step(0.,tip),smoothstep(cut-fw,cut+fw,tip),away);
 if(M>.5)inside*=step(p.y,B.y+B.w);
 vec3 flame=vec3(1.,.81,.36);
 vec3 gap=mix(flame,vec3(1.,.95,.8),exp(-r/(B.w*.28)));gap*=.72+.28*exp(-r/(B.w*.8));
 vec3 col=gap;
 float den=co-.22*t*si;float s=t/(abs(den)<.0005?.0005:den);
 if(abs(s)<1.){float ss=co>0.?s:-s;float an=c+hw*ss;vec2 sp=H+r*vec2(cos(an),sin(an));
  vec3 im=co>0.?ph(A,sp,FA):ph(N,sp,FB);float sh=.42+.58*abs(co);im*=mix(1.,sh,si);im+=flame*.28*si*si*smoothstep(.2,1.,s*sign(co));col=im;}
 else if(abs(t)<abs(co)+.1*si)col=vec3(.86,.72,.68);
 col+=flame*.3*glow*exp(-r/(B.w*.09));
 float shaft=smoothstep(.62,.1,abs(t))*(.05+.09*h(id+9.)+.30*glow*si)*S*smoothstep(B.w*1.5,B.w*.3,r);
 vec4 outc=vec4(flame*shaft,shaft*.6);
 gl_FragColor=mix(outc,vec4(col,1.),inside);
}`;
export function rays(canvas, box, slides, { onSlide, reduced }) {
  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance' });
  if (!gl || reduced) return null;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.warn('rays', gl.getProgramInfoLog(pr)); return null; }
  gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
  const u = {}; for (const n of ['R', 'H', 'FA', 'FB', 'B', 'A', 'N', 'P', 'V', 'Z', 'E', 'M', 'S']) u[n] = gl.getUniformLocation(pr, n);
  let dpr = 1, b = [0, 0, 1, 1], alive = true, seen = true, raf = 0, cur = 0, nxt = 0, P = 0, t0 = 0, busy = false, hand = false, n = 0, heart = [.5, .45], next = 0, born = performance.now(), E = 0;
  const tex = {}; const small = innerWidth < 900;
  const load = (k) => tex[k] || (tex[k] = (async () => {
    const shown = box.querySelector('img').currentSrc, w = shown.includes('-1440') ? 1440 : 1000;
    const im = new Image(); im.src = `/img/${slides[k][0]}-${w}.webp`; await im.decode();
    const bm = await createImageBitmap(im); if (!alive) return null;
    const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, bm);
    for (const [x, y] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, x, y);
    bm.close(); return t;
  })());
  const size = () => { const c = canvas.parentElement.getBoundingClientRect(), r = box.getBoundingClientRect(); dpr = Math.min(devicePixelRatio || 1, small ? 1.5 : 1.6); canvas.width = Math.round(c.width * dpr); canvas.height = Math.round(c.height * dpr); gl.viewport(0, 0, canvas.width, canvas.height); b = [(r.left - c.left) * dpr, (r.top - c.top) * dpr, r.width * dpr, r.height * dpr]; };
  const ro = new ResizeObserver(size); ro.observe(canvas.parentElement); size();
  let TA, TB;
  const draw = (now) => {
    raf = 0; if (!alive || !seen) return;
    if (busy && !hand) { const k = Math.min(1, (now - t0) / 2200); P = Math.max(P, k); if (k >= 1) land(); }
    else if (!busy && now > next && next) go();
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, TA); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, TB || TA);
    gl.uniform1i(u.A, 0); gl.uniform1i(u.N, 1); gl.uniform2f(u.R, canvas.width, canvas.height); gl.uniform4f(u.B, ...b); gl.uniform2f(u.H, b[0] + b[2] * heart[0], b[1] + b[3] * heart[1]);
    gl.uniform2f(u.FA, slides[cur][1], slides[cur][2]); gl.uniform2f(u.FB, slides[nxt][1], slides[nxt][2]);
    gl.uniform1f(u.P, P); gl.uniform1f(u.V, n % 4); gl.uniform1f(u.Z, 1.015 + .015 * Math.sin((now - born) / 2900)); gl.uniform1f(u.E, E); gl.uniform1f(u.M, innerWidth < 900 ? 1 : 0); gl.uniform1f(u.S, 1);
    gl.drawArrays(gl.TRIANGLES, 0, 3); raf = requestAnimationFrame(draw);
  };
  const land = () => { cur = nxt; TA = TB; P = 0; busy = false; hand = false; n++; next = performance.now() + 6500; onSlide(cur); load((cur + 1) % slides.length); };
  const HEARTS = [[.5, .45], [.72, .3], [.4, .7], [.6, .55]];
  async function go(at) { if (busy) return false; busy = true; hand = true; nxt = (cur + 1) % slides.length; const t = await load(nxt); if (!alive) return false; TB = t; heart = at || HEARTS[n % 4]; P = 0; hand = false; t0 = performance.now(); return true; }
  const wake = () => { if (!raf && seen && alive) raf = requestAnimationFrame(draw); };
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) { if (!busy) next = performance.now() + 4000; else t0 = performance.now() - P * 2200; wake(); } }); io.observe(canvas);
  load(0).then((t) => { if (!t) return; TA = t; next = performance.now() + 3600; wake(); canvas.dataset.on = '1'; load(1); });
  // tap sends the light from that point; a sideways drag turns the rays by hand
  let sx = null, drag = false, at;
  const dn = (e) => { sx = e.clientX; drag = false; const r = box.getBoundingClientRect(); at = [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
  const mv = async (e) => { if (sx === null) return; const dx = Math.abs(e.clientX - sx); if (!drag && dx > 10 && !busy) { drag = true; box.setPointerCapture?.(e.pointerId); if (await go(at)) hand = true; } if (drag && busy && hand) P = Math.min(1, dx / (b[2] / dpr * .6)); };
  const up = () => { if (sx === null) return; if (!drag) go(at); else if (busy) { hand = false; t0 = performance.now() - P * 2200; } sx = null; };
  const cancel = () => { if (drag && busy) { hand = false; t0 = performance.now() - P * 2200; } sx = null; };
  box.addEventListener('pointerdown', dn); box.addEventListener('pointermove', mv); box.addEventListener('pointerup', up); box.addEventListener('pointercancel', cancel);
  return { go, stretch(v) { E = v; }, get P() { return P; }, stop() { alive = false; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); box.removeEventListener('pointerdown', dn); box.removeEventListener('pointermove', mv); box.removeEventListener('pointerup', up); box.removeEventListener('pointercancel', cancel); gl.getExtension('WEBGL_lose_context')?.loseContext(); } };
}
