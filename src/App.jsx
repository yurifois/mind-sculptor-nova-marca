import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { startChrome } from './chrome.js'

const whatsapp = 'https://wa.me/5561993291126'

const etapas = [
  ['DIAGNÓSTICO', 'Negócio, margem, cliente e gargalo, antes de qualquer peça.'],
  ['ESTRATÉGIA', 'Oferta, mensagem, canais e prioridades, na ordem em que dão dinheiro.'],
  ['EXECUÇÃO', 'Conteúdo, design, página, mídia e automação entram no ar como um sistema só.'],
  ['EVOLUÇÃO', 'Os dados dizem o que manter, corrigir, testar e escalar.'],
]

const frentes = [
  ['SOCIAL', 'Redes', 'Perfis que parecem marca, não mural de post.'],
  ['CONTEÚDO', 'Conteúdo', 'Pauta, roteiro e arte saindo do mesmo lugar.'],
  ['IDENTIDADE', 'Design', 'Logo, paleta e tom que ninguém confunde.'],
  ['SITES', 'Páginas', 'Apresenta, convence e fecha no mesmo lugar.'],
  ['SISTEMAS', 'Sistemas', 'Sob medida para o que hoje roda no improviso.'],
  ['MÍDIA', 'Tráfego', 'Meta e Google com verba que volta em venda.'],
  ['BUSCA', 'SEO', 'Ser encontrado quando o cliente procura a solução.'],
  ['IA', 'Agentes', 'Automação treinada no seu jeito de vender.'],
]

const diferencas = [
  ['Post bonito, sem venda.', 'Perfil que apresenta, qualifica e fecha.'],
  ['Três fornecedores, nenhum responsável.', 'Uma equipe só, olhando para o mesmo número.'],
  ['Verba que vira curtida.', 'Verba que vira contato, proposta e venda.'],
  ['Você no WhatsApp, no anúncio e no relatório.', 'Sistema rodando por trás; você só decide.'],
]

const Seta = () => <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M6 4h6v6" fill="none" stroke="currentColor" strokeWidth="1.6"/></svg>

function Logo() {
  return <a className="logo" href="#topo" aria-label="Mind Sculptor, início">
    <img src="/art/logo-head-color-3d-v4.webp" alt="" width="58" height="42"/>
    <span>MIND SCULPTOR</span>
  </a>
}

function Hero() {
  const [step, setStep] = useState(0)
  useEffect(() => { const id = setInterval(() => setStep(s => (s + 1) % 4), 2600); return () => clearInterval(id) }, [])
  const arc = 2 * Math.PI * 92
  return <section className="hero" id="topo">
    <header className="top">
      <Logo/>
      <nav className="menu" data-chrome data-r="pill" data-intro data-delay=".05" aria-label="Seções">
        <a href="#frentes">Frentes</a><a href="#processo">Processo</a><a href="#encaixe">Encaixe</a><a href="#diferenca">Diferença</a><a href="#contato">Contato</a>
      </nav>
      <a className="pill top-cta" href="#contato" data-orange data-chrome data-r="pill" data-intro data-delay=".12">Diagnóstico gratuito <Seta/></a>
    </header>

    <div className="hero-grid">
      <div className="hero-copy reveal-intro">
        <p className="label">✦ Estratégia em forma líquida</p>
        <h1>Não é agência.<br/>É escultura<br/><em>de marca.</em></h1>
        <p className="lead">Mais de 10 anos de marketing e 30+ clientes atendidos, agora com uma agência inteira por trás.</p>
        <div className="hero-actions">
          <a className="pill big" href="#contato" data-tint data-chrome data-r="pill" data-intro data-delay=".2">Quero meu diagnóstico <Seta/></a>
          <a className="play" href="#encaixe" aria-label="Ver o encaixe" onClick={() => setTimeout(() => dispatchEvent(new Event("manifesto:play")), 700)}>
            <span className="play-ball" data-chrome data-r="pill" data-intro data-delay=".26"><svg width="18" height="20" viewBox="0 0 18 20"><path d="M2 1 17 10 2 19Z" fill="#fff"/></svg></span>
            <span><b>Ver o encaixe</b><small>00:21 · A MARCA</small></span>
          </a>
        </div>
      </div>

      <ol className="hero-index reveal-intro" aria-label="Etapas">
        {etapas.map(([nome], i) => <li key={nome} className={i === step ? 'on' : ''}>
          <span>0{i + 1} {nome}</span><i data-chrome data-r="pill" data-intro data-delay={.3 + i * .05}/>
        </li>)}
      </ol>

      <div className="core" data-chrome data-line data-r="58" data-b="26" data-rip="1" data-intro data-delay=".08">
        <div className="core-in reveal-intro">
          <div className="core-head"><b>MIND SCULPTOR</b><span>NÚCLEO</span><em className="tag">● BRASÍLIA · DF</em></div>
          <div className="dial" aria-hidden="true">
            <svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="92" className="ticks"/><circle cx="100" cy="100" r="92" className="arc" style={{ strokeDasharray: arc, strokeDashoffset: arc * (1 - (step + 1) / 4) }}/></svg>
            <b>0{step + 1}</b><small>{etapas[step][0]}</small>
          </div>
          <p className="core-label">CLIENTES ATENDIDOS</p>
          <p className="core-big">30<span>+</span></p>
          <div className="core-stats">
            <div><b>10+</b><small>ANOS DE MARKETING</small></div>
            <div><b>3</b><small>ANOS DE AGÊNCIA</small></div>
            <div><b>8</b><small>FRENTES INTEGRADAS</small></div>
          </div>
        </div>
      </div>
    </div>

    <p className="hero-foot reveal-intro"><span>BRASÍLIA · TODO O BRASIL</span>{frentes.map(f => <b key={f[1]}>{f[1]}</b>)}</p>
  </section>
}

