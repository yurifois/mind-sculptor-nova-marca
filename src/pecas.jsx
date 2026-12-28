// Peças refeitas das galerias no visual do site. Origem de cada uma: ANDAMENTO.md.
import { useEffect, useLayoutEffect, useRef, useState } from 'react'

const Seta = () => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>

// Botão principal: duas peças do logo que se encaixam
export function Botao({ href, children, className = '', ...resto }) {
  const T = href ? 'a' : 'button'
  return <T href={href} className={`peca ${className}`} {...resto}><i className="corpo"/><span>{children}</span><i className="ponta"><Seta/></i></T>
}
// Botão do menu: escuro, com uma luz correndo pela borda
export function Brasa({ href, children }) {
  return <span className="halo"><a className="brasa" href={href}>{children}<Seta/></a></span>
}

// Ao entrar na tela, acende os itens um a um, uma única vez; o mouse ou o teclado assumem quando a pessoa mexe
function useSequencia(alvo, n, ms) {
  const [ativa, setAtiva] = useState(-1), [fim, setFim] = useState(false), relogio = useRef(0)
  const pega = i => { clearInterval(relogio.current); setFim(true); setAtiva(i) }
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setFim(true); return }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect(); let i = -1
      relogio.current = setInterval(() => { i++; if (i < n) setAtiva(i); else { clearInterval(relogio.current); setAtiva(-1); setFim(true) } }, ms)
    }, { threshold: .5 })
    io.observe(alvo.current)
    return () => { io.disconnect(); clearInterval(relogio.current) }
  }, [])
  return [ativa, pega, fim]
}

// Oito frentes: o número enche de laranja e a cabeça enche junto. O clique já deixa o serviço marcado no formulário.
export function Frentes({ itens }) {
  const sec = useRef(null), [ativa, pega, fim] = useSequencia(sec, itens.length, 520)
  const enche = ativa >= 0 ? .08 + .04 * (ativa + 1) : fim ? .4 : .08
  const marca = v => { const s = document.querySelector('[name=interesse]'); if (s) s.value = v }
  return <section className="cena claro frentes" id="frentes" data-cena ref={sec}>
    <i className="ninho" data-giro="1" data-enche={enche} aria-hidden="true"/>
    <h2 className="sobe">Uma mente. <em>Oito formas.</em></h2>
    <div className="lista" onPointerLeave={e => e.pointerType === 'mouse' && pega(-1)}>{itens.map(([a, b, servico], i) =>
      <a key={a} href="#contato" className="sobe" data-ativa={i === ativa || undefined} onClick={() => marca(servico)}
        onPointerEnter={e => e.pointerType === 'mouse' && pega(i)} onFocus={() => pega(i)}>
        <span className="num" aria-hidden="true"><span>{`0${i + 1}`}</span><span>{`0${i + 1}`}</span></span>
        <b>{a}</b><span className="desc">{b}</span><i className="bola"><Seta/></i>
      </a>)}</div>
  </section>
}

const X = () => <svg viewBox="0 0 22 22" width="22" height="22" fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="9.5"/><path d="M8 8l6 6M14 8l-6 6" strokeWidth="1.5"/></svg>
const V = () => <svg viewBox="0 0 22 22" width="22" height="22" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="9.5"/><path d="M6.8 11.3l2.9 2.9 5.6-6" strokeWidth="1.8"/></svg>

// Antes e depois: o fio sai do problema, entra na cabeça e sai como solução
export function Troca({ itens }) {
  const palco = useRef(null), ninho = useRef(null), [ativa, pega] = useSequencia(palco, itens.length, 1100), [fio, setFio] = useState(null)
  useLayoutEffect(() => {
    if (ativa < 0 || innerWidth <= 760) { setFio(null); return }
    const b = palco.current.getBoundingClientRect(), n = ninho.current.getBoundingClientRect(), li = palco.current.querySelectorAll('li')[ativa]
    const linha = li.getBoundingClientRect(), s = li.querySelector('s'), c = li.querySelector('b')
    const y = linha.top + linha.height / 2 - b.top, cy = n.top + n.height / 2 - b.top, cx = n.left + n.width / 2 - b.left, R = n.width * .34
    const x1 = li.offsetLeft + s.offsetLeft + s.offsetWidth + 6, x2 = li.offsetLeft + c.offsetLeft - 6, k = (cx - R - x1) / 2
    setFio({ w: b.width, h: b.height, x1, x2, y, d: `M${x1} ${y}C${x1 + k} ${y} ${cx - R - k} ${cy} ${cx - R} ${cy}M${cx + R} ${cy}C${cx + R + k} ${cy} ${x2 - k} ${y} ${x2} ${y}` })
  }, [ativa])
  return <section className="cena claro troca" data-cena>
    <h2 className="sobe">O que muda <em>quando alguém esculpe.</em></h2>
    <div className="antes-depois" ref={palco}>
      <i className="ninho" ref={ninho} data-giro="1" data-enche=".4" aria-hidden="true"/>
      <ul onPointerLeave={e => e.pointerType === 'mouse' && pega(-1)}>{itens.map(([sem, com], i) =>
        <li key={sem} className="sobe" data-ativa={i === ativa || undefined} onPointerEnter={e => e.pointerType === 'mouse' && pega(i)}><s><X/>{sem}</s><b><V/>{com}</b></li>)}</ul>
      {fio && <svg className="fios" viewBox={`0 0 ${fio.w} ${fio.h}`} aria-hidden="true"><path d={fio.d}/><circle cx={fio.x1} cy={fio.y} r="4"/><circle cx={fio.x2} cy={fio.y} r="4"/></svg>}
    </div>
  </section>
}

export function Duvidas({ itens }) {
  const [aberta, setAberta] = useState(0)
  return <section className="cena escuro duvidas" id="duvidas" data-cena>
    <i className="ninho" data-enche=".85" data-lado="-.3" data-mouse="1" aria-hidden="true"/>
    <div className="texto">
      <h2 className="sobe">Antes do <em>primeiro corte.</em></h2>
      <div className="perguntas sobe">{itens.map(([p, r], i) => <div key={p} className="pergunta" data-aberta={i === aberta || undefined}>
        <h3><button type="button" aria-expanded={i === aberta} aria-controls={`r${i}`} onClick={() => setAberta(i === aberta ? -1 : i)}>{p}<i className="mais" aria-hidden="true"/></button></h3>
        <div className="resposta" id={`r${i}`} inert={i !== aberta}><p>{r}</p></div>
      </div>)}</div>
    </div>
  </section>
}
