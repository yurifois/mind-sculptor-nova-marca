// Cabeça de mármore em 3D: um objeto só, numa camada fixa, do começo ao fim da página.
// Cada seção [data-cena] tem um .ninho (lugar e tamanho da cabeça, definidos no CSS) com os dados da pose:
// data-quebra 0..1 (bloco → cabeça) · data-enche 0..1 (mármore branco → laranja) · data-giro 0/1 (gira 360°)
// data-lado (ângulo parado) · data-mouse 0..1 (segue o mouse) · data-luz 0..1 (escurece quando é fundo)
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, Points, BufferGeometry, BufferAttribute, InterleavedBuffer,
  InterleavedBufferAttribute, MeshStandardMaterial, MeshBasicMaterial, PointsMaterial, BoxGeometry, DirectionalLight,
  PMREMGenerator, TextureLoader, DataTexture, FloatType, RGBAFormat, RepeatWrapping, NeutralToneMapping, Color, BackSide, DoubleSide,
} from 'three'

const lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
const suave = x => x * x * (3 - 2 * x)
const mix = (a, b, t) => a + (b - a) * t

const PEDRA = `
  uniform sampler2D tPedra; uniform float uEnche, uLuz; varying vec3 vR;
  vec3 pedra(vec3 p, vec3 n){ vec3 w=pow(abs(n),vec3(4.)); w/=w.x+w.y+w.z; p*=.52;
    return texture2D(tPedra,p.zy+.13).rgb*w.x+texture2D(tPedra,p.xz+.37).rgb*w.y+texture2D(tPedra,p.xy+.5).rgb*w.z; }`
const COR = `
  vec3 pd=pedra(vR,nR);
  vec3 branco=mix(mix(vec3(.60,.59,.60),vec3(.95,.94,.92),smoothstep(.5,.95,pd.r)),vec3(.10,.10,.12),min(1.,pd.g*1.25));
  float alt=vR.y*.5+.5;
  vec3 fogo=mix(mix(vec3(.93,.09,.005),vec3(1.,.21,.005),smoothstep(0.,.45,alt)),vec3(1.,.35,.008),smoothstep(.45,1.,alt));
  fogo=mix(fogo*(.72+.4*pd.r),vec3(.2,.016,.0),min(1.,pd.g*1.1));
  float frente=uEnche*2.7-1.35-vR.y+(pd.r-.7)*.5;
  float cheio=smoothstep(-.02,.05,frente);`

