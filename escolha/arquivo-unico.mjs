// Junta uma página num arquivo só, que abre com dois cliques. Escolha: node escolha/arquivo-unico.mjs · Site: node escolha/arquivo-unico.mjs src/main.jsx Previa-do-site.html
const [entrada = 'escolha/pagina.jsx', destino = 'Escolha-botoes-e-secoes.html'] = process.argv.slice(2)
import { build } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync, writeFileSync } from 'node:fs'
const r = await build({ configFile: false, logLevel: 'error', publicDir: false, plugins: [react()], define: { 'process.env.NODE_ENV': '"production"' },
  build: { write: false, target: 'es2022', assetsInlineLimit: 1e9, cssCodeSplit: false, lib: { entry: entrada, formats: ['iife'], name: 'Escolha', cssFileName: 'e' } } })
const saida = (Array.isArray(r) ? r[0] : r).output, b64 = f => readFileSync('public/' + f).toString('base64')
let js = saida.find(o => o.type === 'chunk').code, css = String(saida.find(o => o.fileName.endsWith('.css')).source)
const n = js.length; js = js.replace(/fetch\((["'`])\/marmore\/cabeca\.bin\1\)/, () => `Promise.resolve({arrayBuffer:()=>Uint8Array.from(atob("${b64('marmore/cabeca.bin')}"),c=>c.charCodeAt(0)).buffer})`)
if (js.length === n) throw new Error('cabeca.bin não encontrado no código')
for (const f of ['marmore/pedra.webp', 'marmore/mao-esquerda.webp', 'marmore/mao-direita.webp', 'logo-marca.webp']) js = js.replaceAll('/' + f, `data:image/webp;base64,${b64(f)}`)
css = css.replaceAll('/marmore/parada.webp', `data:image/webp;base64,${b64('marmore/parada.webp')}`)
const html = `<!doctype html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Mind Sculptor</title><style>${css.replaceAll('</style', '<\\/style')}</style></head><body><div id="root"></div><script>${js.replaceAll('</script', '<\\/script')}</script></body></html>`
writeFileSync('previa/' + destino, html); console.log((html.length / 1e6).toFixed(1) + ' MB')
