import { useEffect, useRef, useState } from 'react'
const etapas = [
  ['Diagnóstico', 'Negócio, margem, cliente e gargalo, antes de qualquer peça.'],
  ['Estratégia', 'Oferta, mensagem, canais e prioridades, na ordem em que dão dinheiro.'],
  ['Execução', 'Conteúdo, design, página, mídia e automação entram no ar como um sistema só.'],
  ['Evolução', 'Os dados dizem o que manter, corrigir, testar e escalar.'],
]
const numeros = [[30, '+', 'clientes atendidos'], [10, '+', 'anos de marketing'], [3, '', 'anos de agência'], [8, '', 'frentes integradas']]

// passa pelas etapas uma vez quando a seção entra; o clique da pessoa assume
function usePasso(ms, fim = 3) {
  const sec = useRef(null), rel = useRef(0), [i, setI] = useState(0)
  const pega = n => { clearInterval(rel.current); setI(n) }
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setI(fim); return }
    const io = new IntersectionObserver(([e]) => {
      clearInterval(rel.current); if (!e.isIntersecting) { setI(0); return }
      let n = 0; rel.current = setInterval(() => { n++; if (n > 3) { clearInterval(rel.current); setI(fim) } else setI(n) }, ms)
    }, { threshold: .55 })
    io.observe(sec.current); return () => { io.disconnect(); clearInterval(rel.current) }
  }, [])
  return [sec, i, pega]
}
function Conta({ n, s }) {
  const el = useRef(null), [v, setV] = useState(n)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf; const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); const t0 = performance.now()
      const f = a => { const u = Math.min(1, Math.max(0, (a - t0) / 1300)); setV(Math.round(n * (1 - (1 - u) ** 3))); if (u < 1) raf = requestAnimationFrame(f) }; raf = requestAnimationFrame(f) }, { threshold: .5 })
    io.observe(el.current); return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [])
  return <strong ref={el}>{v}{s && <em>{s}</em>}</strong>
}

export function E1() {
  const [sec, i, pega] = usePasso(1100)
  return <section className="cena escuro e1" id="e1" data-cena data-op="E1" ref={sec}>
    <i className="ninho" data-giro="1" aria-hidden="true"/>
    <h2 className="titulao">Uma matéria. <em>Quatro etapas.</em></h2>
    <ol style={{ '--p': (i + 1) / 4 }}>{etapas.map(([a, b], k) => <li key={a} data-foi={k <= i || undefined} onPointerEnter={e => e.pointerType === 'mouse' && pega(k)}><b className="n">{k + 1}</b><h3>{a}</h3><p>{b}</p></li>)}</ol>
  </section>
}
export function E2() {
  const [sec, i, pega] = usePasso(2300)
  return <section className="cena escuro e2" id="e2" data-cena data-op="E2" ref={sec}>
    <i className="ninho" data-quebra={[.2, .5, .72, 1][i]} data-giro={i === 3 ? 1 : 0} data-lado="-.2" aria-hidden="true"/>
    <h2>Uma matéria. <em>Quatro etapas.</em></h2>
    <div className="palavra" key={i} aria-live="polite"><strong>{etapas[i][0]}</strong><p>{etapas[i][1]}</p></div>
    <div className="abas">{etapas.map(([a], k) => <button type="button" key={a} aria-pressed={k === i} data-foi={k <= i || undefined} onClick={() => pega(k)}><i/><span>{k + 1}</span> <span className="nome">{a}</span></button>)}</div>
  </section>
}
export function E3() {
  const [sec, i, pega] = usePasso(1500, 0)
  return <section className="cena fogueira e3" id="e3" data-cena data-op="E3" ref={sec}>
    <i className="ninho" data-giro="1" aria-hidden="true"/>
    <h2 className="titulao">Uma matéria. <em>Quatro etapas.</em></h2>
    <div className="placas">{etapas.map(([a, b], k) => <button type="button" key={a} aria-expanded={k === i} onClick={() => pega(k)} onPointerEnter={e => e.pointerType === 'mouse' && pega(k)}><b className="n">{k + 1}</b><span className="nome">{a}</span><span className="diz"><span>{b}</span></span></button>)}</div>
  </section>
}
export function N1() {
  const [p, ...resto] = numeros
  return <section className="cena escuro n1" id="n1" data-cena data-op="N1">
    <i className="ninho" data-giro="1" data-enche=".66" aria-hidden="true"/>
    <h2>Quem esculpe <em>já fez isso muitas vezes.</em></h2>
    <div className="maior"><Conta n={p[0]} s={p[1]}/><span>{p[2]}</span></div>
    <ul>{resto.map(([n, s, t]) => <li key={t}><Conta n={n} s={s}/><span>{t}</span></li>)}</ul>
  </section>
}
export function N2() {
  return <section className="cena escuro n2" id="n2" data-cena data-op="N2">
    <i className="ninho" data-giro="1" data-enche=".66" aria-hidden="true"/>
    <h2>Quem esculpe <em>já fez isso muitas vezes.</em></h2>
    <ul>{numeros.map(([n, s, t]) => <li key={t}><Conta n={n} s={s}/><span>{t}</span></li>)}</ul>
  </section>
}
export function N3() {
  return <section className="cena claro n3" id="n3" data-cena data-op="N3">
    <h2>Quem esculpe <em>já fez isso muitas vezes.</em></h2>
    <div className="roda"><i className="ninho" data-giro="1" data-enche=".66" aria-hidden="true"/>{numeros.map(([n, s, t]) => <div key={t} className="canto"><Conta n={n} s={s}/><span>{t}</span></div>)}</div>
  </section>
}