export function iniciarCabeca(canvas, { reduzido = false } = {}) {
  const raiz = document.documentElement
  let rd
  try { rd = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' }) }
  catch { raiz.classList.add('sem-3d'); return () => {} }
  const toque = matchMedia('(pointer: coarse)').matches
  rd.setPixelRatio(Math.min(devicePixelRatio || 1, toque ? 1.5 : 1.75))
  rd.toneMapping = NeutralToneMapping; rd.toneMappingExposure = 1.05
  const cena = new Scene(), cam = new PerspectiveCamera(26, 1, .1, 60); cam.position.z = 10
  const altMundo = 2 * 10 * Math.tan(13 * Math.PI / 180)

  // estúdio: painéis de luz só para o reflexo, mais a luz principal e o contraluz laranja
  const est = new Scene(), cx = new BoxGeometry()
  const painel = (p, s, c, f) => { const m = new Mesh(cx, new MeshBasicMaterial({ color: new Color(c).multiplyScalar(f) })); m.position.set(...p); m.scale.set(...s); est.add(m) }
  est.add(new Mesh(new BoxGeometry(20, 20, 20), new MeshBasicMaterial({ color: new Color('#8d8a88').multiplyScalar(.32), side: BackSide })))
  painel([-6, 5, 5], [4, 5, .2], '#ffffff', 9); painel([7, 1, 4], [.2, 7, 3], '#fff0e2', 3); painel([0, 9, 0], [8, .2, 6], '#ffffff', 2.4); painel([3, 1, -9], [9, 6, .2], '#ff8a3c', 4)
  const pm = new PMREMGenerator(rd), env = pm.fromScene(est, .03); cena.environment = env.texture; cena.environmentIntensity = .85; pm.dispose()
  const luz = (p, c, i) => { const l = new DirectionalLight(c, i); l.position.set(...p); cena.add(l) }
  luz([-3.4, 3.6, 3], '#ffffff', 2.3); luz([3, 2, -3], '#ff9a55', 2.6)

  const U = { uEnche: { value: 0 }, uLuz: { value: 1 }, uQ: { value: 0 }, tPedra: { value: null }, tLascas: { value: null } }
  const grupo = new Group(); cena.add(grupo)
  let cabeca, lascas, vivo = true, pronto = 0

  const material = lasca => {
    const m = new MeshStandardMaterial({ roughness: lasca ? .75 : .24, flatShading: lasca, side: lasca ? DoubleSide : undefined })
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, U)
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
        varying vec3 vR; ${lasca ? 'attribute float aId; uniform sampler2D tLascas; uniform float uQ;' : 'attribute float aAo; varying float vAo; varying vec3 vNR;'}`)
        .replace('#include <begin_vertex>', lasca ? `
        vec3 transformed=position*1.5; vR=transformed; int id=int(aId*32767.+.5);
        vec4 la=texelFetch(tLascas,ivec2(0,id),0), lb=texelFetch(tLascas,ivec2(1,id),0), lc=texelFetch(tLascas,ivec2(2,id),0);
        float u=clamp((uQ*62.-la.w)/(lb.w-la.w),0.,1.), e=1.-(1.-u)*(1.-u);
        float tam=u<.35?1.:max(0.,1.-pow((u-.35)/.65,1.5)); vec3 g=lc.xyz*u*e, q=(transformed-la.xyz)*tam;
        q.yz=mat2(cos(g.x),sin(g.x),-sin(g.x),cos(g.x))*q.yz; q.xz=mat2(cos(g.y),-sin(g.y),sin(g.y),cos(g.y))*q.xz; q.xy=mat2(cos(g.z),sin(g.z),-sin(g.z),cos(g.z))*q.xy;
        transformed=la.xyz+lb.xyz*e*.62-vec3(0.,u*u,0.)+q;` : 'vec3 transformed=position*1.5; vR=transformed; vAo=aAo; vNR=normal;')
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${PEDRA}${lasca ? '' : 'varying float vAo; varying vec3 vNR;'}`)
        .replace('#include <color_fragment>', `vec3 nR=normalize(${lasca ? 'cross(dFdx(vR),dFdy(vR))' : 'vNR'}); ${COR}
        diffuseColor.rgb=${lasca ? 'branco' : 'mix(branco,fogo,cheio)'};`)
        .replace('#include <normal_fragment_maps>', lasca ? `{ vec3 px=dFdx(-vViewPosition), py=dFdy(-vViewPosition); float h=pd.b*.013; vec2 dh=vec2(dFdx(h),dFdy(h));
        vec3 r1=cross(py,normal), r2=cross(normal,px); float dt=dot(px,r1); normal=normalize(abs(dt)*normal-sign(dt)*(dh.x*r1+dh.y*r2)); }` : '')
        .replace('#include <aomap_fragment>', lasca ? '' : `float s_=vAo*vAo; reflectedLight.indirectDiffuse*=s_; reflectedLight.indirectSpecular*=s_; reflectedLight.directDiffuse*=mix(.45,1.,vAo); reflectedLight.directSpecular*=vAo;
        totalEmissiveRadiance+=vec3(1.,.3,.03)*exp(-frente*frente*260.)*step(.01,uEnche)*step(uEnche,.99)*.9;`)
        .replace('#include <opaque_fragment>', '#include <opaque_fragment>\n gl_FragColor.rgb*=uLuz;')
      // a borda acesa usa emissão somada depois do aomap
      if (!lasca) s.fragmentShader = s.fragmentShader.replace('vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;', 'vec3 outgoingLight = reflectedLight.directDiffuse+reflectedLight.indirectDiffuse+reflectedLight.directSpecular+reflectedLight.indirectSpecular+totalEmissiveRadiance;')
    }
    m.customProgramCacheKey = () => (lasca ? 'lasca' : 'cabeca')
    return m
  }

  const tx = new TextureLoader().load('/marmore/pedra.webp', () => pronto++)
  tx.wrapS = tx.wrapT = RepeatWrapping; tx.anisotropy = 4; U.tPedra.value = tx
  fetch('/marmore/cabeca.bin').then(r => r.arrayBuffer()).then(b => {
    if (!vivo) return
    const n = new DataView(b).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n)))
    let o = 4 + n; const pega = (T, k) => { const a = new T(b, o, k); o += Math.ceil(a.byteLength / 4) * 4; return a }
    const pos = new InterleavedBuffer(pega(Int16Array, h.cv * 4), 4), nor = new InterleavedBuffer(pega(Int8Array, h.cv * 4), 4)
    const g = new BufferGeometry(); g.setAttribute('position', new InterleavedBufferAttribute(pos, 3, 0, true)); g.setAttribute('normal', new InterleavedBufferAttribute(nor, 3, 0, true)); g.setAttribute('aAo', new InterleavedBufferAttribute(nor, 1, 3, true))
    g.setIndex(new BufferAttribute(pega(h.c32 ? Uint32Array : Uint16Array, h.ci), 1))
    const lp = new InterleavedBuffer(pega(Int16Array, h.lv * 4), 4), l = new BufferGeometry()
    l.setAttribute('position', new InterleavedBufferAttribute(lp, 3, 0, true)); l.setAttribute('aId', new InterleavedBufferAttribute(lp, 1, 3, true))
    const dt = new DataTexture(pega(Float32Array, h.ln * 12), 3, h.ln, RGBAFormat, FloatType); dt.needsUpdate = true; U.tLascas.value = dt
    l.setIndex(new BufferAttribute(pega(h.l32 ? Uint32Array : Uint16Array, h.li), 1))
    cabeca = new Mesh(g, material(false)); lascas = new Mesh(l, material(true))
    cabeca.frustumCulled = lascas.frustumCulled = false; grupo.add(cabeca, lascas); pronto++
  }).catch(() => raiz.classList.add('sem-3d'))

  // poeira da pedra
  const NP = toque ? 70 : 150, pp = new Float32Array(NP * 3), pc = new Float32Array(NP * 3), pv = []
  for (let i = 0; i < NP; i++) {
    pp.set([(Math.random() - .5) * 9, (Math.random() - .5) * 5, (Math.random() - .5) * 4], i * 3); pv.push([.02 + Math.random() * .07, Math.random() * 6.3])
    const c = new Color(Math.random() < .6 ? '#ff6a0a' : '#fff1e4'); pc.set([c.r, c.g, c.b], i * 3)
  }
  const pg = new BufferGeometry(); pg.setAttribute('position', new BufferAttribute(pp, 3)); pg.setAttribute('color', new BufferAttribute(pc, 3))
  const po = new Points(pg, new PointsMaterial({ size: .026, vertexColors: true, transparent: true, opacity: .75, depthWrite: false })); po.frustumCulled = false; cena.add(po)

  const cenas = [...document.querySelectorAll('[data-cena]')].map(el => {
    const ninho = el.querySelector('.ninho'), d = ninho.dataset, v = (k, p) => parseFloat(d[k] ?? p)
    return { el, ninho, get quebra() { return v('quebra', 1) }, get enche() { return v('enche', 0) }, get giro() { return v('giro', 0) }, lado: v('lado', 0), mouse: v('mouse', 0), luz: v('luz', 1), fixo: 'fixo' in d }
  })
  let W = 0, H = 0
  const medir = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (w === W && h === H) return; W = w; H = h; rd.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix() }
  const mouse = { x: 0, y: 0 }
  const mexe = e => { if (e.pointerType === 'touch') return; mouse.x = e.clientX / innerWidth * 2 - 1; mouse.y = e.clientY / innerHeight * 2 - 1 }
  addEventListener('pointermove', mexe, { passive: true })

  let raf = 0, ant = performance.now(), ang = cenas[0]?.lado || 0, mx = 0, my = 0, enche = 0, quebra = 0, abre = 0, primeira = true
  const passo = agora => {
    raf = requestAnimationFrame(passo)
    if (pronto < 2) return
    const dt = Math.min(.05, (agora - ant) / 1000); ant = agora
    medir()
    const h = innerHeight
    // em que passagem a página está: a → b, com t de 0 a 1
    let i = 0, t = 0
    const top = cenas.map(c => c.el.getBoundingClientRect())
    for (let k = 1; k < cenas.length; k++) { const q = lim(1 - top[k].top / h); if (q > 0) { i = k - 1; t = q } }
    const a = cenas[i], b = cenas[Math.min(i + 1, cenas.length - 1)]
    const lugar = (c, r, fim) => { // posição do ninho com a seção encostada no alto (ou rolando por dentro dela)
      const n = c.ninho.getBoundingClientRect(), sobra = Math.max(0, r.height - h), y = fim || (c.fixo && innerWidth > 760) ? 0 : lim(r.top, -sobra, 0)
      return [n.left + n.width / 2, n.top - r.top + n.height / 2 + y, n.width]
    }
    if (t >= 1) { i = Math.min(i + 1, cenas.length - 1) }
    const inteiro = t >= 1 || cenas.length < 2
    const pa = inteiro ? lugar(cenas[i], top[i], false) : lugar(a, top[cenas.indexOf(a)], false), pb = inteiro ? pa : lugar(b, top[cenas.indexOf(b)], true)
    const A = inteiro ? cenas[i] : a, B = inteiro ? cenas[i] : b, tt = inteiro ? 0 : t, s = suave(tt)
    let x = mix(pa[0], pb[0], s), y = mix(pa[1], pb[1], s), larg = Math.exp(mix(Math.log(pa[2]), Math.log(pb[2]), s))
    // seção comprida no celular: se a cabeça já saiu por cima, ela chega junto com a próxima seção, sem cruzar o texto
    if (!inteiro && pa[1] + pa[2] * .6 < 0) { x = pb[0]; y = pb[1] + (1 - tt) * h; larg = pb[2] }
    const k = primeira || reduzido ? 1 : 1 - Math.exp(-dt * 7)
    quebra += (mix(A.quebra, B.quebra, tt) - quebra) * k; enche += (mix(A.enche, B.enche, s) - enche) * k; primeira = false
    const giro = reduzido ? 0 : mix(A.giro, B.giro, s), lado = mix(A.lado, B.lado, s), seg = mix(A.mouse, B.mouse, s)

    mx += (mouse.x - mx) * (1 - Math.exp(-dt * 5)); my += (mouse.y - my) * (1 - Math.exp(-dt * 5))
    // gira mais rápido quando está de perfil fino, para a silhueta ficar mais tempo de frente
    ang += giro * dt * (.42 + 1.5 * Math.sin(ang) ** 2)
    const alvo = Math.round((ang - lado) / (Math.PI * 2)) * Math.PI * 2 + lado
    ang += (alvo - ang) * (1 - giro) ** 2 * (reduzido ? 1 : 1 - Math.exp(-dt * 4.5))
    const bal = reduzido ? 0 : Math.sin(agora / 1700), solto = toque ? 1 : 0
    abre = Math.min(1, abre + dt / 1.1); const ea = 1 - (1 - abre) ** 3
    U.uQ.value = quebra; U.uEnche.value = enche; U.uLuz.value = mix(A.luz, B.luz, s)
    const e = larg / H * altMundo / 2
    grupo.scale.setScalar(e * (.92 + .08 * ea)); canvas.style.opacity = ea
    grupo.position.set((x / W - .5) * altMundo * cam.aspect, (.5 - y / H) * altMundo + bal * .025 * e, 0)
    // compensa a perspectiva para a cabeça olhar reto mesmo fora do centro
    grupo.rotation.set(.03 + (toque ? 0 : my * .42 * seg) + bal * .02, ang - Math.atan(grupo.position.x / 10) + (toque ? bal * .35 * seg * solto : mx * .55 * seg), 0)
    lascas.visible = quebra < .995; cabeca.visible = quebra > .02
    for (let j = 0; j < NP; j++) { const v = pv[j]; pp[j * 3 + 1] += (reduzido ? 0 : v[0] * dt * 2); pp[j * 3] += Math.sin(agora / 2400 + v[1]) * dt * .04; if (pp[j * 3 + 1] > 2.6) pp[j * 3 + 1] = -2.6 }
    pg.attributes.position.needsUpdate = true
    rd.render(cena, cam)
  }
  raf = requestAnimationFrame(passo)
  return () => { vivo = false; cancelAnimationFrame(raf); removeEventListener('pointermove', mexe); env.dispose(); rd.dispose() }
}
