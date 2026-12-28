module.exports = {
  slug: 'dsr-horas-extras', ordem: 7, curto: 'DSR sobre horas extras',
  titulo: 'Calculadora de DSR sobre Horas Extras: cálculo do reflexo no descanso',
  descricao: 'Calcule o DSR sobre horas extras a 50% e 100% a partir do salário, dos dias úteis, dos domingos e dos feriados do mês. Grátis e sem cadastro.',
  h1: 'Calculadora de DSR sobre horas extras',
  sub: 'Descubra quanto as horas extras do mês aumentam o seu descanso semanal remunerado.',
  campos: [
    { nome: 'sal', rotulo: 'Salário bruto (R$)', valor: 2200, obrigatorio: true },
    { nome: 'jornada', rotulo: 'Jornada mensal (horas)', tipo: 'select', valor: '220', opcoes: [['220', '220 h (44 h/semana)'], ['200', '200 h (40 h/semana)'], ['180', '180 h (36 h/semana)'], ['150', '150 h (30 h/semana)']] },
    { nome: 'h50', rotulo: 'Horas extras a 50% no mês', valor: 10, passo: '0.01' },
    { nome: 'h100', rotulo: 'Horas extras a 100% no mês', valor: 0, passo: '0.01' },
    { nome: 'uteis', rotulo: 'Dias úteis no mês, contando os sábados', valor: 25, passo: '1', obrigatorio: true },
    { nome: 'descansos', rotulo: 'Domingos e feriados no mês', valor: 5, passo: '1', obrigatorio: true },
  ],
  calcular: function (v) {
    const he = CLT.horaExtra(v.sal, Number(v.jornada), v.h50, v.h100);
    const dsr = CLT.dsrHorasExtras(he.total, v.uteis, v.descansos);
    return { linhas: [['Valor da hora normal', he.valorHora], ['Total de horas extras', he.total], ['DSR sobre horas extras', dsr, 1], ['Horas extras + DSR', he.total + dsr]],
      nota: 'Valor bruto, antes de INSS e IR, a somar ao salário. Vale para horas extras habituais.' };
  },
  conteudo: `<h2>O que é o DSR sobre horas extras</h2>
<p>O descanso semanal remunerado (DSR) é o dia de folga pago, de preferência no domingo. O salário mensal já inclui o descanso, mas só sobre as horas normais. Quem faz horas extras com habitualidade tem direito a um valor a mais no descanso (Lei 605/1949, art. 7º, e Súmula 172 do TST).</p>
<h2>Como calcular</h2>
<ol><li>Some o valor das horas extras do mês, já com o adicional de 50% ou 100%.</li>
<li>Divida pelo número de dias úteis do mês. O sábado conta como dia útil, a não ser que seja feriado.</li>
<li>Multiplique pelo número de domingos e feriados do mês.</li></ol>
<p>Exemplo: salário de R$ 2.200 e jornada de 220 horas dão R$ 10 por hora. São 10 horas extras a 50%, ou R$ 150. Em um mês com 25 dias úteis e 5 domingos e feriados, o DSR é R$ 150 ÷ 25 × 5 = <strong>R$ 30</strong>.</p>
<h2>O mês muda o resultado</h2>
<p>Com os mesmos R$ 150 de horas extras, em um mês de 30 dias:</p>
<table><tr><th>Dias úteis</th><th>Domingos e feriados</th><th>DSR</th></tr>
<tr><td>26</td><td>4</td><td>R$ 23,08</td></tr>
<tr><td>25</td><td>5</td><td>R$ 30,00</td></tr>
<tr><td>24</td><td>6</td><td>R$ 37,50</td></tr></table>
<p>Inclua os feriados do seu estado e da sua cidade. A convenção coletiva pode trazer regra própria, como tratar o sábado como descanso. Nesse caso, tire os sábados dos dias úteis e some-os aos domingos e feriados.</p>`,
  faq: [
    ['Sábado conta como dia útil no cálculo do DSR?', 'Em regra, sim, mesmo que você não trabalhe nesse dia. A exceção é o sábado que cai em feriado ou que a convenção coletiva trata como dia de descanso.'],
    ['O DSR sobre horas extras entra nas férias, no 13º e no FGTS?', 'Sim, para horas extras habituais trabalhadas a partir de 20/03/2023. O TST decidiu que o aumento do DSR também conta no cálculo de férias, 13º, aviso prévio e FGTS (Tema 9 de recursos repetitivos).'],
    ['Quem falta sem justificativa perde o DSR?', 'Pode perder o descanso remunerado da semana em que não cumpriu o horário integral sem motivo justificado (Lei 605/1949, art. 6º). Esta calculadora não faz esse desconto.'],
  ],
};
