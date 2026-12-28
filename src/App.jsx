import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { iniciarCabeca } from './cabeca.js'
import { encaixar } from './encaixe.js'
import { Botao, Duvidas, Frentes, Troca } from './pecas.jsx'

const whatsapp = 'https://wa.me/5561993291126'

const etapas = [
  ['Diagnóstico', 'Negócio, margem, cliente e gargalo, antes de qualquer peça.'],
  ['Estratégia', 'Oferta, mensagem, canais e prioridades, na ordem em que dão dinheiro.'],
  ['Execução', 'Conteúdo, design, página, mídia e automação entram no ar como um sistema só.'],
  ['Evolução', 'Os dados dizem o que manter, corrigir, testar e escalar.'],
]

const frentes = [
  ['Redes', 'Perfis que parecem marca, não mural de post.', 'Gestão de redes sociais'],
  ['Conteúdo', 'Pauta, roteiro e arte saindo do mesmo lugar.', 'Criação de conteúdo'],
  ['Design', 'Logo, paleta e tom que ninguém confunde.', 'Design e identidade visual'],
  ['Páginas', 'Apresenta, convence e fecha no mesmo lugar.', 'Site ou landing page'],
  ['Sistemas', 'Sob medida para o que hoje roda no improviso.', 'Aplicativo ou sistema'],
  ['Tráfego', 'Meta e Google com verba que volta em venda.', 'Tráfego pago'],
  ['SEO', 'Ser encontrado quando o cliente procura a solução.', 'Tráfego orgânico / SEO'],
  ['Agentes', 'Automação treinada no seu jeito de vender.', 'Agentes e automação'],
]

const diferencas = [
  ['Post bonito, sem venda.', 'Perfil que apresenta, qualifica e fecha.'],
  ['Três fornecedores, nenhum responsável.', 'Uma equipe só, olhando para o mesmo número.'],
  ['Verba que vira curtida.', 'Verba que vira contato, proposta e venda.'],
  ['Você no WhatsApp, no anúncio e no relatório.', 'Sistema rodando por trás; você só decide.'],
]

const numeros = [[30, '+', 'clientes atendidos'], [10, '+', 'anos de marketing'], [3, '', 'anos de agência'], [8, '', 'frentes integradas']]

const duvidas = [
  ['O diagnóstico é gratuito mesmo?', 'É. Olhamos seu perfil, site e presença e mostramos os três gargalos que travam a sua venda.'],
  ['Preciso contratar as oito frentes?', 'Não. Você escolhe só o que precisa agora, de uma frente à gestão completa.'],
  ['E se eu não souber por onde começar?', 'Marque “Ainda não sei” no formulário. O diagnóstico vem antes de qualquer peça e mostra a ordem.'],
  ['Vocês atendem fora de Brasília?', 'Sim. A base é em Brasília/DF e o atendimento é para todo o Brasil.'],
  ['Quando vocês respondem?', 'Em até 24h úteis, pelo WhatsApp.'],
]

function Topo() {
  return <header className="topo">
    <a href="#topo" className="logo"><img src="/logo-marca.webp" alt="Mind Sculptor" width="640" height="628"/></a>
    <nav className="menu" aria-label="Seções"><a href="#processo">Processo</a><a href="#frentes">Frentes</a><a href="#numeros">Números</a><a href="#duvidas">Dúvidas</a></nav>
    <Botao href="#contato">Diagnóstico gratuito</Botao>
  </header>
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
  return <section className="cena claro contato" id="contato" data-cena>
    <i className="ninho" data-enche="1" data-mouse="1" data-lado=".22" data-fixo aria-hidden="true"/>
    <div className="texto">
      <h2 className="sobe">Traga a sua matéria. <em>Nós esculpimos a forma.</em></h2>
      <p className="lead sobe">Diagnóstico gratuito do seu perfil, site e presença: os três gargalos que travam a sua venda.</p>
    <form className="form sobe" onSubmit={submit} noValidate>
      <div className="row">
        <label><span>Seu nome *</span><input name="nome" required autoComplete="name" placeholder="Como podemos chamar você?"/></label>
        <label><span>WhatsApp *</span><input name="telefone" required inputMode="tel" autoComplete="tel" placeholder="(61) 99999-9999"/></label>
      </div>
      <label><span>Empresa ou @ do Instagram</span><input name="empresa" autoComplete="organization" placeholder="Nome da empresa ou perfil"/></label>
      <label><span>O que você precisa agora? *</span><select name="interesse" required defaultValue=""><option value="" disabled>Selecione</option><option>Gestão de redes sociais</option><option>Criação de conteúdo</option><option>Design e identidade visual</option><option>Site ou landing page</option><option>Aplicativo ou sistema</option><option>Tráfego pago</option><option>Tráfego orgânico / SEO</option><option>Agentes e automação</option><option>Treinamento em IA para a equipe</option><option>Gestão completa de marketing</option><option>Ainda não sei, preciso de ajuda</option></select></label>
      <label><span>Investimento mensal previsto</span><select name="investimento" defaultValue=""><option value="">Selecione</option><option>Ainda estou avaliando</option><option>Até R$ 1.500 / mês</option><option>R$ 1.500 a R$ 3.000 / mês</option><option>R$ 3.000 a R$ 6.000 / mês</option><option>Acima de R$ 6.000 / mês</option></select></label>
      <label><span>Qual o seu objetivo em uma frase?</span><textarea name="objetivo" rows="2" placeholder="O que precisa mudar primeiro?"/></label>
      <input className="hp" type="text" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true"/>
      <label className="consent"><input type="checkbox" name="consentimento" required/><span>Autorizo a Mind Sculptor a entrar em contato pelo WhatsApp com as informações que enviei.</span></label>
      <Botao grande type="submit">Quero meu diagnóstico</Botao>
      <small className="status" aria-live="polite">{status}</small>
    </form>
    </div>
  </section>
}

