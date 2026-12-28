# Site novo da Mind Sculptor (mármore)

Escolhido por Yuri em 27/12/2026: cards 79 + 85, com a cabeça do logo esculpida em mármore. **Publicado em 27/12/2026 com o ok dele.**

## Tabela de cenas (um objeto só, camada fixa)
| Seção | Onde está a cabeça | O que acontece |
|---|---|---|
| Abertura | direita, grande | bloco bruto |
| Ideia | direita | bloco quebra, lascas caem |
| Processo | direita | cabeça formada, gira 360° |
| Frentes | pequena, alto à direita | gira e enche de 8% a 40% conforme a frente acesa |
| O que muda | centro, entre antes e depois | gira, 40% laranja |
| Números | enorme, ao fundo | gira, 66% laranja |
| Dúvidas (nova) | direita | parada, 85% laranja, segue o mouse |
| Contato | direita, fixa | toda laranja, segue o mouse |
| Fim | pequena, entre as mãos | toda laranja |

## Melhorias com as duas galerias (28/12/2026) — ramo `melhorias-galerias`, NÃO publicado, falta o ok do Yuri
| Seção | O que estava fraco | O que mudou | De onde veio |
|---|---|---|---|
| Botões | comuns | círculo com seta que atravessa no hover | CopIA `cmp--bt-hover-mouse-com-circulo-laranja-1031` |
| Abertura | sem apoio ao botão | "Gratuito. Resposta em até 24h úteis." | galeria do Yuri, kit-071 |
| Processo | no celular a cabeça cobria a última etapa | cabeça abaixo do texto | ajuste próprio |
| Frentes | lista parada, tudo ia para o mesmo link | número vazado que enche; a cabeça enche junto; clique marca o serviço no formulário | CopIA `sec--S46-servicos` |
| O que muda | pequena e vazia | cartões ligados por um fio que passa na cabeça | CopIA `sec--S18-rumo-certo` |
| Números | no celular os cartões tapavam a cabeça | cartões embaixo, cabeça no meio | ajuste próprio |
| Dúvidas | não existia | 5 perguntas, só com fatos que já estavam no site | galeria do Yuri, kit-077 (abre e fecha feito aqui) |
| Final | sem chamada | "Vamos tirar o excesso?" + botão do WhatsApp | galeria do Yuri, kit-078 |

- CopIA: 4 buscas, 4 fichas vistas, **3 códigos** (guardados em `previa/copia/`, fora do site). Usados como referência: nada de scripts ou fontes externas entrou.
- Fundo e 3D: nada novo. A cabeça já é o objeto; outro fundo animado brigaria com ela.
- Peças em `src/pecas.jsx`. Teste: `previa/trabalho/pecas.py`.

## Arquivos
- `src/cabeca.js`: motor 3D. Lugar e tamanho: `.ninho` no CSS; pose: atributos `data-*` em `src/App.jsx`. `src/estilo.css`: tokens no `:root`.
- `public/marmore/`: `cabeca.bin` (peças e lascas) e `pedra.webp` (veios). Feitos por `previa/trabalho/` (`tracar.py` → `exportar.py` no Blender; `textura.py`), pasta só local.
- `src/encaixe.js`: seção encaixa na tela (computador); no celular é `scroll-snap` no CSS, de propósito, para não travar o dedo.
- Testes: `previa/trabalho/fotos.py` e `testes.py`. Versão antiga (metal): `previa/versao-metal/` e commit `ddcc0d9`.

## Exceções ao guia (template ou pedido do Yuri)
- Laranja em títulos e textos, não só em ações: pedido do Yuri. Botões em caixa normal e duas fontes sem serifa: template.
- Espaço de 96px entre seções e letra de 88px na abertura: escala do template.

## Falta
- Do Yuri: ok para publicar; depoimentos reais com autorização (o site não tem prova de cliente); conferir as respostas das dúvidas.
- Testar num celular de verdade. Retoques do Yuri.
