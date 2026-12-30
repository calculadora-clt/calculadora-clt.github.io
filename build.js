// node build.js — gera as páginas HTML, sitemap.xml e robots.txt a partir de pages/*.js e noticias/*.js
const fs = require('fs');
const path = require('path');
const BASE = 'https://descomplicandoclt.com.br';
const SITE = 'Descomplicando CLT';
const hoje = new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Sao_Paulo' }); // AAAA-MM-DD no Brasil; em UTC, a data vira às 21h

const pages = fs.readdirSync(path.join(__dirname, 'pages')).filter((f) => f.endsWith('.js')).sort()
  .map((f) => require('./pages/' + f));
const calcs = pages.filter((p) => p.campos).sort((a, b) => a.ordem - b.ordem);

// ---- notícias: um arquivo por notícia em noticias/*.js; sem arquivos, a seção não aparece
const CATEGORIAS = ['Salário', 'Jornada', 'FGTS', 'Benefícios', 'Direitos', 'MEI'];
const SITUACOES = {
  'Já vale': ['ja', '<circle cx="8" cy="8" r="7" fill="currentColor"/>', 'A regra está em vigor.'],
  'Vai valer': ['vai', '<circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 2a6 6 0 0 1 0 12z" fill="currentColor"/>', 'Já foi aprovado, mas ainda não começou.'],
  'Em discussão': ['disc', '<circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3.200 3.080"/>', 'Ainda falta uma decisão final e pode mudar.'],
};
const dirNoticias = path.join(__dirname, 'noticias');
const noticias = (fs.existsSync(dirNoticias) ? fs.readdirSync(dirNoticias) : []).filter((f) => f.endsWith('.js')).map((f) => {
  const n = require('./noticias/' + f), dia = (d) => /^\d{4}-\d\d-\d\d$/.test(d) && !Number.isNaN(Date.parse(d));
  const falha = !/^[a-z0-9-]+$/.test(n.slug) ? 'slug' : !dia(n.data) ? 'data' : n.corrigido && !dia(n.corrigido) ? 'corrigido'
    : !CATEGORIAS.includes(n.categoria) ? 'categoria' : !SITUACOES[n.situacao] ? 'situacao' : ['titulo', 'resumo', 'conteudo'].find((k) => !n[k])
    || (!n.fontes?.length || n.fontes.some(([nome, u]) => !nome || !/^https?:/.test(u)) ? 'fontes' : '');
  if (falha) throw new Error(`noticias/${f}: campo "${falha}" ausente ou fora do formato`);
  const pagina = n.link && n.link[1].replace(/\.html$/, '');
  if (pagina && !pages.some((p) => p.slug === pagina)) throw new Error(`noticias/${f}: a página do link não existe: ${n.link[1]}`);
  return { ...n, pagina, arquivo: `noticia-${n.slug}.html` };
}).sort((a, b) => b.data.localeCompare(a.data) || a.slug.localeCompare(b.slug));

