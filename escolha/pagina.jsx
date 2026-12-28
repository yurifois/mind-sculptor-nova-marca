// Página só para o Yuri escolher botões e seções. Não entra no que é publicado (o build usa só o index.html).
import { createRoot } from 'react-dom/client'
import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import '@fontsource-variable/archivo/wdth.css'
import '@fontsource-variable/inter-tight'
import 'lenis/dist/lenis.css'
import '../src/estilo.css'
import './escolha.css'
import { iniciarCabeca } from '../src/cabeca.js'
import { encaixar } from '../src/encaixe.js'
import { Botao, BOTOES } from './botoes.jsx'
import { E1, E2, E3, N1, N2, N3 } from './secoes.jsx'

const NOMES = { E1: 'Linha do tempo', E2: 'Uma etapa por vez', E3: 'Placas no laranja', N1: 'Número gigante', N2: 'Tela dividida', N3: 'Cabeça no centro' }
const GRUPO = { B: 'Botão', E: 'Etapas', N: 'Números' }

function copiar(texto) { // no celular, pelo Wi-Fi, o navegador não libera o jeito moderno: usa o antigo
  if (navigator.clipboard && isSecureContext) return navigator.clipboard.writeText(texto).then(() => true, () => antigo(texto))
  return Promise.resolve(antigo(texto))
}
function antigo(texto) {
  const t = document.createElement('textarea'); t.value = texto; t.readOnly = true; t.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px'
  document.body.append(t); t.focus({ preventScroll: true }); t.setSelectionRange(0, texto.length)
  let ok = false; try { ok = document.execCommand('copy') } catch { /* mostra o texto na tela */ } t.remove(); return ok
}

function Pagina() {
  const canvas = useRef(null), [vendo, setVendo] = useState('B'), [aviso, setAviso] = useState('')
  const [esc, setEsc] = useState(() => { try { return JSON.parse(localStorage.escolha) } catch { return {} } })
  const marca = id => setEsc(e => { const n = { ...e, [id[0]]: e[id[0]] === id ? undefined : id }; try { localStorage.escolha = JSON.stringify(n) } catch { /* sem memória, segue */ } return n })
  useEffect(() => {
    const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches, parar = iniciarCabeca(canvas.current, { reduzido })
    let lenis, raf, encaixe
    if (!reduzido && !matchMedia('(pointer: coarse)').matches) {
      lenis = new Lenis({ lerp: .11, anchors: true, virtualScroll: e => (encaixe ? encaixe.roda(e) : true) }); encaixe = encaixar(lenis)
      const loop = t => { lenis.raf(t); raf = requestAnimationFrame(loop) }; raf = requestAnimationFrame(loop)
    }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('dentro'); io.unobserve(e.target) } }), { threshold: .1 })
    document.querySelectorAll('.sobe').forEach(s => io.observe(s))
    const io2 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setVendo(e.target.dataset.op) }), { rootMargin: '-49% 0px -49% 0px' })
    document.querySelectorAll('[data-op]').forEach(s => io2.observe(s))
    return () => { parar(); encaixe?.parar(); cancelAnimationFrame(raf); lenis?.destroy(); io.disconnect(); io2.disconnect() }
  }, [])
  const atual = esc.B || 'B1', texto = `${esc.B ? `Botão ${esc.B}` : 'Botão de hoje'}, ${esc.E ? `etapas ${esc.E}` : 'etapas de hoje'}, ${esc.N ? `números ${esc.N}` : 'números de hoje'}`
  const copia = async () => setAviso(await copiar(texto) ? 'Copiado! Agora cole no chat.' : 'Selecione e copie o texto acima.')
  useEffect(() => setAviso(''), [texto])
  useEffect(() => { if (!aviso.startsWith('Copiado')) return; const t = setTimeout(() => setAviso(''), 5000); return () => clearTimeout(t) }, [aviso])
  const secao = NOMES[vendo]
  return <>
    <canvas ref={canvas} className="palco" aria-hidden="true"/>
    <main>
      <section className="cena claro vitrine" id="botoes" data-cena data-op="B">
        <i className="ninho" data-giro="1" data-enche=".5" aria-hidden="true"/>
        <h1 className="sobe">Escolha <em>o que muda.</em></h1>
        <p className="lead sobe">Clique no botão que você mais gostou. Depois role: vêm 3 versões das etapas e 3 dos números. O que você não marcar fica como está hoje.</p>
        <div className="grade">{BOTOES.map(([id, nome, oque]) => <article key={id} className="carta" data-marcada={esc.B === id || undefined}>
          <header><b>{id}</b><div><h2>{nome}{id === 'B1' && <small>no ar hoje</small>}</h2><p>{oque}</p></div>
            <button type="button" className="marcar" aria-pressed={esc.B === id} onClick={() => marca(id)}>{esc.B === id ? 'Marcado' : `Escolher ${id}`}</button></header>
          {['claro', 'escuro'].map(f => <div key={f} className={`fundo ${f}`}><Botao id={id} onClick={() => marca(id)}>Quero meu diagnóstico</Botao><Botao id={id} mini onClick={() => marca(id)}>Diagnóstico gratuito</Botao></div>)}
        </article>)}</div>
      </section>

      <section className="cena claro abre provar" id="provar" data-cena data-op="P">
        <header className="topo"><span className="logo"><img src="/logo-marca.webp" alt="Mind Sculptor" width="640" height="628"/></span><nav className="menu" aria-hidden="true"><span>Processo</span><span>Frentes</span><span>Números</span><span>Dúvidas</span></nav><Botao id={atual} mini>Diagnóstico gratuito</Botao></header>
        <i className="ninho" data-quebra="0" data-lado="-.6" data-mouse=".25" aria-hidden="true"/>
        <div className="texto">
          <h2 className="titulao sobe">Não é agência. <em>É escultura de marca.</em></h2>
          <p className="lead sobe">Mais de 10 anos de marketing e 30+ clientes atendidos, agora com uma agência inteira por trás.</p>
          <Botao id={atual}>Quero meu diagnóstico</Botao>
        </div>
      </section>
      <E1/><E2/><E3/><N1/><N2/><N3/>
    </main>
    <aside className="barra" aria-label="Sua escolha">
      <div className="vendo">{secao ? <><b>{vendo}</b><span>{secao}</span><button type="button" className="marcar" aria-pressed={esc[vendo[0]] === vendo} onClick={() => marca(vendo)}>{esc[vendo[0]] === vendo ? 'Marcada' : `Escolher ${vendo}`}</button></>
        : <span>{vendo === 'P' ? `Abertura com o botão ${atual}` : 'Botões: clique para marcar'}</span>}</div>
      <nav aria-label="Ir para">{[['B', '#botoes'], ['E', '#e1'], ['N', '#n1']].map(([g, h]) => <a key={g} href={h}>{GRUPO[g]} <b>{esc[g] || 'hoje'}</b></a>)}</nav>
      <button type="button" className="copiar" onClick={copia}>Copiar minha escolha</button>
      <p className="aviso" role="status">{aviso && <><b>{texto}</b> {aviso}</>}</p>
    </aside>
  </>
}
createRoot(document.getElementById('root')).render(<Pagina/>)
