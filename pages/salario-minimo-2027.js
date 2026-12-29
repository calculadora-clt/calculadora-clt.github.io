module.exports = {
  slug: 'salario-minimo-2027', ordem: 9, curto: 'Salário mínimo 2027', grupo: 'Todo mês',
  aviso: 'Valores brutos, com o mínimo do Decreto 13.219/2026 (2027) e do Decreto 12.797/2025 (2026). Não inclui descontos.',
  titulo: 'Salário mínimo 2027: R$ 1.743 por mês, valor do dia e da hora',
  descricao: 'O salário mínimo de 2027 é de R$ 1.743,00, com R$ 58,10 por dia e R$ 8,30 por hora. Veja quanto aumentou, quando começa e o que muda junto.',
  h1: 'Salário mínimo 2027: R$ 1.743',
  sub: 'Vale a partir de 1º de janeiro de 2027. Calcule qualquer percentual do mínimo, como 30% de uma pensão ou 150% para um salário e meio.',
  campos: [
    { nome: 'pct', rotulo: 'Percentual do salário mínimo (%)', valor: 100, obrigatorio: true },
  ],
  calcular: function (v) {
    const [a, b] = [2026, 2027].map((ano) => Math.round(CLT.T.minimos[ano] * v.pct) / 100);
    return { linhas: [['Em 2026', a], ['Em 2027', b, 1], ['Diferença por mês', b - a]], nota: '' };
  },
  conteudo: `<h2>Valores do salário mínimo em 2027</h2>
<table><tr><th></th><th>2026</th><th>2027</th></tr>
<tr><td>Por mês</td><td>R$ 1.621,00</td><td>R$ 1.743,00</td></tr>
<tr><td>Por dia</td><td>R$ 54,04</td><td>R$ 58,10</td></tr>
<tr><td>Por hora</td><td>R$ 7,37</td><td>R$ 8,30 (R$ 8,72 a partir de 16/12/2027)</td></tr></table>
<p>O aumento é de <strong>R$ 122,00 por mês</strong>, ou 7,53%. Os valores de 2027 estão no Decreto 13.219, de 23/12/2026.</p>
<h2>Por que há dois valores por hora</h2>
<p>Com a <a href="jornada-42-horas.html">jornada de 42 horas</a>, o valor da hora é o salário dividido por 210: R$ 1.743 ÷ 210 = R$ 8,30. Em 16/12/2027 a jornada máxima cai para 40 horas e o divisor passa a ser 200, o que leva a hora a R$ 8,72. O salário do mês continua em R$ 1.743.</p>
<h2>Quando o novo valor cai na conta</h2>
<p>O salário de janeiro de 2027 já segue o novo mínimo. Ele deve ser pago até o quinto dia útil de fevereiro (CLT, art. 459). O pagamento feito no começo de janeiro é o de dezembro, ainda com o mínimo de R$ 1.621.</p>
<h2>O que muda junto com o mínimo</h2>
<p>Para quem ganha um salário mínimo com carteira assinada, em valores brutos:</p>
<table><tr><th>Item</th><th>Conta</th><th>Valor em 2027</th></tr>
<tr><td>Hora extra a 50%</td><td>R$ 8,30 × 1,5</td><td>R$ 12,45</td></tr>
<tr><td>13º salário completo</td><td>um salário</td><td>R$ 1.743,00</td></tr>
<tr><td>Férias de 30 dias + 1/3</td><td>R$ 1.743 + R$ 581</td><td>R$ 2.324,00</td></tr>
<tr><td>Depósito mensal do FGTS</td><td>8%, pago pela empresa</td><td>R$ 139,44</td></tr></table>
<p>Também acompanham o salário mínimo:</p>
<ul><li><strong>Seguro-desemprego:</strong> nenhuma parcela pode ser menor que o mínimo (Lei 7.998/1990, art. 5º).</li>
<li><strong>Aposentadoria e outros benefícios do INSS que substituem o salário:</strong> não podem ficar abaixo de um mínimo (Constituição, art. 201).</li>
<li><strong>BPC:</strong> o benefício é de um salário mínimo por mês (Constituição, art. 203).</li>
<li><strong>Abono salarial do PIS/Pasep:</strong> vai até um salário mínimo, pelo valor em vigor na data do pagamento (Lei 7.998/1990, art. 9º). Calcule o seu <a href="pis-2027.html">abono do PIS 2027 e veja a data</a>.</li>
<li><strong>Guia do MEI:</strong> a parte do INSS é 5% do mínimo, ou R$ 87,15. Veja o <a href="limite-mei-2027.html">valor do DAS e o limite do MEI em 2027</a>.</li>
<li><strong>Adicional de insalubridade:</strong> a CLT (art. 192) prevê 10%, 20% ou 40% do mínimo, o que dá R$ 174,30, R$ 348,60 ou R$ 697,20. A convenção coletiva pode usar uma base maior.</li></ul>
<h2>E o desconto do INSS?</h2>
<p>A tabela do INSS de 2027 ainda não foi publicada até 29/12/2026. Por isso, esta página mostra só valores brutos. A <a href="salario-liquido.html">calculadora de salário líquido</a> usa a tabela de 2026.</p>
<h2>Piso do estado ou da categoria</h2>
<p>Alguns estados têm piso regional, e muitas categorias têm piso em convenção coletiva. Se o piso que se aplica a você for maior que o mínimo nacional, é ele que vale.</p>
<p>Fontes: <a href="https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/D13219.htm">Decreto 13.219/2026</a> (mínimo de 2027), <a href="https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/decreto/D12797.htm">Decreto 12.797/2025</a> (mínimo de 2026) e <a href="https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d13173.htm">Decreto 13.173/2026</a> (divisores).</p>`,
  faq: [
    ['Qual é o valor do salário mínimo em 2027?', 'R$ 1.743,00 por mês a partir de 1º de janeiro de 2027. O valor do dia é R$ 58,10 e o da hora é R$ 8,30, que sobe para R$ 8,72 em 16/12/2027.'],
    ['Quanto aumentou o salário mínimo de 2026 para 2027?', 'Aumentou R$ 122,00, de R$ 1.621,00 para R$ 1.743,00. É uma alta de 7,53%.'],
    ['Quanto é um salário mínimo e meio em 2027?', 'R$ 2.614,50. Dois salários mínimos são R$ 3.486,00 e três são R$ 5.229,00.'],
    ['Quem ganha mais que o mínimo tem o mesmo aumento?', 'Não automaticamente. O reajuste de quem ganha acima do mínimo depende da convenção ou do acordo coletivo da categoria, ou da decisão da empresa.'],
  ],
};