// versão pelo conteúdo: arquivo mudou, endereço muda, e o navegador não mistura página nova com script antigo do cache
const ativo = (f) => `assets/${f}?v=${require('crypto').createHash('sha256').update(fs.readFileSync(path.join(__dirname, 'assets', f), 'utf8').replace(/\r/g, '')).digest('hex').slice(0, 8)}`;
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
// slug: [pergunta na lista, termo do holerite, tradução]
const TRADUCAO = {
  'salario-liquido': ['Quanto cai na minha conta?', 'Líquido a receber', 'o que cai na sua conta'],
  'primeiro-emprego': ['Quanto de FGTS junto no primeiro emprego?', 'Depósito fundiário', 'o FGTS que a empresa guarda para você'],
  'salario-minimo-2027': ['Quanto é o mínimo em 2027?', 'Piso nacional', 'o menor salário para a jornada completa'],
  'consignado-clt': ['Quanto o consignado pode tirar do meu salário?', 'Margem consignável', 'o máximo que as parcelas podem tirar do seu salário'],
  'hora-extra': ['Quanto vale a minha hora extra?', 'H.E. 50%', 'sua hora normal e mais metade'],
  'feriado-trabalhado': ['Trabalhei no feriado: quanto recebo?', 'Feriado em dobro', 'o que entra além do salário se não houver outra folga'],
  'adicional-noturno': ['Quanto a mais por trabalhar de noite?', 'Adic. noturno', 'o extra de quem trabalha de noite'],
  'dsr-horas-extras': ['Hora extra aumenta a minha folga paga?', 'Reflexo DSR', 'a parte das extras na sua folga paga'],
  'jornada-42-horas': ['Quanto vale a minha hora com 42 horas?', 'Divisor 210', 'por quanto dividir o salário para achar a sua hora'],
  'ferias': ['Quanto recebo de férias?', 'Abono pecuniário', 'vender 10 dias das suas férias'],
  'decimo-terceiro': ['Quanto vem de 13º?', 'Gratificação natalina', 'o salário a mais do fim do ano'],
  'pis-2027': ['Quanto vem de PIS e quando?', 'Abono salarial', 'um extra por ano para quem ganha até o limite'],
  'rescisao': ['Quanto recebo se sair da empresa?', 'Verbas rescisórias', 'o que a empresa te paga no fim do contrato'],
  'seguro-desemprego': ['Tenho direito ao seguro? De quanto?', 'Carência', 'o tempo de trabalho exigido para pedir'],
  'aviso-previo': ['Quantos dias de aviso eu tenho?', 'Aviso indenizado', 'aviso pago sem você trabalhar'],
  'fgts': ['Quanto tem no meu FGTS?', 'Multa rescisória', 'o que a empresa paga sobre o seu FGTS'],
  'clt-x-pj': ['CLT ou PJ: qual vale mais?', 'Pró-labore', 'o pagamento do dono pelo trabalho na empresa'],
  'calculadora-de-preco': ['Quanto cobrar pelo que eu faço?', 'Margem de lucro', 'a parte do preço que sobra para você'],
  'limite-mei-2027': ['Quanto ainda posso faturar como MEI?', 'Desenquadramento', 'quando você deixa de ser MEI'],
};
const SETA = '<svg class="seta" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const LOGO = '<svg viewBox="0 0 32 32" aria-hidden="true"><path class="risco" d="M4 13 9 5l4.500 8L18 5l4.500 8L28 5"/><rect class="reta" x="2" y="19" width="28" height="9" rx="4.500"/></svg>';
const nbsp = (html) => html.replace(/R\$ (?=\d)/g, 'R$$\u00a0');
const traduz = (termo, texto) => `<p class="traduz"><s>${termo}</s> <span class="legenda">${texto}</span></p>`;
const nomeGrupo = (g) => (g === 'Outras' ? 'MEI e outros' : g);
const lista = () => `<div class="perguntas">${grupos.map(([g, l]) => `<div class="grupo"><h3>${nomeGrupo(g)}</h3><ul>${l.map((c) => `<li><a href="${c.slug}.html"><span><strong>${TRADUCAO[c.slug]?.[0] || c.curto}</strong><span>${TRADUCAO[c.slug] ? c.curto : c.sub}</span></span>${SETA}</a></li>`).join('')}</ul></div>`).join('')}</div>`;
const capa = '<div class="capa" aria-hidden="true"><span>Guia do Trabalhador CLT</span><i></i><small>Holerite, férias, 13º, horas extras e rescisão</small></div>';
const oferta = `<aside class="oferta">${capa}<div><h2>Entenda cada linha do seu holerite</h2><p>O Guia do Trabalhador CLT explica as regras por trás dos cálculos e o que fazer quando o valor está errado, com modelos de mensagem para o RH.</p><p><a class="botao" href="guia.html">Conhecer o guia</a> <span class="valor">PDF por R$ 19,90</span></p></div></aside>`;
// AdSense: ponha aqui o código da conta aprovada (ca-pub-...) e rode node build.js. Vazio, nenhum script de terceiros entra no site.
const ADSENSE = 'ca-pub-1530573242710743';
if (ADSENSE && !/^ca-pub-\d{16}$/.test(ADSENSE)) throw new Error('ADSENSE inválido: use ca-pub- e 16 números');
const PRODUTOS = {
  pacote: ['Pacote CLT 2027', 'Guia, planilha de horas extras e Kit Rescisão juntos.', 'R$ 39,90', 'vMV2RnH'],
  planilha: ['Planilha de Horas Extras 2027', 'Digite os horários e veja horas extras, DSR e banco de horas do mês.', 'R$ 14,90', 'J0U1OiQ'],
  mei: ['Kit MEI 2027', 'Planilha de vendas, limite de R$ 110 mil e DAS, com guia em PDF.', 'R$ 19,90', 'eXIEOem'],
};
const anuncio = (p) => { const [n, t, v, id] = PRODUTOS[p.grupo === 'Horas e jornada' ? 'planilha' : p.grupo === 'Outras' ? 'mei' : 'pacote']; return `<aside class="anuncio" aria-label="Publicidade"><small>Publicidade</small><p><strong>${n}</strong> ${t}</p><a href="https://pay.kiwify.com.br/${id}" rel="nofollow">Ver por ${v}</a></aside>`; };
const ofertaKit = `<aside class="oferta"><div class="capa" aria-hidden="true"><span>Kit Rescisão 2027</span><i></i><small>Planilha de conferência e guia em PDF</small></div><div><h2>Compare com o termo da empresa, linha por linha</h2><p>O Kit Rescisão traz uma planilha que aponta a diferença em cada verba e um PDF com checklist, prazos e 5 mensagens prontas para o RH. INSS e Imposto de Renda pelas tabelas de 2026. Material informativo.</p><p><a class="botao" href="https://pay.kiwify.com.br/GugCCAb" rel="nofollow">Comprar o kit</a> <span class="valor">Planilha e PDF por R$ 24,90</span></p></div></aside>`;

