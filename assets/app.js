// Liga o formulário da página à função window.calcular(valores) -> { linhas: [[rótulo, valor, destaque?]], nota? }
(function () {
  const menu = document.querySelector('.menu');
  document.addEventListener('click', (e) => { if (!menu.contains(e.target)) menu.open = false; });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); } });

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
  function valido() {
    for (const el of numeros) {
      const n = ler(el.value), inteiro = el.step === '1';
      el.setCustomValidity(Number.isNaN(n) || (inteiro && n % 1) ? (inteiro ? 'Digite um número inteiro, como 2.' : 'Digite um número, como 3500 ou 3.500,00.') : '');
    }
    return form.checkValidity();
  }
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
  new IntersectionObserver(([e]) => { naTela = e.isIntersecting || e.boundingClientRect.top < 0; mostrarFixo(); }, { threshold: 0.35 }).observe(out);
  fixo.addEventListener('click', (e) => { e.preventDefault(); out.scrollIntoView({ block: 'start', behavior: calmo.matches ? 'auto' : 'smooth' }); });

  let entrou = false;
  function calcular() {
    const v = {};
    for (const el of form.elements) {
      if (!el.name) continue;
      v[el.name] = el.type === 'checkbox' ? el.checked : numeros.includes(el) ? ler(el.value) : el.value;
    }
    try {
      const r = window.calcular(v);
      out.innerHTML = '<table>' + r.linhas.map(([k, x, d]) =>
        `<tr class="${d ? 'destaque' : ''}${x < 0 ? ' desconto' : ''}"><th scope="row">${k}</th><td>${typeof x !== 'number' ? x : d ? `<span class="sr-only">${brl(x)}</span><span class="conta" aria-hidden="true">${brl(x)}</span>` : brl(x || 0)}</td></tr>`).join('') + '</table>' +
        barra(r.linhas) + (r.nota ? `<p class="nota">${r.nota}</p>` : '');
      out.classList.toggle('entra', !entrou);
      entrou = true;
      const total = r.linhas.find(([, x, d]) => d && typeof x === 'number'), alvo = out.querySelector('.conta');
      temResultado = !!total;
      if (total) {
        contar(alvo, total[1]);
        fixo.firstElementChild.textContent = total[0];
        fixo.lastElementChild.textContent = brl(total[1]);
      }
      mostrarFixo();
    } catch (err) {
      temResultado = false; mostrarFixo();
      out.innerHTML = `<p class="erro" role="alert">${err.message}</p>`;
    }
  }
  // sem dados válidos, o resultado anterior não vale mais
  function limpar() {
    temResultado = false; mostrarFixo();
    if (!out.querySelector('.vazio')) out.innerHTML = vazio;
  }
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!valido()) { limpar(); form.reportValidity(); return; }
    calcular();
    out.focus({ preventScroll: true });
    out.scrollIntoView({ block: 'nearest' });
  });
  // recalcula enquanto a pessoa digita, só quando tudo o que é obrigatório está preenchido
  let espera;
  form.addEventListener('input', () => { clearTimeout(espera); espera = setTimeout(() => { if (valido()) calcular(); else limpar(); }, 250); });
  if (valido()) calcular();
})();
