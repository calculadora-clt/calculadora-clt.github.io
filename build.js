// node build.js — gera as páginas HTML, sitemap.xml e robots.txt a partir de pages/*.js
const fs = require('fs');
const path = require('path');
const BASE = 'https://calculadora-clt.github.io';
const SITE = 'Calculadora CLT';
const hoje = new Date().toISOString().slice(0, 10);

const pages = fs.readdirSync(path.join(__dirname, 'pages')).filter((f) => f.endsWith('.js')).sort()
  .map((f) => require('./pages/' + f));
const calcs = pages.filter((p) => p.campos).sort((a, b) => a.ordem - b.ordem);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const url = (p) => BASE + '/' + (p.slug === 'index' ? '' : p.slug + '.html');

function campo(c) {
  const caixa = (controle) => `<div class="campo"><label for="c-${c.nome}">${c.rotulo}</label>${controle}</div>`;
  if (c.tipo === 'select') return caixa(`<select id="c-${c.nome}" name="${c.nome}">${c.opcoes.map(([v, t]) => `<option value="${v}"${v === c.valor ? ' selected' : ''}>${t}</option>`).join('')}</select>`);
  if (c.tipo === 'checkbox') return `<label class="check"><input type="checkbox" name="${c.nome}"${c.valor ? ' checked' : ''}> ${c.rotulo}</label>`;
  if (c.tipo === 'date') return caixa(`<input type="date" id="c-${c.nome}" name="${c.nome}" min="1900-01-01" max="2099-12-31" required${c.valor ? ` value="${c.valor}"` : ''}>`);
  return caixa(`<input type="number" id="c-${c.nome}" name="${c.nome}" inputmode="decimal" step="${c.passo || '0.01'}" min="0" value="${c.valor ?? ''}"${c.obrigatorio ? ' required' : ''}>`);
}

// janeiro: quando sair a portaria do INSS 2027, trocar T.inss em assets/calc.js, a tabela em pages/salario-liquido.js e esta frase
const TABELAS = 'INSS e Imposto de Renda pelas últimas tabelas oficiais, de 2026. A tabela do INSS de 2027 ainda não foi publicada.';
const GRUPOS = ['Todo mês', 'Horas e jornada', 'Uma vez por ano', 'Saída da empresa', 'Outras'];
const grupos = GRUPOS.map((g) => [g, calcs.filter((c) => (GRUPOS.includes(c.grupo) ? c.grupo : 'Outras') === g)]).filter(([, l]) => l.length);
const SETA = '<svg class="seta" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const LOGO = '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="5" y="2" width="22" height="28" rx="3" fill="#ffc83d"/><path d="M10 10h12M10 16h12M10 22h6" stroke="#0f2f5f" stroke-width="2.6" stroke-linecap="round"/></svg>';
const nbsp = (html) => html.replace(/R\$ (?=\d)/g, 'R$$\u00a0');
const lista = () => `<div class="lista">${grupos.map(([g, l]) => `<div class="grupo"><h3>${g}</h3><ul>${l.map((c) => `<li><a href="${c.slug}.html"><span><strong>${c.curto}</strong><span>${c.sub}</span></span>${SETA}</a></li>`).join('')}</ul></div>`).join('')}</div>`;
const capa = '<div class="capa" aria-hidden="true"><span>Guia do Trabalhador CLT</span><i></i><small>Holerite, férias, 13º, horas extras e rescisão</small></div>';
const oferta = `<aside class="oferta">${capa}<div><h2>Entenda cada linha do seu holerite</h2><p>O Guia do Trabalhador CLT explica as regras por trás dos cálculos e o que fazer quando o valor está errado, com modelos de mensagem para o RH.</p><p><a class="botao" href="guia.html">Conhecer o guia</a> <span class="valor">PDF por R$ 19,90</span></p></div></aside>`;
const ofertaKit = `<aside class="oferta"><div class="capa" aria-hidden="true"><span>Kit Rescisão 2027</span><i></i><small>Planilha de conferência e guia em PDF</small></div><div><h2>Compare com o termo da empresa, linha por linha</h2><p>O Kit Rescisão traz uma planilha que aponta a diferença em cada verba e um PDF com checklist, prazos e 5 mensagens prontas para o RH. INSS e Imposto de Renda pelas tabelas de 2026. Material informativo.</p><p><a class="botao" href="https://pay.kiwify.com.br/GugCCAb" rel="nofollow">Comprar o kit</a> <span class="valor">Planilha e PDF por R$ 24,90</span></p></div></aside>`;

// rosácea de documento oficial (guilhochê), só decorativa; duas camadas giram em sentidos opostos
const elipses = (n, rx, ry) => Array.from({ length: n }, (_, i) => `<ellipse rx="${rx}" ry="${ry}" transform="rotate(${(180 / n) * i})"/>`).join('');
const ROSACEA = `<svg class="rosacea" viewBox="-200 -200 400 400" aria-hidden="true"><g>${elipses(24, 196, 74)}</g><g>${elipses(18, 128, 40)}</g></svg>`;

