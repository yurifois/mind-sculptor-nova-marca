/* Metal líquido em WebGL.
   Cada elemento com [data-chrome] vira uma peça de cromo desenhada atrás do HTML,
   no mesmo lugar e tamanho. As peças se fundem quando se aproximam (união suave),
   e a gota do cursor se mistura com elas. Sem WebGL, o CSS da classe .no-gl assume. */

const MAX = 24

const VERT = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`

const FRAG = `precision highp float;
#define MAX ${MAX}
uniform vec2 uRes;      // tamanho em px css
uniform float uDpr, uTime, uK;
uniform int uN;
uniform vec4 uR[MAX];   // centro x,y + meia largura/altura (px css, y para baixo)
uniform vec4 uP[MAX];   // raio do canto, largura do chanfro, ondulação, tinta laranja (0..1)
uniform float uL[MAX];   // 1 = peça com a linha laranja na margem de dentro
uniform vec3 uMouse;    // x, y, raio da gota do cursor
uniform float uTint, uShadow, uLight, uSwirl;  // uSwirl: mármore prata/laranja da abertura  // uLight: 1 = ambiente claro (fundo creme/concreto)    // 0 = prata, 1 = laranja da marca

float sdRB(vec2 p, vec2 b, float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}

// devolve: distância, chanfro, ondulação, tinta
vec4 field(vec2 p){
  float d=1e5, bw=0., rw=0., tw=0., ws=0.;
  for(int i=0;i<MAX;i++){
    if(i>=uN) break;
    vec4 R=uR[i]; vec4 P=uP[i];
    float di=sdRB(p-R.xy,R.zw,min(P.x,min(R.z,R.w)));
    d=smin(d,di,uK);
    float w=1./(1.+max(di,0.)*max(di,0.)*.004);
    bw+=w*P.y; rw+=w*P.z; tw+=w*P.w; ws+=w;
  }
  if(uMouse.z>.5) d=smin(d,length(p-uMouse.xy)-uMouse.z,uK*2.2+18.);
  ws=max(ws,1e-4);
  return vec4(d,max(bw/ws,6.),rw/ws,tw/ws);
}

// laser: posição ao longo do contorno (em px, sentido horário a partir do canto de cima à esquerda)
float perim(vec2 q, vec2 b){
  float ex=abs(q.x)-b.x, ey=abs(q.y)-b.y;
  if(ey>ex) return q.y<0. ? q.x+b.x : 2.*b.x+2.*b.y+(b.x-q.x);
  return q.x>0. ? 2.*b.x+(q.y+b.y) : 4.*b.x+2.*b.y+(b.y-q.y);
}
// laser e linha laranja seguem o contorno do metal JÁ FUNDIDO (dU), então se fundem como líquido
// quando duas peças, a gota do mouse ou a do WhatsApp se encostam.
// devolve: núcleo do laser, halo do laser, quanto é laser prata (peça laranja), intensidade da linha interna
vec4 extras(vec2 p, float dU){
  float dmin=1e5, tw=0., ts=0., sw=0., lw=0., ws=0.;
  for(int i=0;i<MAX;i++){
    if(i>=uN) break;
    vec4 R=uR[i]; vec4 P=uP[i];
    float di=sdRB(p-R.xy,R.zw,min(P.x,min(R.z,R.w)));
    dmin=min(dmin,di);
    float L=4.*(R.z+R.w);
    float head=mod(uTime*95.+float(i)*517.,L);          // devagar: não disputa atenção com a leitura
    float ds=mod(head-perim(p-R.xy,R.zw),L);             // distância atrás da cabeça do feixe
    float tl=min(170.,L*.22);
    float tail=exp(-ds/tl)+exp(-(L-ds)/14.);             // rastro proporcional ao tamanho da peça
    float w=exp(-max(di,-4.)/10.);                       // quem está mais perto manda no trecho
    tw+=w*tail; sw+=w*step(.5,P.w); ws+=w;
    float wl=1./(1.+max(di,0.)*max(di,0.)*.004); lw+=wl*uL[i]; ts+=wl;
  }
  ws=max(ws,1e-4);
  float tail=tw/ws;
  float near=exp(-max(dmin-dU-2.,0.)/34.);               // longe de qualquer peça (gota sozinha) não acende
  float core=exp(-pow((dU+1.2)/1.6,2.))*tail*near;
  float halo=exp(-abs(dU+1.)/9.)*tail*near;
  return vec4(core,halo,sw/ws,lw/max(ts,1e-4));
}

