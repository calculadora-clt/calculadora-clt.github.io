module.exports = {
  slug: 'index',
  titulo: 'Calculadora CLT 2027: salário líquido, rescisão, férias, 13º e hora extra',
  descricao: 'Calculadoras trabalhistas gratuitas para 2027, com o novo mínimo e a jornada de 42 horas: salário líquido, rescisão, férias, 13º salário e hora extra. Sem cadastro.',
  h1: 'O holerite fala difícil. <span class="legenda">A gente traduz.</span>',
  sub: 'Calculadoras e notícias da CLT em português claro. Comece pelo que cai na sua conta.',
  // home: usa a calculadora de salário líquido no topo (ver build.js)
  conteudo: (calcs, { lista, oferta, novidades }) => `${novidades() || `<section class="avisos" aria-label="Mudanças recentes">
<p><strong>Jornada de 42 horas já vale.</strong> Desde 16/12/2026 a hora de quem recebe por mês vale mais. <a href="jornada-42-horas.html">Compare a sua hora</a></p>
<p><strong>Salário mínimo de R$ 1.743.</strong> O novo valor começa em 1º/01/2027. <a href="salario-minimo-2027.html">Veja o que muda junto</a></p>
</section>`}
<section id="calculadoras"><div><h2>O que você quer descobrir?</h2><p>Calculadoras trabalhistas de 2027, grátis e sem cadastro.</p></div>${lista(calcs)}</section>
<section class="porque"><h2>Erro em holerite é comum. Conferir leva segundos.</h2>
<p>Aqui você compara o valor que a empresa pagou com o que a lei manda pagar. Os cálculos rodam no seu navegador: nenhum dado sai do seu aparelho.</p></section>
${oferta}`,
};
