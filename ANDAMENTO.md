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

## Melhorias com as duas galerias (28/12/2026) — publicado em 28/12/2026 com o ok dele (versão anterior: commit `9038177`)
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

## Botões escolhidos pelo Yuri (28/12/2026): B6 em todo o site
- Palavras dele: "só b6 em todo site". Publicado em 28/12/2026 com o ok dele (versão anterior: commit `1a84772`). Classe `.brasa` (peça `Botao` em `src/pecas.jsx`; `grande` nos principais): menu, abertura, formulário e chamada final. O B3 ficou guardado em `escolha/`.
- Etapas e números: ele ainda não decidiu; ficam como hoje, com E1 a E3 e N1 a N3 guardadas em `escolha/`.
- Prévia que abre sem servidor: `previa/Previa-do-site.html` (`node escolha/arquivo-unico.mjs src/main.jsx Previa-do-site.html`). Teste: `previa/trabalho/botoes.py`.

## Página de escolha (28/12/2026)
- `escolha.html` + `escolha/` (só local: o build publica apenas o `index.html`). Botões B1 a B6, etapas E1 a E3, números N1 a N3; sem marcar = fica como hoje.
- Origem: B4 inspirado no botão de vidro âmbar do template 85 (galeria do Yuri); B1 é o atual; o resto é código próprio. CopIA: 1 busca, nenhum código novo (total do site: 3 de 4).
- `src/cabeca.js`: `data-quebra` e `data-giro` agora podem mudar com a seção aberta (usado na E2).
- Para abrir sem servidor: `previa/Escolha-botoes-e-secoes.html` (gerado por `node escolha/arquivo-unico.mjs`).
- Testes: `previa/trabalho/escolha.py` e `escolha_uso.py`. Depois da escolha: levar só as peças escolhidas para `src/` e publicar só com o ok dele.

## Arquivos
- `src/cabeca.js`: motor 3D. Lugar e tamanho: `.ninho` no CSS; pose: atributos `data-*` em `src/App.jsx`. `src/estilo.css`: tokens no `:root`.
- `public/marmore/`: `cabeca.bin` (peças e lascas) e `pedra.webp` (veios). Feitos por `previa/trabalho/` (`tracar.py` → `exportar.py` no Blender; `textura.py`), pasta só local.
- `src/encaixe.js`: seção encaixa na tela (computador); no celular é `scroll-snap` no CSS, de propósito, para não travar o dedo.
- Testes: `previa/trabalho/fotos.py` e `testes.py`. Versão antiga (metal): `previa/versao-metal/` e commit `ddcc0d9`.

## Exceções ao guia (template ou pedido do Yuri)
- Laranja em títulos e textos, não só em ações: pedido do Yuri. Botões em caixa normal e duas fontes sem serifa: template.
- Espaço de 96px entre seções e letra de 88px na abertura: escala do template.

## Falta
- Do Yuri: depoimentos reais com autorização (o site não tem prova de cliente); conferir as respostas das dúvidas.
- Testar num celular de verdade. Retoques do Yuri.
