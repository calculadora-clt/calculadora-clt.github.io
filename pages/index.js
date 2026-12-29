module.exports = {
  slug: 'index',
  titulo: 'Calculadora CLT 2027: salário líquido, rescisão, férias, 13º e hora extra',
  descricao: 'Calculadoras trabalhistas gratuitas para 2027, com o novo mínimo e a jornada de 42 horas: salário líquido, rescisão, férias, 13º salário e hora extra. Sem cadastro.',
  h1: 'Calculadoras trabalhistas 2027',
  sub: 'Confira seus direitos com o salário mínimo de R$ 1.743, a jornada de 42 horas e a isenção do Imposto de Renda até R$ 5 mil.',
  // home: usa a calculadora de salário líquido no topo (ver build.js)
  conteudo: (calcs, { lista, oferta }) => `<section class="avisos" aria-label="Mudanças recentes">
<p><strong>Jornada de 42 horas já vale.</strong> Desde 16/12/2026 a hora de quem recebe por mês vale mais. <a href="jornada-42-horas.html">Compare a sua hora</a></p>
<p><strong>Salário mínimo de R$ 1.743.</strong> O novo valor começa em 1º/01/2027. <a href="salario-minimo-2027.html">Veja o que muda junto</a></p>
</section>
<section id="calculadoras"><h2>Todas as calculadoras</h2>${lista(calcs)}</section>
${oferta}
<section class="texto"><h2>Por que conferir</h2>
<p>Erros em holerite e em rescisão são comuns. Com estas calculadoras você compara o valor que a empresa pagou com o que a lei manda pagar, em poucos segundos. Os cálculos rodam no seu navegador: nenhum dado sai do seu aparelho.</p></section>`,
};