const data = (d, op = { day: 'numeric', month: 'long', year: 'numeric' }) => `<time datetime="${d}">${new Date(d).toLocaleDateString('pt-BR', { ...op, timeZone: 'UTC' })}</time>`;
const situacao = (n) => `<span class="situacao ${SITUACOES[n.situacao][0]}"><svg viewBox="0 0 16 16" aria-hidden="true">${SITUACOES[n.situacao][1]}</svg>${n.situacao}</span>`;
const item = (n, h) => `<li data-cat="${n.categoria}"><div class="ficha">${situacao(n)}<span>${n.categoria}</span>${data(n.data)}</div><${h}><a href="${n.arquivo}">${esc(n.titulo)}</a></${h}><p>${esc(n.resumo)}</p></li>`;
const novidades = () => (noticias.length ? `<section class="novidades"><div class="cabeca"><h2>O que mudou na CLT</h2><a href="noticias.html">Ver todas as notícias</a></div><ul class="noticias">${noticias.slice(0, 3).map((n) => item(n, 'h3')).join('')}</ul></section>` : '');

function paginaDaLista() {
  const cats = CATEGORIAS.filter((c) => noticias.some((n) => n.categoria === c));
  // o filtro é só HTML e CSS: cada opção marcada esconde as outras categorias
  const filtro = ['Todas', ...cats].map((c, i) => `<label><input type="radio" name="categoria" id="cat-${i}"${i ? '' : ' checked'}><span>${c}</span></label>`).join('');
  const regras = cats.map((c, i) => `.lista-noticias:has(#cat-${i + 1}:checked) li:not([data-cat="${c}"])`).join(',');
  return {
    slug: 'noticias', titulo: 'Notícias da CLT: o que mudou para quem trabalha de carteira assinada',
    descricao: 'Notícias sobre salário, jornada, FGTS e direitos de quem é CLT, em linguagem simples, com a fonte oficial e o aviso do que já vale e do que ainda está em discussão.',
    h1: 'Notícias da CLT, sem enrolação', sub: 'O que mudou, se já vale e o que você faz com isso. Sempre com a fonte.',
    cabeca: `<style>${regras}{display:none}</style>`,
    conteudo: `<div class="lista-noticias"><fieldset class="filtro"><legend>Filtrar por assunto</legend>${filtro}</fieldset><ul class="noticias">${noticias.map((n) => item(n, 'h2')).join('')}</ul></div>`,
    inteira: true,
  };
}
function paginaDaNoticia(n, i) {
  const outras = [...noticias.slice(i + 1), ...noticias.slice(0, i)].slice(0, 3);
  const quando = `${data(n.data)}${n.corrigido ? `, atualizada em ${data(n.corrigido)}` : ''}`;
  return {
    slug: 'noticia-' + n.slug, titulo: n.titulo, descricao: n.resumo, h1: esc(n.titulo), noticia: true, lastmod: n.corrigido || n.data,
    antes: `<div class="ficha"><a href="noticias.html">Notícias</a><span>${n.categoria}</span><span>${quando}</span></div>`,
    sub: `<span class="legenda">${esc(n.resumo)}</span>`,
    jsonld: {
      '@context': 'https://schema.org', '@type': 'NewsArticle', headline: n.titulo, description: n.resumo, datePublished: n.data, dateModified: n.corrigido || n.data,
      inLanguage: 'pt-BR', articleSection: n.categoria, mainEntityOfPage: `${BASE}/${n.arquivo}`, image: `${BASE}/assets/og.png`,
      author: { '@type': 'Organization', name: SITE, url: BASE + '/sobre.html' }, publisher: { '@type': 'Organization', name: SITE, url: BASE + '/' },
    },
    conteudo: `<p class="estado">${situacao(n)} ${SITUACOES[n.situacao][2]}</p>${n.conteudo}
${n.link ? `<p><a class="botao" href="${n.pagina === 'index' ? './' : n.pagina + '.html'}">${esc(n.link[0])}</a></p>` : ''}
<h2>Fontes</h2><ul>${n.fontes.map(([nome, u]) => `<li><a href="${esc(u)}">${esc(nome)}</a></li>`).join('')}</ul>`,
    depois: outras.length ? `<nav class="novidades" aria-label="Outras notícias"><div class="cabeca"><h2>Continue por dentro</h2><a href="noticias.html">Ver todas as notícias</a></div><ul class="noticias">${outras.map((o) => item(o, 'h3')).join('')}</ul></nav>` : '',
  };
}
if (noticias.length) pages.push(paginaDaLista(), ...noticias.map(paginaDaNoticia));

