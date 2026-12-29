module.exports = {
  slug: 'fgts', ordem: 12, curto: 'FGTS', grupo: 'Saída da empresa',
  titulo: 'Calculadora de FGTS 2027: depósito mensal, saldo e multa de 40%',
  descricao: 'Calcule o depósito mensal do FGTS, o saldo estimado e a multa de 40% na demissão ou de 20% no acordo. Grátis, sem cadastro.',
  h1: 'Calculadora de FGTS 2027',
  sub: 'Estime os depósitos, o saldo e a multa de 40% ou de 20%.',
  aviso: 'O saldo é uma estimativa, sem rendimento: nem juros, nem correção, nem distribuição de resultados. O valor certo está no extrato da Caixa, no aplicativo FGTS.',
  campos: [
    { nome: 'sal', rotulo: 'Salário bruto por mês (R$)', valor: 3000, obrigatorio: true },
    { nome: 'meses', rotulo: 'Meses de trabalho nesta empresa', valor: 24, passo: '1', obrigatorio: true },
    { nome: 'tipo', rotulo: 'Motivo da saída', tipo: 'select', valor: 'sem_justa', opcoes: [['sem_justa', 'Demissão sem justa causa'], ['acordo', 'Acordo (demissão consensual)'], ['pedido', 'Pedido de demissão'], ['justa', 'Demissão por justa causa']] },
    { nome: 'saldo', rotulo: 'Saldo no extrato, só desta empresa (R$, opcional)', valor: '' },
    { nome: 'saques', rotulo: 'Saques já feitos desta conta (R$, opcional)', valor: '' },
    { nome: 'aniversario', rotulo: 'Escolhi o saque-aniversário', tipo: 'checkbox' },
  ],
  calcular: function (v) {
    const r = CLT.fgts({ sal: v.sal, meses: v.meses, tipo: v.tipo, saldoReal: v.saldo, saques: v.saques, aniversario: v.aniversario });
    const l = [['Depósito por mês (8%)', r.deposito]];
    if (r.estimado) l.push(['Depósitos sobre os salários', r.depSalarios], ['Depósitos sobre o 13º', r.dep13]);
    if (v.saques) l.push(['Saques informados', v.saques]);
    l.push([r.estimado ? 'Saldo estimado, sem rendimento' : 'Saldo do extrato', r.saldo, 1]);
    if (r.multa) l.push(['Multa de ' + r.pctMulta + '%', r.multa]);
    if (v.tipo === 'sem_justa' || v.tipo === 'acordo') l.push(['Saque do saldo liberado', r.saque]);
    let nota = r.estimado ? 'Estimativa com o salário de hoje em todos os meses. O valor certo está no extrato da Caixa. ' : '';
    if (!r.multa) nota += 'Neste tipo de saída não há multa nem saque pela rescisão. O saldo continua na sua conta. ';
    else if (v.aniversario) nota += v.tipo === 'sem_justa' ? 'No saque-aniversário, a demissão libera a multa, mas não o saldo. ' : 'No saque-aniversário, o acordo não libera o saldo. Confirme com a Caixa como sacar a multa. ';
    if (r.multa && v.saques) nota += 'A multa é calculada sobre todos os depósitos, sem descontar os saques. ';
    return { linhas: l, nota: nota + 'Veja as outras verbas na <a href="rescisao.html">calculadora de rescisão</a>.' };
  },
  conteudo: `<h2>Quanto a empresa deposita por mês</h2>
<p>A empresa deposita 8% da sua remuneração bruta, até o dia 20 do mês seguinte. Esse valor não sai do seu salário. Horas extras, adicionais e o 13º também entram na conta.</p>
<h2>O que a estimativa considera</h2>
<ul><li>O mesmo salário em todos os meses. Se você já ganhou menos, o saldo real tende a ser menor.</li>
<li>8% sobre 1/12 de 13º por mês trabalhado.</li>
<li>Nenhum rendimento. A conta rende 3% ao ano mais correção, e o STF decidiu que, desde 17/06/2024, o total deve cobrir pelo menos a inflação.</li>
<li>Nenhum depósito sobre horas extras, adicional de férias ou aviso prévio.</li></ul>
<p>Para um cálculo mais próximo do real, abra o extrato no aplicativo FGTS, procure o contrato desta empresa e informe o saldo e os saques.</p>
<h2>Multa e saque em cada tipo de saída</h2>
<table><tr><th>Saída</th><th>Multa</th><th>Saque do saldo</th></tr>
<tr><td>Demissão sem justa causa</td><td>40%</td><td>Tudo</td></tr>
<tr><td>Acordo</td><td>20%</td><td>Até 80%</td></tr>
<tr><td>Pedido de demissão</td><td>Não há</td><td>Não</td></tr>
<tr><td>Justa causa</td><td>Não há</td><td>Não</td></tr></table>
<p>A multa é paga pela empresa. Ela incide sobre todos os depósitos do contrato, com os rendimentos. O que você já sacou não diminui essa base.</p>
<p>Quem está no saque-aniversário e é demitido sem justa causa saca a multa, mas o saldo fica retido. A volta ao saque-rescisão só vale a partir do 25º mês depois do pedido.</p>
<h2>Exemplos calculados</h2>
<p>Salário de R$ 3.000 e 24 meses de empresa. O depósito é de R$ 240 por mês:</p>
<table><tr><th>Situação</th><th>Conta</th><th>Resultado</th></tr>
<tr><td>Saldo estimado</td><td>240 × 24 = 5.760, mais 480 sobre o 13º</td><td>R$ 6.240</td></tr>
<tr><td>Demissão sem justa causa</td><td>6.240 × 40%</td><td>Multa de R$ 2.496 e saque de R$ 6.240</td></tr>
<tr><td>Acordo</td><td>6.240 × 20% e 6.240 × 80%</td><td>Multa de R$ 1.248 e saque de R$ 4.992</td></tr>
<tr><td>Sem justa causa, com R$ 1.000 já sacados</td><td>Multa sobre 6.240; saldo de 6.240 − 1.000</td><td>Multa de R$ 2.496 e saque de R$ 5.240</td></tr></table>
<h2>Contratos com outra regra</h2>
<p>Esta calculadora não serve para estes casos:</p>
<ul><li><strong>Aprendiz:</strong> o depósito é de 2%.</li>
<li><strong><a href="primeiro-emprego.html">Contrato de primeiro emprego</a>:</strong> criado pela Lei 15.601, em vigor desde 29/12/2026, para jovens de 18 a 29 anos. O depósito é de 2% na microempresa, 4% na empresa de pequeno porte e em entidades sem fins lucrativos, e 6% nas demais.</li>
<li><strong>Empregado doméstico:</strong> além dos 8%, o patrão deposita 3,2% por mês, que substituem a multa de 40%.</li></ul>
<h2>Antes de assinar a rescisão</h2>
<p>Confira no extrato se há depósito em todos os meses. Depois, veja quantos dias você tem de <a href="aviso-previo.html">aviso prévio</a> e, se foi demitido sem justa causa, calcule o <a href="seguro-desemprego.html">seguro-desemprego</a>.</p>
<p>Fontes: <a href="https://www.planalto.gov.br/ccivil_03/leis/l8036consol.htm">Lei 8.036/1990, arts. 13, 15, 18 e 20 a 20-D</a>, <a href="https://www.planalto.gov.br/ccivil_03/decreto/d99684.htm">Decreto 99.684/1990, art. 9º</a>, <a href="https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452compilado.htm">CLT, art. 484-A</a>, <a href="https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/L15601.htm">Lei 15.601/2026</a>, <a href="https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp150.htm">Lei Complementar 150/2015</a> e <a href="https://noticias.stf.jus.br/postsnoticias/saldos-do-fgts-devem-ser-corrigidas-no-minimo-pelo-indice-da-inflacao-decide-stf/">decisão do STF sobre a correção</a>.</p>`,
  faq: [
    ['O FGTS é descontado do salário?', 'Não. O depósito é uma obrigação da empresa, calculada sobre a sua remuneração, e não diminui o que você recebe.'],
    ['A multa de 40% diminui se eu já saquei parte do FGTS?', 'Não. A base são todos os depósitos feitos durante o contrato, com correção e juros, sem descontar os saques.'],
    ['Quem pede demissão perde o FGTS?', 'Não perde, mas não pode sacar por causa da saída nem recebe multa. O saldo continua na conta.'],
    ['Por que o saldo do extrato é diferente do calculado aqui?', 'Porque a calculadora usa o salário atual em todos os meses e deixa o rendimento de fora. Se a diferença for grande, confira no extrato se falta algum depósito.'],
  ],
};