float height(vec2 p){
  vec4 f=field(p);
  float s=clamp(-f.x/f.y,0.,1.);
  float h=f.y*sqrt(1.-(1.-s)*(1.-s));
  // ondulação viva na face plana
  float fl=smoothstep(.7,1.,s);
  float t=uTime;
  float rip=sin(p.x*.021+t*.7)*sin(p.y*.017-t*.55)*.6
           +sin(length(p-uMouse.xy)*.06-t*3.2)*exp(-length(p-uMouse.xy)/260.)*.9;
  return h+fl*f.z*rip;
}

vec3 env(vec3 R){
  float y=R.y, x=R.x, z=R.z;
  vec3 c=mix(mix(vec3(.06,.06,.065),vec3(.34,.33,.31),uLight),vec3(.66,.665,.68),smoothstep(-.4,.6,y));
  c+=vec3(.36)*smoothstep(.5,1.,z);                       // face de frente: prata clara
  c+=vec3(1.)*exp(-pow((y-.6)*8.,2.))*.85;                  // faixa de luz de cima
  c+=vec3(.9)*exp(-pow((x+.62)*7.,2.))*.35*step(-.1,y);     // luz lateral
  c*=1.-mix(.8,.5,uLight)*exp(-pow((y+.12)*6.,2.))*(1.-z*z);               // faixa escura do horizonte
  // softboxes de estúdio fora do centro: dão o brilho especular deslocado do cromo real
  float sb1=smoothstep(.16,.1,abs(x+.42))*smoothstep(.13,.08,abs(y-.48));
  float sb2=smoothstep(.07,.04,abs(x-.5))*smoothstep(.2,.14,abs(y-.25));
  c+=vec3(1.)*sb1*1.1+vec3(.95,.97,1.)*sb2*.8;
  // janelas altas ao fundo, bem sutis
  c+=vec3(.07)*smoothstep(.35,.5,fract(x*4.+.2))*smoothstep(.45,.5,1.-fract(x*4.+.2))*smoothstep(.0,.4,y)*(1.-z);
  c+=vec3(.05)*x;                                             // luz vem da esquerda
  // borda de baixo em laranja METÁLICO (cobre polido): o reflexo continua sendo reflexo,
  // só que tingido; em cima da faixa um âmbar claro, embaixo laranja profundo, e uma linha de brilho
  float bot=smoothstep(-.42,-.8,y);
  float lum=dot(c,vec3(.3,.59,.11));
  float band=exp(-pow((y+.62)*7.,2.))*.9      // brilho claro no alto da faixa
            +exp(-pow((y+.86)*14.,2.))*.75     // linha especular de baixo
            +.18*sin(x*9.+y*3.)*(1.-z);        // variação do ambiente refletido
  float v=clamp(lum*.55+band,0.,1.25);
  vec3 cu=mix(vec3(.32,.06,.02),vec3(.86,.27,.05),smoothstep(.0,.35,v));
  cu=mix(cu,vec3(1.,.56,.16),smoothstep(.3,.7,v));
  cu=mix(cu,vec3(1.,.83,.55),smoothstep(.68,1.,v));
  cu=mix(cu,vec3(1.,.97,.9),smoothstep(1.,1.22,v));
  c=mix(c,cu,bot*0.);   // brilho laranja de baixo desligado: agora quem colore a borda é o laser
  return c;
}