function Frentes() {
  return <section className="sec" id="frentes">
    <div className="sec-head">
      <p className="label">✦ As frentes</p>
      <h2>Uma mente. <em>Oito formas.</em></h2>
      <p className="side">A mesma estratégia, fundida na forma que cada frente pede.</p>
    </div>
    <div className="cards">
      {frentes.map(([tag, nome, linha], i) => <article className="card" key={nome} data-chrome data-line data-r="44" data-b="20" data-rip=".6" data-delay={(i % 4) * .12}>
        <div className="card-top"><span>0{i + 1}</span><em className="tag">● {tag}</em></div>
        <h3>{nome}</h3>
        <p>{linha}</p>
        <a className="card-go" href="#contato" aria-label={`Falar sobre ${nome}`}><Seta/></a>
      </article>)}
    </div>
    <p className="sec-foot"><span>Toda frente sai do mesmo diagnóstico, da mesma estratégia e da mesma equipe.</span><a href="#contato">Montar o meu sistema <Seta/></a></p>
  </section>
}

function Processo() {
  return <section className="sec" id="processo">
    <div className="sec-head">
      <p className="label">✦ O processo</p>
      <h2>Uma matéria. <em>Quatro moldes.</em></h2>
      <p className="side">Você enxerga o que entra, o que decidimos, o que vai ao ar e como evolui.</p>
    </div>
    <ol className="flow">
      {etapas.map(([nome, txt], i) => <li key={nome}>
        <div className="node" data-chrome data-r="pill" data-b="30" data-delay={i * .15}><b>0{i + 1}</b></div>
        {i < 3 && <span className="bridge" data-chrome data-r="pill" data-b="7" data-delay={i * .15 + .1}/>}
        <h3>{nome}</h3><p>{txt}</p>
      </li>)}
    </ol>
  </section>
}

function Manifesto() {
  // o filme do manifesto toca quando a seção aparece; "Ver o manifesto" recomeça do início
  const ref = useRef(null)
  useEffect(() => {
    const v = ref.current; if (!v) return
    const io = new IntersectionObserver(([e]) => { e.isIntersecting ? v.play().catch(() => {}) : v.pause() }, { threshold: .35 })
    io.observe(v)
    const on = () => v.classList.add('on')
    v.addEventListener('playing', on)
    const again = () => { v.currentTime = 0; v.play().catch(() => {}) }
    addEventListener('manifesto:play', again)
    return () => { io.disconnect(); v.removeEventListener('playing', on); removeEventListener('manifesto:play', again) }
  }, [])
  return <section className="sec manifesto" id="encaixe">
    <h2 className="sr-only">O encaixe: toda marca é um quebra-cabeça. Cada peça no lugar certo. Escultura de marca.</h2>
    <div className="frame" data-chrome data-line data-r="46" data-b="16">
      <div className="frame-media" onClick={() => { const v = ref.current; v && (v.paused ? v.play().catch(() => {}) : v.pause()) }}>
        <video ref={ref} muted loop playsInline autoPlay preload="auto" poster="/video/encaixe-luz.jpg" aria-label="Filme: as peças de quebra-cabeça do logo chegam em metal prata, encaixam no lugar certo e ganham as cores da Mind Sculptor">
          <source src="/video/encaixe-luz-cel.mp4" media="(max-width: 760px)" type="video/mp4"/>
          <source src="/video/encaixe-luz.mp4" type="video/mp4"/>
        </video>
      </div>
    </div>
  </section>
}

