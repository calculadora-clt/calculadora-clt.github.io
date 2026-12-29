// Liga o formulário da página à função window.calcular(valores) -> { linhas: [[rótulo, valor, destaque?]], nota? }
(function () {
  const menu = document.querySelector('.menu');
  document.addEventListener('click', (e) => { if (!menu.contains(e.target)) menu.open = false; });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); } });

  const brl = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const form = document.getElementById('calc');
  const out = document.getElementById('resultado');
  if (!form) return;
  function calcular() {
    const v = {};
    for (const el of form.elements) {
      if (!el.name) continue;
      v[el.name] = el.type === 'checkbox' ? el.checked : el.type === 'number' ? Number(el.value || 0) : el.value;
    }
    try {
      const r = window.calcular(v);
      out.innerHTML = '<table>' + r.linhas.map(([k, x, d]) =>
        `<tr class="${d ? 'destaque' : ''}${x < 0 ? ' desconto' : ''}"><th scope="row">${k}</th><td>${typeof x === 'number' ? brl(x || 0) : x}</td></tr>`).join('') + '</table>' +
        (r.nota ? `<p class="nota">${r.nota}</p>` : '');
    } catch (err) {
      out.innerHTML = `<p class="erro" role="alert">${err.message}</p>`;
    }
  }
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    calcular();
    out.focus({ preventScroll: true });
    out.scrollIntoView({ block: 'nearest' });
  });
  // recalcula enquanto a pessoa digita, só quando tudo o que é obrigatório está preenchido
  let espera;
  form.addEventListener('input', () => { clearTimeout(espera); espera = setTimeout(() => { if (form.checkValidity()) calcular(); }, 250); });
  if (form.checkValidity()) calcular();
})();
