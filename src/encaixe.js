// Encaixe das seções no computador: cada gesto da roda leva à seção vizinha, que para inteira na tela e segura um instante.
// Seção mais alta que a tela rola solta por dentro e só passa adiante na borda.
// No celular o encaixe é do próprio aparelho (scroll-snap no estilo.css), sem JavaScript no caminho do dedo.
const DURA = 1.15, SEGURA = 380
const curva = x => (x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2)

export function encaixar(lenis) {
  const secs = [...document.querySelectorAll('.cena')]
  let indo = false, chegou = 0, ultimo = 0, forca = 0, soma = 0, parado = 0
  const topo = i => secs[i].getBoundingClientRect().top + scrollY
  const atual = () => { let m = 0; secs.forEach((s, i) => { if (topo(i) <= scrollY + innerHeight * .5) m = i }); return m }
  const fundo = i => Math.max(topo(i), topo(i) + secs[i].offsetHeight - innerHeight)
  const vai = (y, dura = DURA) => {
    indo = true; soma = 0
    lenis.scrollTo(y, { duration: dura, easing: curva, lock: true, force: true, onComplete: () => { indo = false; chegou = performance.now() } })
  }
  const passa = dir => { // devolve true quando trocou de seção
    const i = atual()
    if (dir > 0 && scrollY >= fundo(i) - 3) { if (secs[i + 1]) vai(topo(i + 1)); return true }
    if (dir < 0 && scrollY <= topo(i) + 3) { if (secs[i - 1]) vai(fundo(i - 1)); return true }
    return false
  }
  // devolve false quando o encaixe cuida do gesto; true deixa a rolagem suave normal agir
  const roda = ({ deltaY, event }) => {
    if (event.ctrlKey || !deltaY) return true
    const agora = performance.now(), d = Math.abs(deltaY), pausa = agora - ultimo, cresceu = d > forca * 1.6 + 4
    ultimo = agora; forca = d
    if (indo) { event.preventDefault(); return false }
    // segura ao chegar e ignora o embalo que sobra do touchpad
    if (agora - chegou < SEGURA || (agora - chegou < 1800 && pausa < 90 && !cresceu)) { event.preventDefault(); return false }
    if (pausa > 250) soma = 0
    const dir = Math.sign(deltaY), i = atual()
    const borda = dir > 0 ? scrollY >= fundo(i) - 3 : scrollY <= topo(i) + 3
    if (borda) {
      event.preventDefault(); soma += deltaY
      if (Math.abs(soma) >= 50) passa(dir)
      return false
    }
    const lim = dir > 0 ? fundo(i) : topo(i) // por dentro da seção alta: não deixa passar da borda
    if ((lenis.targetScroll + deltaY - lim) * dir > -90) { event.preventDefault(); vai(lim, .5); return false }
    return true
  }
  const tecla = e => {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('input,select,textarea,button,a')) return
    const dir = { ArrowDown: 1, PageDown: 1, ' ': e.shiftKey ? -1 : 1, ArrowUp: -1, PageUp: -1 }[e.key]
    if (!dir) return
    if (indo || passa(dir)) { e.preventDefault(); return }
    e.preventDefault(); const i = atual(), y = scrollY + dir * innerHeight * .6; vai(dir > 0 ? Math.min(y, fundo(i)) : Math.max(y, topo(i)), .6)
  }
  // rede de segurança: barra de rolagem, Tab ou janela redimensionada deixaram a seção no meio do caminho
  const ajeita = () => {
    if (indo || lenis.isScrolling) { espera(); return }
    const i = atual(), y = Math.min(fundo(i), Math.max(topo(i), scrollY))
    if (Math.abs(y - scrollY) > 2) vai(y, .7)
  }
  const espera = () => { clearTimeout(parado); parado = setTimeout(ajeita, 220) }
  addEventListener('keydown', tecla); addEventListener('scroll', espera, { passive: true }); addEventListener('resize', espera)
  return { roda, parar: () => { clearTimeout(parado); removeEventListener('keydown', tecla); removeEventListener('scroll', espera); removeEventListener('resize', espera) } }
}
