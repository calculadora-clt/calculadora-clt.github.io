module.exports = {
  slug: 'dsr-horas-extras', ordem: 7, curto: 'DSR sobre horas extras', grupo: 'Horas e jornada',
  aviso: 'Estimativa com a regra de 1/6 da Portaria MTE 2.041/2026 ou com a regra anterior, conforme o período escolhido. Não substitui o cálculo do RH ou de um contador.',
  titulo: 'Calculadora de DSR sobre Horas Extras 2027: nova regra de 1/6',
  descricao: 'Calcule o DSR sobre horas extras pela regra de 1/6, em vigor com a jornada de 42 horas, ou pela conta antiga de dias úteis e domingos. Grátis e sem cadastro.',
  h1: 'Calculadora de DSR sobre horas extras',
  sub: 'Descubra quanto as horas extras do mês aumentam o seu descanso semanal remunerado, pela regra nova ou pela antiga.',
  campos: [
    { nome: 'sal', rotulo: 'Salário bruto (R$)', valor: 2100, obrigatorio: true },
    { nome: 'jornada', rotulo: 'Jornada mensal (horas)', tipo: 'select', valor: '210', opcoes: [['210', '210 h (42 h, desde 16/12/2026)'], ['200', '200 h (40 h/semana)'], ['180', '180 h (36 h/semana)'], ['150', '150 h (30 h/semana)'], ['220', '220 h (44 h, até 15/12/2026)']] },
    { nome: 'h50', rotulo: 'Horas extras a 50% no período', valor: 10, passo: '0.01' },
    { nome: 'h100', rotulo: 'Horas extras a 100% no período', valor: 0, passo: '0.01' },
    { nome: 'regra', rotulo: 'Quando as horas extras foram feitas', tipo: 'select', valor: 'nova', opcoes: [['nova', 'Desde 16/12/2026 (1/6)'], ['antiga', 'Até 15/12/2026 (dias úteis e descansos)']] },
    { nome: 'uteis', rotulo: 'Só na regra antiga: dias úteis, contando os sábados', valor: 25, passo: '1' },
    { nome: 'descansos', rotulo: 'Só na regra antiga: domingos e feriados', valor: 5, passo: '1' },
  ],
  calcular: function (v) {
    const antiga = v.regra === 'antiga';
    const he = CLT.horaExtra(v.sal, Number(v.jornada), v.h50, v.h100);
    const dsr = antiga ? CLT.dsrHorasExtras(he.total, v.uteis, v.descansos) : CLT.dsrUmSexto(he.total);
    return { linhas: [['Valor da hora normal', he.valorHora], ['Total de horas extras', he.total], ['DSR sobre horas extras', dsr, 1], ['Horas extras + DSR', he.total + dsr]],
      nota: 'Valor bruto, antes de INSS e IR, a somar ao salário. Vale para horas extras habituais.' + (antiga ? ' Se você fazia 44 horas por semana, escolha a jornada de 220 h.' : '') };
  },
  conteudo: `<h2>O que é o DSR sobre horas extras</h2>
<p>O descanso semanal remunerado (DSR) é a folga paga. O salário mensal já inclui o descanso, mas só sobre as horas normais. Quem faz horas extras com habitualidade tem direito a um valor a mais no descanso (Lei 605/1949, art. 7º, e Súmula 172 do TST).</p>
<h2>O que mudou com a jornada de 42 horas</h2>
<p>Desde 16/12/2026 são duas folgas por semana. A Portaria MTE 2.041/2026 (art. 11, § 7º) fixou o reflexo das horas extras habituais em <strong>um sexto do total de horas extras da semana</strong>. As duas folgas juntas valem um dia de trabalho, por isso o valor não é multiplicado por dois. Veja as outras mudanças em <a href="jornada-42-horas.html">jornada de 42 horas</a>.</p>
<h2>Como calcular desde 16/12/2026</h2>
<ol><li>Some o valor das horas extras da semana, de segunda a domingo, já com o adicional de 50% ou 100%.</li>
<li>Divida por 6.</li>
<li>Some o resultado de todas as semanas. Dividir por 6 o total de horas extras do mês dá o mesmo valor, salvo centavos de arredondamento.</li></ol>
<p>Exemplo: salário de R$ 2.100 e jornada de 210 horas dão R$ 10 por hora. São 10 horas extras a 50%, ou R$ 150. O DSR é R$ 150 ÷ 6 = <strong>R$ 25</strong>.</p>
<h2>Como era até 15/12/2026</h2>
<p>A conta mais usada dividia o total de horas extras do mês pelos dias úteis, com o sábado incluído, e multiplicava pelos domingos e feriados. Ela ainda serve para conferir holerites antigos. Com os mesmos R$ 150 de horas extras, em um mês de 30 dias:</p>
<table><tr><th>Dias úteis</th><th>Domingos e feriados</th><th>DSR na regra antiga</th><th>DSR na regra de 1/6</th></tr>
<tr><td>26</td><td>4</td><td>R$ 23,08</td><td>R$ 25,00</td></tr>
<tr><td>25</td><td>5</td><td>R$ 30,00</td><td>R$ 25,00</td></tr>
<tr><td>24</td><td>6</td><td>R$ 37,50</td><td>R$ 25,00</td></tr></table>
<p>Em dezembro de 2026, faça duas contas: uma com as horas extras até o dia 15 e outra com as horas a partir do dia 16.</p>
<h2>E os feriados?</h2>
<p>A regra de 1/6 trata do descanso semanal. A portaria não diz como calcular o reflexo das horas extras nos feriados que caem em outros dias, e esta calculadora não soma esse valor. Confira o que a convenção coletiva da sua categoria prevê, porque ela pode trazer regra mais favorável. Trabalhou no feriado? Calcule o <a href="feriado-trabalhado.html">pagamento em dobro</a>.</p>
<p>Fontes: <a href="https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/legislacao/portarias-1/portarias-vigentes-3/Portaria2041de19denovembrode2026compiladaem11.12.26.pdf">Portaria MTE 2.041/2026</a> e <a href="https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/fim-da-escala-6-x-1">perguntas e respostas do Ministério do Trabalho</a> (pergunta 22).</p>`,
  faq: [
    ['Com duas folgas por semana, o DSR sobre horas extras dobra?', 'Não. As duas folgas são remuneradas em conjunto e valem um dia de trabalho. O reflexo é de 1/6 do total de horas extras da semana, uma única vez.'],
    ['Sábado conta como dia útil no cálculo do DSR?', 'Na regra de 1/6, isso não importa: a conta não usa dias úteis. Para horas extras feitas até 15/12/2026, o sábado conta em regra como dia útil, a não ser que seja feriado ou que a convenção coletiva o trate como descanso.'],
    ['O DSR sobre horas extras entra nas férias, no 13º e no FGTS?', 'Sim, para horas extras habituais trabalhadas a partir de 20/03/2023. O TST decidiu que o aumento do DSR também conta no cálculo de férias, 13º, aviso prévio e FGTS (Tema 9 de recursos repetitivos).'],
    ['Quem falta sem justificativa perde o DSR?', 'Pode perder a remuneração do descanso daquela semana, em um valor único, mas continua com as duas folgas (Portaria MTE 2.041/2026, art. 12). Esta calculadora não faz esse desconto.'],
  ],
};