function Diferenca() {
  return <section className="sec" id="diferenca">
    <div className="sec-head">
      <p className="label">✦ A diferença</p>
      <h2>Peça solta vira custo. <em>Sistema vira venda.</em></h2>
    </div>
    <ul className="diff">
      {diferencas.map(([sem, com], i) => <li key={sem}>
        <span className="sem"><small>SEM SISTEMA</small><s>{sem}</s></span>
        <span className="com" data-chrome data-line data-r="pill" data-b="13" data-delay={i * .1}><small>COM A MIND SCULPTOR</small><b className="metal-txt">{com}</b></span>
      </li>)}
    </ul>
  </section>
}

function Contato() {
  const [status, setStatus] = useState('Ao enviar, o WhatsApp abre com a sua mensagem já escrita.')
  const submit = e => {
    e.preventDefault()
    const form = e.currentTarget, data = new FormData(form)
    if (data.get('website')) return
    if (!form.checkValidity()) { form.reportValidity(); setStatus('Faltou preencher os campos obrigatórios e a autorização.'); return }
    const lines = ['Olá! Vim pelo site e quero um diagnóstico gratuito.', '', `Nome: ${data.get('nome')}`, `WhatsApp: ${data.get('telefone')}`]
    if (data.get('empresa')) lines.push(`Empresa/@: ${data.get('empresa')}`)
    lines.push(`Preciso de: ${data.get('interesse')}`)
    if (data.get('investimento')) lines.push(`Investimento previsto: ${data.get('investimento')}`)
    if (data.get('objetivo')) lines.push(`Objetivo: ${data.get('objetivo')}`)
    window.open(`${whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer')
    setStatus('Pronto! O WhatsApp abriu com a sua mensagem. Respondemos em até 24h úteis.')
  }
  return <section className="sec contato" id="contato">
    <div className="close-copy">
      <p className="label">✦ Diagnóstico gratuito</p>
      <h2>Traga a sua matéria.<br/>Nós esculpimos <em>a forma.</em></h2>
      <p className="lead">Diagnóstico gratuito do seu perfil, site e presença: os três gargalos que travam a sua venda.</p>
      <ul className="checks">
        <li>Análise do perfil, do site e da presença digital atual</li>
        <li>Os três gargalos que mais travam a venda hoje</li>
        <li>Proposta com escopo e valor fechados, se fizer sentido</li>
        <li>Zero compromisso: se não for a hora, a gente fala</li>
      </ul>
    </div>
    <div className="disc-wrap" aria-hidden="true">
      <div className="disc" data-chrome data-r="pill" data-b="34" data-rip="1.2"><img src="/art/logo-head-color-3d-v4.webp" alt=""/></div>
      <svg className="disc-ring" viewBox="0 0 200 200"><circle cx="100" cy="100" r="96"/></svg>
      <i className="orb o1" data-chrome data-r="pill"/><i className="orb o2" data-chrome data-r="pill"/><i className="orb o3" data-chrome data-r="pill"/>
    </div>
    <form className="form" onSubmit={submit} noValidate>
      <div className="row">
        <label><span>SEU NOME *</span><input name="nome" required autoComplete="name" placeholder="Como podemos chamar você?"/></label>
        <label><span>WHATSAPP *</span><input name="telefone" required inputMode="tel" autoComplete="tel" placeholder="(61) 99999-9999"/></label>
      </div>
      <label><span>EMPRESA OU @ DO INSTAGRAM</span><input name="empresa" autoComplete="organization" placeholder="Nome da empresa ou perfil"/></label>
      <label><span>O QUE VOCÊ PRECISA AGORA? *</span><select name="interesse" required defaultValue=""><option value="" disabled>Selecione</option><option>Gestão de redes sociais</option><option>Criação de conteúdo</option><option>Design e identidade visual</option><option>Site ou landing page</option><option>Aplicativo ou sistema</option><option>Tráfego pago</option><option>Tráfego orgânico / SEO</option><option>Treinamento em IA para a equipe</option><option>Gestão completa de marketing</option><option>Ainda não sei, preciso de ajuda</option></select></label>
      <label><span>INVESTIMENTO MENSAL PREVISTO</span><select name="investimento" defaultValue=""><option value="">Selecione</option><option>Ainda estou avaliando</option><option>Até R$ 1.500 / mês</option><option>R$ 1.500 a R$ 3.000 / mês</option><option>R$ 3.000 a R$ 6.000 / mês</option><option>Acima de R$ 6.000 / mês</option></select></label>
      <label><span>QUAL O SEU OBJETIVO EM UMA FRASE?</span><textarea name="objetivo" rows="2" placeholder="O que precisa mudar primeiro?"/></label>
      <input className="hp" type="text" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true"/>
      <label className="consent"><input type="checkbox" name="consentimento" required/><span>Autorizo a Mind Sculptor a entrar em contato pelo WhatsApp com as informações que enviei.</span></label>
      <button className="pill big" type="submit" data-tint data-chrome data-r="pill">Quero meu diagnóstico <Seta/></button>
      <small className="status" aria-live="polite">{status}</small>
    </form>
  </section>
}

export default function App() {
  const canvas = useRef(null)
  const fundo = new URLSearchParams(location.search).get('fundo') || 'cinema'
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    // ?metal=laranja (tudo laranja) · ?metal=prata (sem laranja) · padrão: prata com os botões de ação em laranja
    const q = new URLSearchParams(location.search)
    document.documentElement.dataset.fundo = fundo
    const metal = q.get('metal')
    // padrão: metal todo prata; o laranja fica nos títulos (CSS). ?metal=misto devolve os botões laranja.
    const stop = startChrome(canvas.current, { reduced, tint: metal === 'laranja' ? 1 : metal === 'misto' ? 0 : -1, shadow: ['grafite', 'cinema'].includes(fundo) ? .36 : .16, light: ['grafite', 'cinema'].includes(fundo) ? 0 : 1 })
    let lenis, raf
    if (!reduced) {
      lenis = new Lenis({ lerp: .11 })
      window.__lenis = lenis
      const loop = t => { lenis.raf(t); raf = requestAnimationFrame(loop) }
      raf = requestAnimationFrame(loop)
      document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
        const id = a.getAttribute('href'); if (id.length < 2) return
        e.preventDefault(); if (!(window.__goSection && window.__goSection(id))) lenis.scrollTo(id === '#topo' ? 0 : id, { offset: -20 })
      }))
    }
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: .15 })
    document.querySelectorAll('.sec').forEach(s => io.observe(s))
    return () => { stop(); cancelAnimationFrame(raf); lenis?.destroy(); io.disconnect() }
  }, [])
  return <>
    {fundo === 'cinema' && <div className="bg-cinema" aria-hidden="true">
      <video autoPlay muted loop playsInline poster="/video/fundo-corredor.jpg">
        <source src="/video/fundo-corredor-cel.mp4" media="(max-width: 760px)" type="video/mp4"/>
        <source src="/video/fundo-corredor.mp4" type="video/mp4"/>
      </video>
    </div>}
    <div className="chrome-wrap" aria-hidden="true"><canvas ref={canvas} className="chrome"/></div>
    <main>
      <Hero/><Frentes/><Processo/><Manifesto/><Diferenca/><Contato/>
      <footer className="foot">
        <span>© 2026 MIND SCULPTOR</span><span>BRASÍLIA/DF · TODO O BRASIL</span>
        <a href={whatsapp} target="_blank" rel="noopener noreferrer">(61) 99329-1126 · WHATSAPP</a>
      </footer>
    </main>
    <a className="wa" href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Falar com a Mind Sculptor no WhatsApp" data-chrome data-r="pill">
      <svg width="22" height="22" viewBox="0 0 24 24"><defs><linearGradient id="wa-or" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#cf4300"/><stop offset=".28" stopColor="#ee5600"/><stop offset=".58" stopColor="#ff6f12"/><stop offset=".8" stopColor="#ff8a2e"/><stop offset="1" stopColor="#ff6a0a"/></linearGradient></defs><path fill="url(#wa-or)" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.2Z"/></svg>
    </a>
  </>
}
