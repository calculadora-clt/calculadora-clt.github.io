// Liga o formulário da página à função window.calcular(valores) -> { linhas: [[rótulo, valor, destaque?]], nota? }
// linha só com [rótulo] é subtítulo: fecha a tabela e abre outra; não pode ser a primeira
(function () {
  const menu = document.querySelector('.menu');
  document.addEventListener('click', (e) => { if (!menu.contains(e.target)) menu.open = false; });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); } });

  // o termo do holerite e, embaixo, o que ele quer dizer
  const TRADUCAO = [
    [/^Salário bruto/, 'o combinado, antes dos descontos'], [/^INSS/, 'conta para aposentadoria e auxílios'], [/^Imposto de Renda/, 'vai para a Receita Federal'],
    [/^Outros descontos/, 'os que você informou'], [/^(Salário|Valor|Total) líquido$/, 'o que cai na sua conta'], [/^Valor da hora normal/, 'quanto vale 1 hora do seu trabalho'],
    [/^Adicional noturno no mês/, 'o extra por trabalhar de noite'], [/^DSR sobre/, 'a parte das extras na sua folga paga'], [/^13º bruto/, 'antes dos descontos'], [/^1ª parcela/, 'vem sem desconto'], [/^2ª parcela/, 'o que sobra depois dos descontos'],
    [/^Férias$/, 'o salário dos dias de descanso'], [/^1\/3 (de|sobre) férias/, 'o extra que a Constituição garante'], [/^Abono pecuniário/, 'os dias de férias que você vendeu'], [/^1\/3 do abono/, 'o terço sobre os dias vendidos'],
    [/^Saldo de salário/, 'os dias trabalhados no último mês'], [/^(Aviso prévio|Valor do aviso) indenizado/, 'o aviso pago sem você trabalhar'], [/^13º proporcional/, 'os meses que contam para o 13º'], [/^Férias proporcionais/, 'as férias que você ainda estava juntando'],
    [/^Férias vencidas/, 'as que você já podia tirar e não tirou'], [/^Desconto do aviso/, 'os dias de aviso que você não trabalhou'], [/^Total líquido da rescisão/, 'o que a empresa te paga'], [/^Multa (do FGTS|de)/, 'a empresa paga sobre os depósitos do seu FGTS'],
    [/^Saque do/, 'o que dá para tirar na Caixa'], [/^Depósito por mês \(8%\)/, 'a empresa paga, não sai do seu salário'], [/^Fim do contrato, com/, 'a data que vai para a carteira'], [/^Guia DAS/, 'o boleto mensal do MEI'],
  ];
  const traduzir = (k) => { const t = TRADUCAO.find(([re]) => re.test(k)); return t ? `<small>${t[1]}</small>` : ''; };

  const brl = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const form = document.getElementById('calc');
  const out = document.getElementById('resultado');
  if (!form) return;
  const vazio = out.innerHTML;

  // type=number lê "3.500" como 3,5; como texto, o valor é lido do jeito que se escreve no Brasil
  const numeros = [...form.querySelectorAll('input[type=number]')];
  for (const el of numeros) { el.type = 'text'; if (el.step === '1') el.inputMode = 'numeric'; }
  function ler(texto) {
    const s = texto.replace(/R\$|\s/g, '');
    if (/^([1-9]\d{0,2}(\.\d{3})+|\d+)(,\d*)?$/.test(s)) return Number(s.replace(/\./g, '').replace(',', '.'));
    return /^\d+\.\d{0,2}$/.test(s) ? Number(s) : s ? NaN : 0;
  }
  // tocar num número seleciona o valor, para digitar por cima; tocar de novo só posiciona o cursor
  let antes;
  form.addEventListener('pointerdown', () => { antes = document.activeElement; });
  // no Chrome do Android, tocar no texto selecionado mantém a seleção; desfeita aqui, o toque posiciona o cursor
  form.addEventListener('pointerup', ({ target: el, pointerType }) => {
    if (pointerType === 'touch' && numeros.includes(el) && el === antes && el.selectionEnd - el.selectionStart === el.value.length) el.setSelectionRange(el.value.length, el.value.length);
  });
  form.addEventListener('click', ({ target: el }) => {
    if (numeros.includes(el) && el !== antes && el.selectionStart === el.selectionEnd) el.setSelectionRange(0, el.value.length);
  });

  function problema(el) {
    if (el.type === 'date') return el.validity.valid ? '' : el.validity.valueMissing && !el.validity.badInput ? 'Informe a data.' : 'Confira a data: dia, mês e ano com 4 números.';
    if (!numeros.includes(el)) return '';
    if (el.required && !el.value.trim()) return 'Preencha este campo.';
    const n = ler(el.value), inteiro = el.step === '1';
    return Number.isNaN(n) || (inteiro && n % 1) ? (inteiro ? 'Digite um número inteiro, como 2.' : 'Digite um número, como 3500 ou 3.500,00.') : '';
  }
  // campo que corrige cada erro lançado por calc.js; erro fora da lista aparece acima do botão Calcular
  const botao = form.querySelector('button');
  const ONDE = [[/saída/, 'saida'], [/dia útil|Dias úteis/, 'uteis'], [/média/, 'media'], [/^Os meses com salário/, 'carencia'], [/^Os meses trabalhados/, 'meses36'], [/último seguro/, 'intervalo'], [/^Informe o salário/, 'sal'], [/^A data do aviso/, 'comunicacao'], [/1 mês de trabalho/, 'meses'], [/^Os saques/, 'saques']];
  const campoDoErro = (msg) => form.elements[ONDE.find(([re]) => re.test(msg))?.[1]] || botao;

  // escreve, troca ou apaga a mensagem acima do campo; devolve o campo só quando a mensagem é nova
  function marcar(el, msg) {
    const id = 'erro-' + (el.name || 'calcular'), atual = document.getElementById(id);
    if ((atual?.textContent || '') === msg) return;
    atual?.remove();
    el.removeAttribute('aria-describedby');
    el.removeAttribute('aria-invalid');
    if (!msg) return;
    const p = Object.assign(document.createElement('p'), { id, className: 'erro', textContent: msg });
    p.setAttribute('role', 'alert');
    el.before(p);
    el.setAttribute('aria-describedby', id);
    if (el !== botao) el.setAttribute('aria-invalid', 'true');
    return el;
  }
  const revelar = (el) => (el === botao ? el.previousElementSibling : el.parentElement).scrollIntoView({ block: 'nearest' });
  // contagem até o valor novo; leitores de tela recebem só o valor final
  const calmo = matchMedia('(prefers-reduced-motion: reduce)');
  let anterior = 0;
  function contar(alvo, ate) {
    const de = anterior, t0 = performance.now();
    anterior = ate;
    if (calmo.matches || document.hidden) return;
    (function passo(t) {
      const k = Math.max(0, Math.min(1, (t - t0) / 450));
      alvo.textContent = brl(de + (ate - de) * (1 - (1 - k) ** 4));
      if (k < 1 && alvo.isConnected) requestAnimationFrame(passo);
    })(t0);
  }

  // barra "quanto fica com você", só quando há descontos
  function barra(linhas) {
    const total = linhas.find(([, x, d]) => d && typeof x === 'number');
    const desc = linhas.reduce((s, [, x]) => s + (x < 0 ? -x : 0), 0);
    if (!total || !desc || total[1] <= 0) return '';
    const pct = total[1] / (total[1] + desc) * 100, f = (n) => n.toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + '%';
    return `<div class="parte"><div class="trilha" aria-hidden="true"><i style="width:${pct}%"></i><i></i></div><p><span>Você recebe ${f(pct)}</span><span>Descontos ${f(100 - pct)}</span></p></div>`;
  }

  // no celular, mostra o resultado no rodapé enquanto ele está fora da tela
  const fixo = document.getElementById('fixo');
  let naTela = false, temResultado = false;
  const mostrarFixo = () => { fixo.hidden = naTela || !temResultado; };
  const olho = new IntersectionObserver((es) => { const e = es.at(-1); naTela = e.isIntersecting || e.boundingClientRect.top < 0; mostrarFixo(); }, { rootMargin: '0px 0px -72px' });
  fixo.addEventListener('click', (e) => { e.preventDefault(); out.scrollIntoView({ block: 'start', behavior: calmo.matches ? 'auto' : 'smooth' }); });

  let entrou = false;
  // calcula ou mostra os erros. Enquanto a pessoa digita, campo vazio ou incompleto só é cobrado se já estava marcado
  function conferir(cobrar) {
    const erros = new Map(), v = {};
    let r, novo;
    for (const el of form.elements) { const msg = problema(el); if (msg) erros.set(el, msg); }
    for (const el of form.elements) {
      if (!el.name) continue;
      v[el.name] = el.type === 'checkbox' ? el.checked : numeros.includes(el) ? ler(el.value) : el.value;
    }
    if (!erros.size) {
      try { r = window.calcular(v); } catch (err) { erros.set(campoDoErro(err.message), err.message); cobrar = true; }
    }
    for (const el of form.elements) {
      if (erros.has(el) && !cobrar && !el.hasAttribute('aria-describedby')) continue;
      novo = marcar(el, erros.get(el) || '') || novo;
    }
    if (r) mostrar(r); else limpar();
    return { novo, primeiro: [...form.elements].find((el) => erros.has(el)) };
  }
  function mostrar(r) {
    out.innerHTML = '<table role="table">' + r.linhas.map(([k, x, d]) => x === undefined ? `</table><h2>${k}</h2><table role="table" aria-label="${k}">` :
      `<tr role="row" class="${d ? 'destaque' : ''}${x < 0 ? ' desconto' : ''}"><th scope="row" role="rowheader">${k}${traduzir(k)}</th><td role="cell">${typeof x !== 'number' ? x : d ? `<span class="sr-only">${brl(x)}</span><span class="conta" aria-hidden="true">${brl(x)}</span>` : brl(x || 0)}</td></tr>`).join('') + '</table>' +
      barra(r.linhas) + (r.nota ? `<p class="nota">${r.nota}</p>` : '');
    out.classList.toggle('entra', !entrou);
    entrou = true;
    const total = r.linhas.find(([, x, d]) => d && typeof x === 'number'), alvo = out.querySelector('.conta');
    temResultado = !!total;
    olho.disconnect();
    olho.observe(out.querySelector('.destaque') || out);
    if (total) {
      contar(alvo, total[1]);
      fixo.firstElementChild.textContent = total[0];
      fixo.lastElementChild.textContent = brl(total[1]);
    }
    mostrarFixo();
  }
  // sem dados válidos, o resultado anterior não vale mais
  function limpar() {
    temResultado = false; mostrarFixo();
    if (!out.querySelector('.vazio')) out.innerHTML = vazio;
  }
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const { primeiro } = conferir(true);
    if (primeiro) { primeiro.focus({ preventScroll: true }); revelar(primeiro); return; }
    out.focus({ preventScroll: true });
    out.scrollIntoView({ block: 'nearest' });
  });
  // recalcula enquanto a pessoa digita, só quando tudo o que é obrigatório está preenchido
  let espera;
  form.addEventListener('input', () => { clearTimeout(espera); espera = setTimeout(() => { const { novo } = conferir(); if (novo) revelar(novo); }, 250); });
  conferir();
})();
