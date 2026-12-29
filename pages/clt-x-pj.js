const C = require('../assets/calc.js');
const brl = (n) => 'R$ ' + n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

module.exports = {
  slug: 'clt-x-pj', ordem: 16, curto: 'CLT x PJ', grupo: 'Todo mês',
  titulo: 'Calculadora CLT x PJ 2027: quanto pedir como PJ para empatar',
  descricao: 'Compare CLT e PJ em 2027: salário líquido, 13º, férias com 1/3 e FGTS contra a nota como PJ no Simples Nacional ou MEI. Veja o valor que empata, por mês e por ano.',
  h1: 'CLT x PJ: qual proposta vale mais?',
  sub: 'Informe os dois valores. A conta soma 13º, férias e FGTS e mostra quanto o PJ precisa pagar para empatar.',
  aviso: 'Estimativa com as regras do Simples Nacional de 2027 e o salário mínimo de R$ 1.743. INSS e Imposto de Renda ainda pelas tabelas de 2026: a do INSS de 2027 não foi publicada. Não substitui contador.',
  campos: [
    { nome: 'sal', rotulo: 'Salário bruto como CLT (R$)', valor: 3000, obrigatorio: true },
    { nome: 'beneficios', rotulo: 'Benefícios CLT por mês, como vale-refeição e plano de saúde (R$, opcional)', valor: 0 },
    { nome: 'pj', rotulo: 'Valor mensal oferecido como PJ (R$)', valor: 4000, obrigatorio: true },
    { nome: 'regime', rotulo: 'Tipo de empresa', tipo: 'select', valor: 'simples', opcoes: [['simples', 'Simples Nacional'], ['mei', 'MEI']] },
    { nome: 'custos', rotulo: 'Custos por mês como PJ, como contador e plano de saúde (R$, opcional)', valor: 0 },
    { nome: 'deps', rotulo: 'Dependentes no IR', valor: 0, passo: '1' },
  ],
  calcular: function (v) {
    const op = { regime: v.regime, custos: v.custos, deps: v.deps }, mei = v.regime === 'mei';
    const c = CLT.cltAnual(v.sal, v.deps, v.beneficios), p = CLT.pjMensal(v.pj, op), empate = CLT.pjEmpate(c.porMes, op);
    const brl = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    const ano = Math.round(p.liquido * 1200) / 100, dif = Math.round((ano - c.total) * 100) / 100;
    let nota = dif ? 'Com esses dados, o PJ rende ' + brl(Math.abs(dif)) + (dif > 0 ? ' a mais' : ' a menos') + ' por ano que o CLT.' : 'Com esses dados, os dois empatam.';
    if (!v.custos) nota += ' Você não informou custos como PJ. Se for pagar contador ou plano de saúde, inclua: o valor que empata sobe.';
    if (!mei && v.pj - p.das - p.custos < p.proLabore) nota += ' Atenção: a nota não cobre o imposto, os custos e o pró-labore de um salário mínimo.';
    return { linhas: [
      ['PJ que empata, por mês', empate ?? (mei ? 'Não empata dentro do limite do MEI' : 'Acima de R$ 60.000'), 1],
      ['Por mês: CLT e PJ'], ['CLT, total por mês', c.porMes], ['PJ, sobra por mês', p.liquido],
      ['Por ano: CLT e PJ'], ['CLT, total por ano', c.total], ['PJ, sobra por ano', ano], [dif < 0 ? 'PJ a menos por ano' : 'PJ a mais por ano', Math.abs(dif)],
      ['CLT: o que entra no ano'], ['11 salários líquidos', c.salarios], ['Férias com 1/3, líquidas', c.ferias], ['13º líquido', c.decimo], ['FGTS', c.fgts], ['Benefícios', c.beneficios],
      ['PJ: o que sai da nota no mês'], [mei ? 'Guia DAS do MEI' : 'Imposto do Simples', p.das],
      ...(mei ? [] : [['INSS de 11% sobre o pró-labore de ' + brl(p.proLabore), p.inss], ['Imposto de Renda do pró-labore', p.irrf]]),
      ['Custos informados', p.custos]], nota };
  },
  conteudo: `<h2>Como comparar CLT e PJ</h2>
<p>Comparar o salário bruto com o valor da nota engana. No CLT, parte do dinheiro vem fora do salário do mês: 13º, 1/3 de férias e FGTS. No PJ, é do valor da nota que saem o imposto, o INSS e os custos da empresa. Por isso a conta usa o <strong>ano inteiro</strong> e depois divide por 12.</p>
<h2>Quanto pedir como PJ para empatar</h2>
<p>Valores para empresa no Simples Nacional, sem benefícios, sem dependentes e sem custos de PJ:</p>
<table><tr><th>Salário CLT</th><th>CLT, total por mês</th><th>PJ que empata</th></tr>
${[2000, 3000, 5000, 8000, 12000].map((s) => { const m = C.cltAnual(s).porMes; return `<tr><td>${brl(s)}</td><td>${brl(m)}</td><td>${brl(C.pjEmpate(m))}</td></tr>`; }).join('\n')}</table>
<p>Com vale-refeição, plano de saúde ou contador na conta, o valor que empata sobe. Preencha esses campos na calculadora.</p>
<h2>O que entra no lado CLT</h2>
<ul><li>11 meses de <a href="salario-liquido.html">salário líquido</a>, já sem INSS e Imposto de Renda.</li>
<li>1 mês de <a href="ferias.html">férias com 1/3</a>, também líquido.</li>
<li><a href="decimo-terceiro.html">13º salário</a> líquido.</li>
<li><a href="fgts.html">FGTS</a>: 8% sobre os salários, o 13º e o 1/3 de férias. É seu, mas só pode ser sacado nos casos previstos em lei.</li>
<li>Os benefícios que você informar, por 12 meses. Informe o valor já sem a parte descontada de você.</li></ul>
<p>Exemplo com salário de R$ 3.000: R$ 30.265,40 de salários, R$ 3.631,40 de férias, R$ 2.751,40 de 13º e R$ 3.200,00 de FGTS. Total de R$ 39.848,20 no ano, ou R$ 3.320,68 por mês.</p>
<h2>O que sai do lado PJ no Simples Nacional</h2>
<ul><li><strong>Imposto do Simples</strong>, pela tabela do Anexo III, que depende do faturamento de 12 meses.</li>
<li><strong>INSS</strong> de 11% sobre o pró-labore, que é o pagamento do dono pelo trabalho na empresa, até o teto de R$ 8.475,55 (tabela de 2026).</li>
<li><strong>Imposto de Renda</strong> sobre o pró-labore, pela mesma tabela mensal do CLT.</li>
<li>Os custos que você informar.</li></ul>
<table><tr><th>Nota por mês (12 iguais)</th><th>Alíquota do Anexo III</th><th>Valor a deduzir no ano</th></tr>
<tr><td>Até R$ 15.000</td><td>6%</td><td>—</td></tr>
<tr><td>De R$ 15.000,01 a R$ 30.000</td><td>11,2%</td><td>R$ 9.360</td></tr>
<tr><td>De R$ 30.000,01 a R$ 60.000</td><td>13,5%</td><td>R$ 17.640</td></tr></table>
<p>A alíquota que vale de verdade é: (faturamento de 12 meses × alíquota − valor a deduzir) ÷ faturamento de 12 meses. Com nota de R$ 20.000, são R$ 240.000 no ano, e o imposto fica em 7,3%: R$ 1.460 por mês.</p>
<h2>Fator R: por que o pró-labore muda o imposto</h2>
<p>Muitos serviços intelectuais e técnicos, como programação, design, engenharia e consultoria, pagam pelo Anexo III só quando a folha de pagamento, incluído o pró-labore, chega a <strong>28% do faturamento</strong> de 12 meses. Abaixo disso, pagam pelo Anexo V, que começa em 15,5%.</p>
<p>Com nota de R$ 10.000 e pró-labore de R$ 2.800, o imposto do Simples é de R$ 600. Com pró-labore menor, seria de R$ 1.550. A calculadora usa sempre 28% da nota, ou um salário mínimo quando 28% der menos que isso.</p>
<h2>E se for MEI?</h2>
<p>O MEI de serviços paga só a guia DAS, de R$ 93,15 por mês em 2027, que já inclui o INSS. Mas nem toda ocupação pode ser MEI, e o <a href="limite-mei-2027.html">limite de 2027 é de R$ 110.000</a> no ano. A contribuição ao INSS é sobre um salário mínimo, então a base para aposentadoria e auxílios também é menor.</p>
<h2>O que esta conta simplifica</h2>
<ul><li>Considera 12 notas iguais. Quem para um mês sem receber fica com 11. Para compensar, o valor precisa ser cerca de 9% maior (12 ÷ 11).</li>
<li>Trata como isento o lucro que sobra na empresa. Isso exige contabilidade que comprove o lucro. Sem ela, a parte isenta nos serviços em geral é limitada a 32% da nota menos o imposto do Simples, e o restante pode pagar Imposto de Renda. Vale também para o MEI.</li>
<li>Não serve para advocacia, limpeza, vigilância e obras (Anexo IV), nem para empresa fora do Simples.</li>
<li>Vai até R$ 60.000 por mês de nota.</li>
<li>Não inclui multa de 40% do FGTS, aviso prévio e seguro-desemprego, que só existem para o CLT e dependem de como o contrato termina.</li>
<li>Não calcula a diferença na aposentadoria. No PJ, o INSS é pago sobre o pró-labore, que costuma ser menor que a nota.</li></ul>
<h2>PJ com rotina de empregado</h2>
<p>A lei olha para como o trabalho acontece, e não só para o contrato. Pela CLT, é empregado quem presta serviço pessoalmente, de forma contínua, com salário e sob as ordens da empresa (arts. 2º e 3º). Um contrato feito para afastar esses direitos é nulo (art. 9º). Já o autônomo contratado conforme a lei não é empregado, mesmo com exclusividade (art. 442-B).</p>
<p>Então, um PJ com chefe, horário e rotina de empregado pode ter o vínculo de emprego reconhecido. Quem decide é a Justiça, caso a caso. A lei do Simples também não aceita empresa cujo dono tenha com o cliente, ao mesmo tempo, relação de pessoalidade, subordinação e habitualidade (LC 123/2006, art. 3º, § 4º, XI). Se for o seu caso, converse com o sindicato ou com um advogado antes de assinar.</p>
<h2>O que falta o STF decidir</h2>
<p>O Supremo Tribunal Federal (STF) ainda vai decidir quando a contratação como PJ é válida. É o Tema 1.389, e a decisão vai valer como referência para os casos iguais. Para o julgamento, não há data confirmada até 29/12/2026, dia em que conferimos esta seção.</p>
<p>Desde a decisão de 17/06/2026, as ações sobre o assunto podem andar na primeira instância e nos Tribunais Regionais do Trabalho. Depois dessa etapa, elas param até o STF decidir.</p>
<p>Se você é PJ com rotina de empregado, guarde provas dessa rotina e procure um advogado ou o sindicato. Em regra, o prazo para entrar com ação termina dois anos após o fim do contrato, e dá para cobrar os últimos cinco anos (CLT, art. 11).</p>
<p>Fontes desta seção: <a href="https://www.conjur.com.br/wp-content/uploads/2026/06/ARE-1532603-Pejotizacao.pdf">decisão de 17/06/2026 no ARE 1.532.603</a> (cópia publicada pelo Conjur), <a href="https://conjur.com.br/2026-jun-18/gilmar-libera-retomada-de-acoes-sobre-pejotizacao-na-justica-do-trabalho-ate-julgamento-de-tema-na-corte/">notícia do Conjur de 18/06/2026</a> e <a href="https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm">CLT</a>.</p>
<h2>Fontes da calculadora</h2>
<p><a href="https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp123.htm">LC 123/2006, arts. 3º, 13, 14 e 18</a> (Simples Nacional), <a href="https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm">LC 214/2025, Anexos XX e XXII</a> (tabelas de 2027 e 2028), <a href="https://www.planalto.gov.br/ccivil_03/leis/l8212cons.htm">Lei 8.212/1991, arts. 12, 21, 28 e 30</a> e <a href="https://www.planalto.gov.br/ccivil_03/decreto/d3048.htm">Decreto 3.048/1999, art. 216, § 26</a> (INSS do pró-labore), <a href="https://www.planalto.gov.br/ccivil_03/leis/l9249.htm">Lei 9.249/1995, art. 15</a> (32% dos serviços), <a href="https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/L15270.htm">Lei 15.270/2025</a> (Imposto de Renda), <a href="https://www.planalto.gov.br/ccivil_03/leis/l8036consol.htm">Lei 8.036/1990, art. 15</a> (FGTS), <a href="https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452compilado.htm">CLT</a>, <a href="https://www.planalto.gov.br/ccivil_03/leis/l6019.htm">Lei 6.019/1974, art. 5º-C</a> e <a href="https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/D13219.htm">Decreto 13.219/2026</a> (salário mínimo).</p>`,
  faq: [
    ['Quanto um PJ precisa ganhar para empatar com um CLT de R$ 3.000?', 'Cerca de R$ 3.737 por mês no Simples Nacional, sem contar benefícios nem custos como contador. O total do CLT, com férias, 13º e FGTS, equivale a R$ 3.320,68 por mês.'],
    ['PJ tem direito a férias, 13º e FGTS?', 'Esses direitos são do empregado com carteira. Quem é PJ recebe o que estiver no contrato, por isso a comparação soma esses valores no lado CLT.'],
    ['O que é o Fator R?', 'É a divisão entre a folha de pagamento, incluído o pró-labore, e o faturamento da empresa, os dois em 12 meses. Se der 28% ou mais, vários serviços pagam o Simples pelo Anexo III, que começa em 6%, e não pelo Anexo V, que começa em 15,5%.'],
    ['A empresa pode me demitir e me contratar como PJ?', 'A Lei 6.019/1974, art. 5º-C, impede a contratação de prestadora de serviços cujo sócio tenha trabalhado para a contratante nos 18 meses anteriores, com ou sem vínculo de emprego. A exceção é o sócio aposentado.'],
  ],
};