export default function App() {
  const canvas = useRef(null)
  useEffect(() => {
    const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches
    const parar = iniciarCabeca(canvas.current, { reduzido })
    let lenis, raf, encaixe
    if (!reduzido && !matchMedia('(pointer: coarse)').matches) {
      lenis = new Lenis({ lerp: .11, anchors: true, virtualScroll: e => (encaixe ? encaixe.roda(e) : true) })
      encaixe = encaixar(lenis)
      const loop = t => { lenis.raf(t); raf = requestAnimationFrame(loop) }
      raf = requestAnimationFrame(loop)
    }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('dentro'); io.unobserve(e.target) } }), { threshold: .15 })
    document.querySelectorAll('.sobe').forEach(s => io.observe(s))
    // a frase acende palavra por palavra; as mãos se aproximam no fim
    const frase = document.querySelector('.frase'), pal = [...frase.children], maos = document.querySelector('.maos')
    const rolar = () => {
      const H = innerHeight, p = Math.max(0, Math.min(1, (H * .85 - frase.getBoundingClientRect().top) / (H * .5))) * (pal.length + 3)
      pal.forEach((e, i) => { e.style.opacity = .3 + .7 * Math.max(0, Math.min(1, (p - i) / 3)) })
      const d = reduzido ? 0 : 1 - Math.max(0, Math.min(1, (H - maos.getBoundingClientRect().top) / (H * .6)))
      maos.style.setProperty('--longe', d.toFixed(3))
    }
    rolar(); addEventListener('scroll', rolar, { passive: true })
    const conta = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return
      conta.unobserve(e.target); if (reduzido) return
      const n = +e.target.dataset.n, t0 = performance.now()
      const sobe = a => { const u = Math.max(0, Math.min(1, (a - t0) / 1200)); e.target.firstChild.nodeValue = Math.round(n * (1 - (1 - u) ** 3)); if (u < 1) requestAnimationFrame(sobe) }
      requestAnimationFrame(sobe)
    }), { threshold: .6 })
    document.querySelectorAll('[data-n]').forEach(e => conta.observe(e))
    return () => { parar(); encaixe?.parar(); cancelAnimationFrame(raf); lenis?.destroy(); io.disconnect(); conta.disconnect(); removeEventListener('scroll', rolar) }
  }, [])
  return <>
    <canvas ref={canvas} className="palco" aria-hidden="true"/>
    <main>
      <section className="cena claro abre" id="topo" data-cena>
        <Topo/>
        <i className="ninho" data-quebra="0" data-lado="-.6" data-mouse=".25" aria-hidden="true"/>
        <div className="texto">
          <h1 className="sobe">Não é agência. <em>É escultura de marca.</em></h1>
          <p className="lead sobe">Mais de 10 anos de marketing e 30+ clientes atendidos, agora com uma agência inteira por trás.</p>
          <Botao grande className="sobe" href="#contato">Quero meu diagnóstico</Botao>
          <small className="nota sobe">Gratuito. Resposta em até 24h úteis.</small>
        </div>
      </section>

      <section className="cena escuro ideia" data-cena>
        <i className="ninho" data-quebra=".62" data-lado="-.15" aria-hidden="true"/>
        <div className="texto">
          <p className="frase">{'Sua marca já está dentro do bloco. A gente tira o excesso até sobrar *só *o *que *vende.'.split(' ').map((p, i) => <span key={i} className={p[0] === '*' ? 'q' : undefined}>{p.replace('*', '')} </span>)}</p>
        </div>
      </section>

      <section className="cena escuro processo" id="processo" data-cena>
        <i className="ninho" data-giro="1" aria-hidden="true"/>
        <div className="texto">
          <h2 className="sobe">Uma matéria. <em>Quatro etapas.</em></h2>
          <ol className="passos">{etapas.map(([a, b]) => <li key={a} className="sobe"><b>{a}</b><span>{b}</span></li>)}</ol>
        </div>
      </section>

      <Frentes itens={frentes}/>

      <Troca itens={diferencas}/>

      <section className="cena escuro numeros" id="numeros" data-cena>
        <i className="ninho" data-giro="1" data-enche=".66" data-luz=".62" aria-hidden="true"/>
        <h2 className="sobe">Quem esculpe <em>já fez isso muitas vezes.</em></h2>
        <div className="cartoes">{numeros.map(([n, s, t]) => <div key={t} className="cartao sobe"><strong data-n={n}>{n}<em>{s}</em></strong><span>{t}</span></div>)}</div>
      </section>

      <Duvidas itens={duvidas}/>

      <Contato/>

      <section className="cena escuro fim" data-cena>
        <div className="chamada">
          <h2 className="sobe">Vamos tirar <em>o excesso?</em></h2>
          <Botao grande className="sobe" href={whatsapp} target="_blank" rel="noopener noreferrer">Chamar no WhatsApp</Botao>
        </div>
        <div className="maos" aria-hidden="true">
          <i className="ninho" data-enche="1" data-mouse=".5"/>
          <img className="e" alt="" src="/marmore/mao-esquerda.webp"/>
          <img className="d" alt="" src="/marmore/mao-direita.webp"/>
        </div>
        <div className="gigante" aria-hidden="true">Mind Sculptor</div>
        <footer><span>© 2026 Mind Sculptor</span><span>Brasília/DF, todo o Brasil</span><a href={whatsapp} target="_blank" rel="noopener noreferrer">(61) 99329-1126</a></footer>
      </section>
    </main>
    <a className="zap" href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Falar com a Mind Sculptor no WhatsApp"><svg width="26" height="26" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.2Z"/></svg></a>
  </>
}
