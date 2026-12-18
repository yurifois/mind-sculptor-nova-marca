# Desmontagem do template MÖLT (exc-19)

Fonte: vídeo do autor (38s, 1440x810) + protótipo no Figma `g67g20n8WBCzdprJ2S34ng`.

## Como ele funciona
O efeito principal não é CSS: os botões, o menu e os cards são **objetos de cromo líquido renderizados em 3D**. O texto fica em cima, em HTML. Entre uma tela e outra, o metal se derrete e se remodela (gotas → poça → explode em fios → vira menu, botões e card).

## Telas
1. **Abertura**: duas gotas caem, viram uma poça com coroa de respingo, a poça se estica em fios até os cantos, e os fios viram:
   - logo redondo;
   - menu em pílula;
   - botão "Get access";
   - card grande à direita.
   - Texto: "Intelligence that takes *any shape.*" Sans pesada + itálico serifado. Índice lateral 01 POUR / 02 FORM / 03 FUSE / 04 SHIP. Logos de clientes no rodapé.
2. **Transição**: o card gira em ondas concêntricas e derrete numa massa que se divide em 3.
3. **"One metal. *Three forms.*"**: 3 cards de cromo (Flow / Fuse / Forge). Cada um tem uma etiqueta, um título grande, uma linha de texto, um número e um botão redondo. Há superfície com ondulação e brilho passando.
4. **Transição**: os cards ondulam, se juntam numa flor e giram até virar um disco.
5. **"Pour it into your *stack.*"**: disco de cromo no centro ("v1.0") com arco de progresso, botões-gota em volta e cards de dados à direita (128+, 5min, depoimento). CTA "Request access".

## Linguagem visual
- Fundo carvão #2b2b2c com textura fina. Cromo espelhado. Acento **lima** só no brilho de baixo de cada peça e nos CTAs.
- Tipografia: sans geométrica pesada, itálico serifado nas palavras-chave, mono pequena em caixa alta para rótulos.
- Interface mínima: rótulos mono, numeração lateral 01/02/03, linhas finas.

## Tradução para a Mind Sculptor
- Acento lima → **laranja do logo** (degradê vermelho→âmbar no brilho de baixo de cada peça).
- O logo redondo de gota → **cabeça de quebra-cabeça em cromo** (já existe em `logo-head-gray-3d-v4.webp`).
- POUR / FORM / FUSE / SHIP → **Diagnóstico / Estratégia / Execução / Evolução** (o processo real).
- "Three forms" → **8 frentes** (os 8 serviços), num carrossel ou grade de cromo.
- O metal líquido das transições: **feito em código** (WebGL: metaballs de cromo com reflexo), não em vídeo. Assim ele reage ao scroll e ao mouse e pesa pouco. Os cards e pílulas parados ficam em CSS (degradês + sombras internas), com o vídeo gerado só na abertura, se o código não chegar no nível.
