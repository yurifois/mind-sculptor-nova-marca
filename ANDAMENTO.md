# Site novo da Mind Sculptor (mármore) · branch `novo-site-marmore`

Escolhido por Yuri em 27/12/2026: cards 79 + 85, com a cabeça do logo esculpida em mármore. **Não publicado: esperar o ok dele.**

## Tabela de cenas (um objeto só, camada fixa)
| Seção | Onde está a cabeça | O que acontece |
|---|---|---|
| Abertura | direita, grande | bloco bruto |
| Ideia | direita | bloco quebra, lascas caem |
| Processo | direita | cabeça formada, gira 360° |
| Frentes | pequena, alto à direita | gira, laranja começa |
| O que muda | centro, entre antes e depois | gira, 40% laranja |
| Números | enorme, ao fundo | gira, 66% laranja |
| Contato | direita, fixa | toda laranja, segue o mouse |
| Fim | pequena, entre as mãos | toda laranja |

## Arquivos
- `src/cabeca.js`: motor 3D. Lugar e tamanho: `.ninho` no CSS; pose: atributos `data-*` em `src/App.jsx`. `src/estilo.css`: tokens no `:root`.
- `public/marmore/`: `cabeca.bin` (peças e lascas) e `pedra.webp` (veios). Feitos por `previa/trabalho/` (`tracar.py` → `exportar.py` no Blender; `textura.py`), pasta só local.
- `src/encaixe.js`: seção encaixa na tela (computador); no celular é `scroll-snap` no CSS, de propósito, para não travar o dedo.
- Testes: `previa/trabalho/fotos.py` e `testes.py`. Versão antiga (metal): `previa/versao-metal/` e branch `main`.

## Exceções ao guia (template ou pedido do Yuri)
- Laranja em títulos e textos, não só em ações: pedido do Yuri. Botões em caixa normal e duas fontes sem serifa: template.
- Espaço de 96px entre seções e letra de 88px na abertura: escala do template.

## Falta
- Baixar as 2 imagens das mãos para o projeto (hoje carregam do endereço do template).
- Testar num celular de verdade. Retoques do Yuri. Publicar só com o ok.