// link pronto no HTML, fora do alcance do script: os números digitados não têm como entrar nele
const zap = (p) => 'https://wa.me/?text=' + encodeURIComponent(`${TRADUCAO[p.slug]?.[0] || p.curto + '.'} Esta calculadora faz a conta de graça: ${url(p)}`);

function calculadora(p) {
  return `<section class="calc" aria-label="Calculadora de ${esc(p.curto.toLowerCase())}">
<form id="calc" novalidate>${p.campos.map(campo).join('\n')}<button type="submit">Calcular</button></form>
<div id="resultado" tabindex="-1" aria-live="polite"><p class="vazio">Preencha os dados e toque em Calcular para ver o resultado.</p></div>
<p class="mandar"><a href="${zap(p)}" target="_blank" rel="noopener">Mandar a calculadora no WhatsApp</a> <span>Vai só o link, sem os seus números.</span></p>
<p class="aviso">${p.aviso || `${TABELAS} Estimativa: não substitui o cálculo do RH ou de um contador.`}</p></section>
<a class="fixo" id="fixo" href="#resultado" hidden><span></span><strong></strong></a>`;
}

function render(p) {
  const home = p.slug === 'index';
  const calc = home ? calcs[0] : p.campos ? p : null;
  const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
  const site = home ? ld({ '@context': 'https://schema.org', '@type': 'WebSite', name: SITE, alternateName: 'Calculadora CLT', url: BASE + '/', inLanguage: 'pt-BR' }) : '';
  const faq = p.jsonld ? ld(p.jsonld) : p.faq ? ld({
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  }) : '';
  const faqHtml = p.faq ? `<section class="faq"><h2>Perguntas frequentes</h2>${p.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>` : '';
  const conteudo = (typeof p.conteudo === 'function' ? p.conteudo(calcs, { lista, oferta, capa, novidades }) : p.conteudo || '')
    .replace(/<table>/g, '<div class="tabela" tabindex="0" role="region" aria-label="Tabela"><table>').replace(/<\/table>/g, '</table></div>');
  const corpo = home || p.inteira ? conteudo : `<article class="texto">${conteudo}${faqHtml}</article>`;
  const outras = p.campos ? `<nav class="outras" aria-label="Outras calculadoras"><h2>Calcule também</h2><ul>${calcs.filter((c) => c !== p).map((c) => `<li><a href="${c.slug}.html">${c.curto}</a></li>`).join('')}</ul></nav>` : '';
  const aqui = (slug) => (p.slug === slug ? ' aria-current="page"' : '');
  const t = p.campos && TRADUCAO[p.slug];
  const titulo = `<div class="titulo">${p.antes || ''}<h1>${nbsp(p.h1)}</h1><p class="sub">${nbsp(p.sub)}</p>${t ? traduz(t[1], t[2]) : ''}${home ? `<ul class="exemplos">${['rescisao', 'dsr-horas-extras', 'ferias', 'decimo-terceiro'].map((x) => `<li><a href="${x}.html">${traduz(TRADUCAO[x][1], TRADUCAO[x][2])}</a></li>`).join('')}</ul>` : ''}</div>`;
  return `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(p.titulo)}</title><meta name="description" content="${esc(p.descricao)}">
<link rel="canonical" href="${url(p)}"><link rel="icon" href="assets/icone.svg" type="image/svg+xml"><meta name="color-scheme" content="light dark"><meta name="theme-color" content="#a9cdff" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#17335f" media="(prefers-color-scheme: dark)">
<link rel="preload" href="assets/fonts/gabarito-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="assets/fonts/figtree-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="${ativo('style.css')}">
<meta property="og:site_name" content="${SITE}"><meta property="og:title" content="${esc(p.titulo)}"><meta property="og:description" content="${esc(p.descricao)}"><meta property="og:type" content="${p.noticia ? 'article' : 'website'}"><meta property="og:url" content="${url(p)}"><meta property="og:image" content="${BASE}/assets/og.png"><meta property="og:locale" content="pt_BR">
${site}${faq}${p.cabeca || ''}${ADSENSE && p.slug !== 'privacidade' ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE}" crossorigin="anonymous"></script>` : ''}</head><body class="${home ? 'inicio' : p.noticia ? 'noticia' : 'interna'}">
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<div class="topo${p.campos ? ' com-calc' : ''}"><header><a class="logo" href="./">${LOGO}<span>Descomplicando <b>CLT</b></span></a>
<nav aria-label="Principal">${noticias.length ? `<a href="noticias.html"${aqui('noticias')}>Notícias</a>` : ''}<details class="menu"><summary><span class="grande">Calculadoras</span><span class="pequeno">Menu</span></summary><div>${grupos.map(([g, l]) => `<div><p>${nomeGrupo(g)}</p>${l.map((c) => `<a href="${c.slug}.html"${c === p ? ' aria-current="page"' : ''}>${c.curto.replace(/ (?=h$)/, '\u00a0')}</a>`).join('')}</div>`).join('')}<div class="pequeno"><p>O site</p><a href="guia.html">Guia em PDF</a><a href="sobre.html">Sobre</a></div></div></details><a class="grande" href="guia.html"${aqui('guia')}>Guia</a><a class="grande" href="sobre.html"${aqui('sobre')}>Sobre</a></nav></header>
${home ? `<div class="abertura">${titulo}${calculadora(calc)}</div>` : titulo}</div>
<main id="conteudo">
${p.campos ? `${calculadora(p)}${nbsp(anuncio(p))}${nbsp(corpo)}${nbsp(p.oferta || (p.grupo === 'Saída da empresa' ? ofertaKit : oferta))}${outras}` : nbsp(corpo)}${nbsp(p.depois || '')}</main>
<footer><div><a class="logo" href="./">${LOGO}<span>Descomplicando <b>CLT</b></span></a>
<p>Os cálculos são feitos no seu navegador. Seus números não são enviados.</p>
<nav aria-label="Rodapé">${noticias.length ? '<a href="noticias.html">Notícias</a>' : ''}<a href="guia.html">Guia em PDF</a><a href="sobre.html">Sobre</a><a href="privacidade.html">Privacidade</a></nav>
<p class="letra">${TABELAS} Página atualizada em ${(p.lastmod || hoje).split('-').reverse().join('/')}.</p></div></footer>
${calc ? `<script src="${ativo('calc.js')}"></script><script>window.calcular=${calc.calcular.toString()};</script>` : ''}<script src="${ativo('app.js')}"></script>
</body></html>`;
}

for (const p of pages) fs.writeFileSync(path.join(__dirname, p.slug + '.html'), render(p));
fs.writeFileSync(path.join(__dirname, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `<url><loc>${url(p)}</loc><lastmod>${p.lastmod || hoje}</lastmod></url>`).join('\n')}
</urlset>`);
fs.writeFileSync(path.join(__dirname, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${BASE}/sitemap.xml\n`);
console.log('Geradas', pages.length, 'páginas');
if (ADSENSE) fs.writeFileSync(path.join(__dirname, 'ads.txt'), `google.com, ${ADSENSE.slice(3)}, DIRECT, f08c47fec0942fa0\n`);
