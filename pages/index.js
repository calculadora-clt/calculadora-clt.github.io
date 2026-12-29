module.exports = {
  slug: 'index',
  titulo: 'Calculadora CLT 2026: salário líquido, rescisão, férias, 13º e hora extra',
  descricao: 'Calculadoras trabalhistas gratuitas com as tabelas de 2026: salário líquido, rescisão, férias, 13º salário e hora extra. Sem cadastro.',
  h1: 'Calculadoras trabalhistas 2026',
  sub: 'Confira seus direitos com as tabelas oficiais de INSS e Imposto de Renda de 2026, incluindo a isenção até R$ 5 mil.',
  conteudo: (calcs) => `<p><strong>Mudou em 16/12/2026:</strong> a jornada máxima caiu para 42 horas semanais e a hora de quem recebe por mês passou a valer mais. <a href="jornada-42-horas.html">Veja o que mudou e compare a sua hora</a>.</p>
<p><strong>A partir de 1º/01/2027:</strong> o <a href="salario-minimo-2027.html">salário mínimo passa a R$ 1.743</a>.</p>
<ul class="lista">${calcs.map((c) => `<li><a href="${c.slug}.html"><strong>${c.h1}</strong><br>${c.sub}</a></li>`).join('')}</ul>
<h2>Por que conferir</h2>
<p>Erros em holerite e em rescisão são comuns. Com estas calculadoras você compara o valor que a empresa pagou com o que a lei manda pagar, em poucos segundos. Os cálculos rodam no seu navegador: nenhum dado sai do seu aparelho.</p>`,
};
