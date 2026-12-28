export const BOTOES = [
  ['B1', 'Cápsula com seta', 'A seta atravessa o círculo com o mouse em cima.'],
  ['B2', 'Bloco de mármore', 'Pedra talhada. O laranja sobe por dentro, como na cabeça.'],
  ['B3', 'Peça que encaixa', 'O quebra-cabeça do seu logo. As duas peças se juntam.'],
  ['B4', 'Vidro âmbar', 'Vidro aceso por dentro, com um brilho que passa sozinho.'],
  ['B5', 'Tecla grossa', 'Tem altura de verdade e afunda quando clica.'],
  ['B6', 'Fio de brasa', 'Escuro, com uma luz laranja correndo pela borda.'],
]
const Seta = () => <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
export function Botao({ id, mini, children, ...resto }) {
  if (id === 'B1') return mini ? <button type="button" className="bt" {...resto}>{children}</button>
    : <button type="button" className="bt fogo" {...resto}><span>{children}</span><i className="bola"><Seta/></i></button>
  return <button type="button" className={`op ${id.toLowerCase()} ${mini ? 'mini' : ''}`} {...resto}><i className="corpo"/><span>{children}</span><i className="ponta"><Seta/></i></button>
}