function calculadora(p) {
  return `<section class="calc" aria-label="Calculadora de ${esc(p.curto.toLowerCase())}">
<form id="calc" novalidate>${p.campos.map(campo).join('\n')}<button type="submit">Calcular</button>
<p class="aviso">${p.aviso || `${TABELAS} Estimativa: não substitui o cálculo do RH ou de um contador.`}</p></form>
<div id="resultado" tabindex="-1" aria-live="polite"><p class="vazio">Preencha os dados e toque em Calcular para ver o resultado.</p></div></section>
<a class="fixo" id="fixo" href="#resultado" hidden><span></span><strong></strong></a>`;
}

function render(p) {
  const home = p.slug === 'index';
  const calc = home ? calcs[0] : p.campos ? p : null;
  const faq = p.faq ? `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  })}</script>` : '';
  const faqHtml = p.faq ? `<section class="faq"><h2>Perguntas frequentes</h2>${p.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>` : '';
  const conteudo = (typeof p.conteudo === 'function' ? p.conteudo(calcs, { lista, oferta, capa }) : p.conteudo || '')
    .replace(/<table>/g, '<div class="tabela" tabindex="0" role="region" aria-label="Tabela"><table>').replace(/<\/table>/g, '</table></div>');
  const corpo = home ? conteudo : `<article class="texto">${conteudo}${faqHtml}</article>`;
  const outras = p.campos ? `<nav class="outras" aria-label="Outras calculadoras"><h2>Outras calculadoras</h2><ul>${calcs.filter((c) => c !== p).map((c) => `<li><a href="${c.slug}.html">${c.curto}</a></li>`).join('')}</ul></nav>` : '';
  return `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(p.titulo)}</title><meta name="description" content="${esc(p.descricao)}">
<link rel="canonical" href="${url(p)}"><link rel="icon" href="assets/icone.svg" type="image/svg+xml"><meta name="theme-color" content="#0f2f5f">
<link rel="preload" href="assets/fonts/public-sans-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="assets/style.css">
<meta property="og:title" content="${esc(p.titulo)}"><meta property="og:description" content="${esc(p.descricao)}"><meta property="og:type" content="website"><meta property="og:url" content="${url(p)}"><meta property="og:image" content="${BASE}/assets/og.png"><meta property="og:locale" content="pt_BR">
${faq}</head><body>
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<div class="topo${calc ? ' com-calc' : ''}">${ROSACEA}<header><a class="logo" href="./">${LOGO}${SITE}</a>
<nav aria-label="Principal"><details class="menu"><summary>Calculadoras</summary><div>${grupos.map(([g, l]) => `<div><p>${g}</p>${l.map((c) => `<a href="${c.slug}.html"${c === p ? ' aria-current="page"' : ''}>${c.curto.replace(/ (?=h$)/, '\u00a0')}</a>`).join('')}</div>`).join('')}</div></details><a href="guia.html"${p.slug === 'guia' ? ' aria-current="page"' : ''}>Guia</a><a href="sobre.html"${p.slug === 'sobre' ? ' aria-current="page"' : ''}>Sobre</a></nav></header>
<div class="titulo"><h1>${nbsp(p.h1)}</h1><p>${nbsp(p.sub)}</p></div></div>
<main id="conteudo">
${calc ? calculadora(calc) : ''}
${p.campos ? `<div class="corpo">${nbsp(corpo)}${outras}</div>${nbsp(p.oferta || (p.grupo === 'Saída da empresa' ? ofertaKit : oferta))}` : nbsp(corpo)}</main>
<footer><div><p><strong>${SITE}</strong><br>Os cálculos são feitos no seu navegador. Nada é enviado.</p>
<p>${TABELAS}<br>Página atualizada em ${hoje.split('-').reverse().join('/')}.</p>
<p><a href="guia.html">Guia em PDF</a><a href="sobre.html">Sobre</a><a href="privacidade.html">Privacidade</a></p></div></footer>
${calc ? `<script src="assets/calc.js"></script><script>window.calcular=${calc.calcular.toString()};</script>` : ''}<script src="assets/app.js"></script>
</body></html>`;
}

for (const p of pages) fs.writeFileSync(path.join(__dirname, p.slug + '.html'), render(p));
fs.writeFileSync(path.join(__dirname, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `<url><loc>${url(p)}</loc><lastmod>${hoje}</lastmod></url>`).join('\n')}
</urlset>`);
fs.writeFileSync(path.join(__dirname, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${BASE}/sitemap.xml\n`);
console.log('Geradas', pages.length, 'páginas');