void main(){
  vec2 p=vec2(gl_FragCoord.x,uRes.y*uDpr-gl_FragCoord.y)/uDpr;
  vec4 f=field(p);
  float d=f.x;
  float a=smoothstep(.8,-.8,d);
  float sh=uShadow*(1.-smoothstep(0.,26.,d))*step(0.,d);   // sombra em volta
  vec4 ex=extras(p,d);
  vec2 lz=ex.xy*(1.-uSwirl);   // sem laser durante a abertura
  vec3 hc=mix(vec3(1.,.42,.08),vec3(.82,.86,.92),ex.z);           // peça laranja: laser prata
  vec3 lzc=hc*lz.y*.85+mix(vec3(1.,.86,.62),vec3(1.),ex.z)*lz.x*1.3;   // halo + núcleo quase branco
  if(a<=0.){float g=clamp(lz.y*.85,0.,1.);gl_FragColor=vec4(hc*g,max(sh,g));return;}
  float h=height(p), hx=height(p+vec2(1.,0.)), hy=height(p+vec2(0.,1.));
  vec3 n=normalize(vec3(-(hx-h),(hy-h),1.));
  vec3 V=normalize(vec3((p.x/uRes.x-.5)*.45,-(p.y/uRes.y-.5)*.45,-1.));
  vec3 R=reflect(V,n);
  vec3 col=env(R);
  float fr=pow(1.-n.z,2.);
  col=mix(col,col*.55,smoothstep(.55,.95,fr)*.6);
  col=mix(col,col*1.12+.04,fr*.4);
  // tingimento: a luminosidade do cromo vira o degradê do logo (vinho → vermelho → laranja → âmbar → brilho)
  float L=dot(col,vec3(.299,.587,.114));
  vec3 g=mix(vec3(.16,.03,.015),vec3(.72,.16,.05),smoothstep(.0,.35,L));
  g=mix(g,vec3(.98,.42,.09),smoothstep(.3,.62,L));
  g=mix(g,vec3(1.,.72,.3),smoothstep(.6,.85,L));
  g=mix(g,vec3(1.,.95,.86),smoothstep(.85,1.1,L));
  float t2=uTime;
  float sw=p.x*.011+2.8*sin(p.y*.013+t2*1.4)+1.6*sin(length(p-uRes*.5)*.022-t2*2.4)+t2*1.8;
  float marble=smoothstep(-.7,.9,sin(sw))*(.55+.45*smoothstep(.2,.9,L));   // veios suaves, mais fortes onde o metal brilha
  col=mix(col,g,max(max(uTint,f.w*(1.-.6*uSwirl)),uSwirl*marble*.9));
  col+=lzc;
  float el=ex.w*exp(-pow((d+f.y)/.85,2.))*(1.-uSwirl);   // margem de dentro do metal fundido
  col=mix(col,vec3(1.,.48,.11),el*.95)+vec3(1.,.42,.08)*el*.25;
  gl_FragColor=vec4(col*a+hc*lz.y*.85*(1.-a),a+sh*(1.-a));
}`

export function startChrome(canvas, { reduced = false, tint = 0, shadow = .36, light = 0 , manual = false, extraK = null} = {}) {
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false })
  if (!gl) { document.documentElement.classList.add('no-gl'); document.documentElement.style.setProperty('--intro', 1); return () => {} }

  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s }
  const pr = gl.createProgram()
  try { gl.attachShader(pr, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG)) }
  catch (e) { console.error(e); document.documentElement.classList.add('no-gl'); document.documentElement.style.setProperty('--intro', 1); return () => {} }
  gl.linkProgram(pr); gl.useProgram(pr)
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const loc = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
  const U = n => gl.getUniformLocation(pr, n)
  const u = { res: U('uRes'), dpr: U('uDpr'), time: U('uTime'), k: U('uK'), n: U('uN'), r: U('uR'), p: U('uP'), mouse: U('uMouse'), tint: U('uTint'), shadow: U('uShadow'), light: U('uLight'), swirl: U('uSwirl'), l: U('uL') }
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

  // celular: rolagem natural do aparelho. O metal rola colado no texto (camada presa à página, com
  // sobra de PAD px em cima e embaixo) e não há passagem automática entre seções.
  const phone = !manual && (matchMedia('(pointer: coarse)').matches || window.innerWidth <= 760)
  const PAD = phone ? 100 : 0
  document.documentElement.classList.toggle('phone', phone)
  let W = 0, H = 0, dpr = 1
  const resize = () => {
    // a barra de endereço do celular abre e fecha ao rolar: não redesenhar a tela por causa dela
    if (phone && window.innerWidth === W && window.innerHeight <= H) return
    dpr = Math.min(window.devicePixelRatio || 1, phone ? 1.1 : 1.25)
    W = window.innerWidth; H = window.innerHeight
    canvas.width = Math.round(W * dpr); canvas.height = Math.round((H + PAD * 2) * dpr)
    canvas.style.width = W + "px"; canvas.style.height = H + PAD * 2 + "px"
    gl.viewport(0, 0, canvas.width, canvas.height)
  }
  resize(); addEventListener("resize", resize); !phone && window.visualViewport && visualViewport.addEventListener("resize", resize)

  const touch = matchMedia('(pointer: coarse)').matches
  const mouse = { x: -999, y: -999, tx: -999, ty: -999, r: 0, tr: 0 }
  const onMove = e => { if (e.pointerType === "touch") return; mouse.finger = false; mouse.tx = e.clientX; mouse.ty = e.clientY; mouse.tr = touch ? 0 : 11 }
  const onLeave = () => { mouse.tr = 0 }
  // no celular a gota segue o dedo enquanto ele arrasta (inclusive rolando a página)
  const onTouch = e => { const p = e.touches[0]; if (!p) return; if (mouse.tr === 0 && mouse.r < 1) { mouse.x = p.clientX; mouse.y = p.clientY } mouse.tx = p.clientX; mouse.ty = p.clientY; mouse.tr = 0; mouse.finger = true; mouse.down = true }
  const onTouchEnd = e => { if (!e.touches.length) { mouse.tr = 0; mouse.down = false } }
  addEventListener('pointermove', onMove); document.addEventListener('pointerleave', onLeave)
  addEventListener('touchstart', onTouch, { passive: true }); addEventListener('touchmove', onTouch, { passive: true })
  addEventListener('touchend', onTouchEnd, { passive: true }); addEventListener('touchcancel', onTouchEnd, { passive: true })

  // estado de entrada de cada peça (aparece como gota que cresce)
  const state = new WeakMap()
  let els = []
  let secs = []
  const collect = () => { els = [...document.querySelectorAll('[data-chrome]')]; secs = [...document.querySelectorAll('section')] }
  collect(); const mo = new MutationObserver(collect); mo.observe(document.body, { childList: true, subtree: true })

  // abertura: duas gotas caem, viram poça e a poça vira a interface
  const intro = { t: reduced ? 99 : 0 }
  const t0 = performance.now()
  let lastY = window.scrollY, vel = 0, raf = 0
  const R = new Float32Array(MAX * 4), P = new Float32Array(MAX * 4), Lf = new Float32Array(MAX)
  const INTRO_END = 3.6
  let cur = -1, tr = null, quietUntil = 0, goReq = -1, prevY = window.scrollY
  const inOut = x => (x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)
  const startSec = (to, toTop, t) => {
    const sc = secs[to], top = sc.getBoundingClientRect().top + window.scrollY
    const target = toTop ? top : Math.max(top, top + sc.offsetHeight - window.innerHeight)
    tr = { from: cur, to, t0: t }; document.documentElement.classList.add('sec-lock')
    window.__lenis.scrollTo(target, { duration: 1, lock: true, force: true, easing: inOut })
  }
  window.__goSection = id => { if (phone) return false; const el = id === '#topo' ? secs[0] : document.querySelector(id); const sc = el && el.closest('section'); const i = secs.indexOf(sc); if (i >= 0) goReq = i; return i >= 0 }
  // a gota do mouse vira uma caixa de metal atrás do texto que está embaixo dela
  const TXT = 'h1,h2,h3,p,li,blockquote', SKIP = '[data-chrome],form,.hero-index,.foot,.hero-foot,.top'
  const hb = { el: null, x: 0, y: 0, hw: 8, hh: 8, a: 0 }, rg = document.createRange()
  const ease = x => (x <= 0 ? 0 : x >= 1 ? 1 : 1 - Math.pow(1 - x, 3))
  const sstep = x => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x))

  const frame = now => { raf = requestAnimationFrame(frame); draw((now - t0) / 1000) }
  const draw = t => {
    intro.t = reduced ? 99 : t
    document.documentElement.style.setProperty('--intro', Math.min(1, Math.max(0, (t - 2.9) / .9)).toFixed(3))
    const y = window.scrollY; vel = vel * .85 + (y - lastY) * .15; lastY = y
    let hov = null
    if (!touch && !reduced && mouse.tr > 0 && !tr) {
      const el = document.elementFromPoint(mouse.tx, mouse.ty)
      const tx = el && el.closest ? el.closest(TXT) : null
      if (tx && !tx.closest(SKIP) && tx.textContent.trim()) { const sc = tx.closest('section'); if (!sc || sc._m === undefined || sc._m > .9) hov = tx }
    }
    if (hov !== hb.el) { hb.el && hb.el.classList.remove('on-metal'); hov && hov.classList.add('on-metal'); hb.el = hov }
    const fk = mouse.finger ? 1 : .22; mouse.x += (mouse.tx - mouse.x) * fk; mouse.y += (mouse.ty - mouse.y) * fk; mouse.r += ((hov ? 0 : mouse.tr) - mouse.r) * .12
    {
      let bx = mouse.x, by = mouse.y, bw = 8, bh = 8
      if (hov) { rg.selectNodeContents(hov); const r = rg.getBoundingClientRect(); bx = r.left + r.width / 2; by = r.top + r.height / 2; bw = r.width / 2 + 24; bh = r.height / 2 + 18 }
      if (hb.a < .02 && !hov) { hb.x = mouse.x; hb.y = mouse.y; hb.hw = hb.hh = 8 }
      const kk = .17
      hb.x += (bx - hb.x) * kk; hb.y += (by - hb.y) * kk; hb.hw += (bw - hb.hw) * kk; hb.hh += (bh - hb.hh) * kk; hb.a += ((hov ? 1 : 0) - hb.a) * .14
    }

    let n = 0
    const swirlNow = reduced ? 0 : 1 - ease((intro.t - 2.5) / 1.3)
    const cx = W * .5, cy = H * .5
    // abertura: gotas prata e laranja caem de lados diferentes, se fundem numa poça
    // marmorizada que gira, e a poça se abre na interface (que esfria para prata)
    const T = intro.t
    if (T < INTRO_END) {
      const add = (x, y, hw, hh, tw) => { if (n < MAX && hw > .5) { R.set([x, y, hw, hh], n * 4); P.set([999, Math.min(hw, hh), .5, tw], n * 4); Lf[n] = 0; n++ } }
      const drops = [[-W * .2, 0, 26, 0], [W * .16, .22, 22, 1], [-W * .05, .42, 17, 1], [W * .07, .58, 15, 0], [W * .24, .74, 12, 1]]
      for (const [dx, d0, r0, tw] of drops) {
        const f = ease((T - d0) / .85)
        const toC = ease((T - d0 - .55) / .7)
        const r = r0 * (1 - ease((T - 1.45) / .45))
        add(cx + dx * (1 - toC), -80 + (cy + 80) * f, r, r * (1 + (1 - f) * .55), tw)
      }
      const pud = ease((T - 1.05) / .6) * (1 - ease((T - 2.3) / 1.1))
      const wob = Math.sin(T * 7) * 6 * pud
      add(cx, cy, 120 * pud + wob, 84 * pud - wob, .5)
    }
    // passagem entre seções: a seção que sai se fecha numa bolha que desce;
    // a bolha estoura e dá forma à seção seguinte (ligado à rolagem, volta ao contrário)
    // passagem entre seções (1 s): rolou para a próxima, o metal da seção atual se junta numa massa
    // líquida, a página vai sozinha para a seção seguinte e a massa se separa formando as caixas e os textos
    const secInfo = new Map()
    let trans = 0   // quanto da tela está em passagem (funde mais o metal)
    const lenis = window.__lenis, live = !phone && !reduced && lenis && secs.length
    if (live) {
      if (cur < 0) { cur = 0; secs.forEach((sc, i) => { if (sc.getBoundingClientRect().top <= H * .5) cur = i }) }
      const dy = y - prevY; prevY = y
      if (tr && t - tr.t0 >= 1.05) { cur = tr.to; tr = null; quietUntil = t + .3; document.documentElement.classList.remove('sec-lock') }
      if (!tr && t > INTRO_END) {
        const nb = secs[cur + 1], cb = secs[cur]
        if (goReq >= 0) { if (goReq !== cur) startSec(goReq, true, t); goReq = -1 }
        else if (t > quietUntil && dy > .5 && nb && nb.getBoundingClientRect().top < H * .8) startSec(cur + 1, true, t)
        else if (t > quietUntil && dy < -.5 && cur > 0 && cb.getBoundingClientRect().top > H * .2) startSec(cur - 1, false, t)
      }
    }
    const pr = tr ? Math.min(1, (t - tr.t0) / 1) : 0
    if (tr) trans = Math.sin(Math.PI * pr)
    for (let i = 0; i < secs.length; i++) {
      const sc = secs[i]
      let e, mm
      if (!live) e = mm = 1
      else if (!tr) e = mm = (i === cur ? 1 : 0)
      else if (i === tr.from) { e = 1 - sstep(pr / .55); mm = 1 - sstep(pr / .3) }
      else if (i === tr.to) { e = sstep((pr - .45) / .55); mm = sstep((pr - .72) / .28) }
      else e = mm = 0
      secInfo.set(sc, { e, py: H * (.42 + .16 * pr), idx: tr ? tr.to : i, m: 0, j: 0 })
      const tv = Math.round(mm * 1000) / 1000
      if (sc._m !== tv) { sc._m = tv; sc.style.setProperty('--m', tv) }
    }
    const blobR = Math.min(52, W * .1)
    for (const el of els) { const s0 = state.get(el); if (s0 && s0.sec) { const q = secInfo.get(s0.sec); if (q) q.m++ } }
    // cada seção junta o metal num formato próprio (nunca o mesmo da abertura nem das outras)
    const hash = v => { const x = Math.sin(v * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) }
    const form = (idx, j, m, tt) => {
      const u = m > 1 ? j / (m - 1) : .5, a = u * Math.PI * 2, hz = hash(idx * 31 + j), S = blobR
      switch (idx % 5) {
        case 1: return [(u - .5) * S * 5.2, Math.sin(u * 7 + tt * 2.2) * S * .75, .65 + hz * .6]            // fita ondulada que escorre
        case 2: return [Math.cos(a + tt * .9) * S * 1.7, Math.sin(a + tt * .9) * S * 1.05, .55 + hz * .55]   // anel que gira
        case 3: return [Math.sin(u * 9 + tt * 1.6) * S * .55, (u - .35) * S * 4.4, 1.15 - u * .6 + hz * .2] // gota longa que pinga
        case 4: return [(u - .5) * S * 4, (u - .5) * S * -2.6 + Math.sin(u * 11 + tt * 2) * S * .4, .55 + hz * .7] // jorro em diagonal
        default: return [(hz - .5) * S * 2.6, (hash(idx * 17 + j * 3) - .5) * S * 2, .6 + hz * .7]           // nuvem de respingos
      }
    }
    for (const el of els) {
      if (n >= MAX) break
      if (phone && el.classList.contains('wa')) continue   // botão fixo: metal em CSS no celular
      const b = el.getBoundingClientRect()
      let s = state.get(el)
      if (!s) { s = { a: 0, delay: parseFloat(el.dataset.delay || 0), sec: el.closest('section') }; state.set(el, s) }
      const si = s.sec ? secInfo.get(s.sec) : null
      const me = si ? si.e : 1
      if (me <= 0 || b.width < 1) continue
      if (me > .999 && (b.bottom < -80 - PAD || b.top > H + 80 + PAD)) continue
      const isIntro = el.hasAttribute('data-intro')
      let e
      if (isIntro) e = ease((intro.t - 1.85 - s.delay) / 1.25)
      else e = 1
      if (e <= 0) continue
      let x = b.left + b.width / 2, yy = b.top + b.height / 2
      let hw = b.width / 2 * e, hh = b.height / 2 * e
      if (isIntro && e < 1) { x = cx + (x - cx) * e; yy = cy + (yy - cy) * e; hw = Math.max(hw, 4); hh = Math.max(hh, 4) }
      let r = el.dataset.r === 'pill' ? 999 : parseFloat(el.dataset.r || 28)
      let bev = parseFloat(el.dataset.b || Math.min(22, b.height / 2, b.width / 2))
      let ripX = 0
      if (me < 1) {   // vira massa líquida irregular; cada peça se solta no seu tempo
        const j = si.j++, d = hash(si.idx * 7 + j * 13) * .4
        const k = ease((me - d) / (1 - d)), wob = Math.sin(t * 6.5 + j * 1.7) * 7 * (1 - k)
        const [fx, fy, fs] = form(si.idx, j, si.m, t), br = blobR * fs
        const gx = W / 2 + fx, gy = si.py + fy
        x = gx + (x - gx) * k; yy = gy + (yy - gy) * k
        hw = br + wob + (hw - br) * k; hh = br - wob + (hh - br) * k
        r = r + (999 - r) * (1 - k) * (1 - k); bev = Math.min(hw, hh) + (bev - Math.min(hw, hh)) * k
        ripX = (1 - k) * 2.6
      }
      R.set([x, yy, hw, hh], n * 4); Lf[n] = el.hasAttribute('data-line') ? me * me : 0
      P.set([r * Math.max(e, .4), bev * Math.max(e, .3), ripX + parseFloat(el.dataset.rip || 0) + (el.matches(':hover') || (mouse.down && mouse.tx > b.left && mouse.tx < b.right && mouse.ty > b.top && mouse.ty < b.bottom) ? 1.6 : 0) + swirlNow * 2.2, el.hasAttribute('data-orange') ? 1 : tint < 0 ? 0 : (el.hasAttribute('data-tint') ? 1 : 0)], n * 4)
      n++
    }
    if (hb.a > .02 && n < MAX) {
      R.set([hb.x, hb.y, hb.hw, hb.hh], n * 4); P.set([Math.min(30, hb.hh), Math.min(16, hb.hh * .45), .6, 0], n * 4); Lf[n] = hb.a * hb.a; n++
    }
    const introK = T < INTRO_END ? 26 + 110 * (1 - ease((T - 1.9) / 1.4)) : 0
    const swirl = Math.max(swirlNow, trans * .55)
    const k = 14 + Math.min(Math.abs(vel) * 1.2, phone ? 8 : 70) + introK + trans * 70 + (extraK ? extraK(t) : 0)

    if (phone) {
      for (let i = 0; i < n; i++) R[i * 4 + 1] += PAD
      canvas.style.transform = `translate3d(0,${y - PAD}px,0)`
    }
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT)
    gl.uniform2f(u.res, W, H + PAD * 2); gl.uniform1f(u.dpr, dpr); gl.uniform1f(u.time, t); gl.uniform1f(u.k, k)
    gl.uniform1i(u.n, n); gl.uniform4fv(u.r, R); gl.uniform4fv(u.p, P); gl.uniform1fv(u.l, Lf)
    gl.uniform3f(u.mouse, mouse.x, mouse.y, mouse.r); gl.uniform1f(u.tint, Math.max(tint, 0)); gl.uniform1f(u.shadow, shadow); gl.uniform1f(u.light, light); gl.uniform1f(u.swirl, swirl)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
  if (manual) return { draw, collect }
  raf = requestAnimationFrame(frame)
  return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); removeEventListener('pointermove', onMove); removeEventListener('touchstart', onTouch); removeEventListener('touchmove', onTouch); removeEventListener('touchend', onTouchEnd); removeEventListener('touchcancel', onTouchEnd); mo.disconnect() }
}
