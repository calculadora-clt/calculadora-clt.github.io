module.exports = {
  slug: 'aviso-previo', ordem: 11, curto: 'Aviso prévio', grupo: 'Saída da empresa',
  titulo: 'Calculadora de Aviso Prévio 2027: dias, data final e valor',
  descricao: 'Calcule o aviso prévio proporcional: quantos dias são, quando o contrato termina e o valor, trabalhado ou indenizado. Inclui pedido de demissão e acordo.',
  h1: 'Calculadora de aviso prévio 2027',
  sub: 'Veja quantos dias são, em que data o contrato termina e quanto vale.',
  aviso: 'Valores brutos, só do aviso. Estimativa: convenção coletiva ou contrato podem dar mais dias, e o cálculo final é do RH.',
  campos: [
    { nome: 'sal', rotulo: 'Salário bruto (R$)', valor: 3000, obrigatorio: true },
    { nome: 'admissao', rotulo: 'Data de admissão', tipo: 'date' },
    { nome: 'comunicacao', rotulo: 'Dia em que o aviso foi dado', tipo: 'date' },
    { nome: 'tipo', rotulo: 'Motivo da saída', tipo: 'select', valor: 'sem_justa', opcoes: [['sem_justa', 'Demissão sem justa causa'], ['pedido', 'Pedido de demissão'], ['acordo', 'Acordo (demissão consensual)']] },
    { nome: 'forma', rotulo: 'O aviso será trabalhado?', tipo: 'select', valor: 'nao', opcoes: [['nao', 'Não'], ['sim', 'Sim']] },
  ],
  calcular: function (v) {
    const r = CLT.avisoPrevio({ sal: v.sal, admissao: v.admissao, comunicacao: v.comunicacao, tipo: v.tipo, trabalhado: v.forma === 'sim' });
    const dias = String(r.dias).replace('.', ',') + ' dias', data = r.fim && r.fim.split('-').reverse().join('/');
    const l = [['Anos completos de empresa', String(r.anos)]];
    let nota;
    if (v.tipo === 'pedido') {
      if (v.forma === 'sim') {
        l.push(['Dias de aviso', dias], ['Fim do contrato', data], ['Salário do período do aviso', r.valor, 1]);
        nota = 'Quem pede demissão cumpre 30 dias, sem os dias extras por ano de empresa.';
      } else {
        l.push(['Dias não cumpridos', dias], ['Desconto que a empresa pode fazer', r.valor, 1]);
        nota = 'A empresa pode descontar esse valor da rescisão ou dispensar você do aviso. Se ela dispensar, peça isso por escrito.';
      }
    } else if (v.forma === 'sim') {
      l.push(['Dias de aviso', dias], ['Fim do contrato', data], ['Salário do período do aviso', r.valor, 1]);
      nota = v.tipo === 'acordo' ? 'No acordo, só o aviso indenizado cai pela metade.' : 'Você escolhe: trabalhar 2 horas a menos por dia ou faltar 7 dias corridos, sem desconto no salário.';
      if (v.tipo === 'sem_justa' && r.dias > 30) nota += ' O TST já decidiu que a empresa só pode exigir trabalho em 30 dias. Os outros ' + (r.dias - 30) + ' devem ser pagos sem trabalho.';
    } else if (v.tipo === 'acordo') {
      l.push(['Aviso indenizado, pela metade', dias], ['Valor do aviso', r.valor, 1]);
      nota = 'A lei manda pagar metade do aviso no acordo, mas não diz como contar a data final. Confirme com o RH a data que vai para a carteira.';
    } else {
      l.push(['Dias de aviso', dias], ['Fim do contrato, com a projeção', data], ['Valor do aviso indenizado', r.valor, 1]);
      nota = 'O aviso indenizado conta como tempo de serviço. Por isso, a data de saída na carteira é o fim do aviso, e não o último dia trabalhado.';
    }
    return { linhas: l, nota: nota + ' Para ver o total a receber, use a <a href="rescisao.html">calculadora de rescisão</a>.' };
  },
  conteudo: `<h2>Quantos dias de aviso prévio você tem</h2>
<p>Quem é demitido sem justa causa tem 30 dias de aviso, mais 3 dias por ano completo na mesma empresa. O limite é de 90 dias, alcançado com 20 anos (Lei 12.506/2011).</p>
<table><tr><th>Anos completos</th><th>Dias de aviso</th></tr>
<tr><td>Menos de 1</td><td>30</td></tr>
<tr><td>1</td><td>33</td></tr>
<tr><td>2</td><td>36</td></tr>
<tr><td>3</td><td>39</td></tr>
<tr><td>5</td><td>45</td></tr>
<tr><td>10</td><td>60</td></tr>
<tr><td>15</td><td>75</td></tr>
<tr><td>20 ou mais</td><td>90</td></tr></table>
<p>A calculadora conta os anos completos até o dia em que o aviso foi dado.</p>
<h2>O que muda em cada tipo de saída</h2>
<table><tr><th>Saída</th><th>Aviso trabalhado</th><th>Aviso não trabalhado</th></tr>
<tr><td>Demissão sem justa causa</td><td>Salário do período</td><td>A empresa paga todos os dias</td></tr>
<tr><td>Pedido de demissão</td><td>30 dias, com salário</td><td>A empresa pode descontar 30 dias</td></tr>
<tr><td>Acordo</td><td>Salário do período</td><td>A empresa paga metade</td></tr>
<tr><td>Justa causa</td><td>Não há aviso</td><td>Não há aviso</td></tr></table>
<h2>Como contar a data final</h2>
<p>O dia em que o aviso foi dado não entra na conta, e o último dia entra (Súmula 380 do TST). Um aviso de 30 dias dado em 4 de janeiro termina em 3 de fevereiro. São dias corridos, com fins de semana e feriados.</p>
<p>No aviso indenizado, você para de trabalhar na hora, mas o período conta como tempo de serviço. Isso pode aumentar o 13º e as férias proporcionais.</p>
<h2>Aviso trabalhado: 2 horas a menos ou 7 dias</h2>
<p>Se a demissão partiu da empresa, a jornada diminui 2 horas por dia durante o aviso, com o salário inteiro. Se preferir, você trabalha no horário normal e falta 7 dias corridos. Quem pediu demissão não tem essa redução.</p>
<p>Em 2017, o TST decidiu que a empresa só pode exigir trabalho nos primeiros 30 dias. No caso julgado, ela teve de pagar os 3 dias trabalhados a mais.</p>
<h2>Exemplos calculados</h2>
<p>Todos com salário de R$ 3.000, ou R$ 100 por dia:</p>
<table><tr><th>Situação</th><th>Conta</th><th>Resultado</th></tr>
<tr><td>Admissão em 10/03/2023, demissão sem justa causa em 21/12/2026, indenizado</td><td>3 anos: 30 + 9 = 39 dias</td><td>R$ 3.900 e contrato até 29/01/2027</td></tr>
<tr><td>Pedido de demissão em 04/01/2027, trabalhado</td><td>30 dias, com qualquer tempo de empresa</td><td>R$ 3.000 e contrato até 03/02/2027</td></tr>
<tr><td>Admissão em 10/01/2025, acordo em 20/09/2026, indenizado</td><td>1 ano: 33 ÷ 2 = 16,5 dias</td><td>R$ 1.650</td></tr></table>
<p>Quem faz horas extras com frequência deve somar a média delas ao salário para calcular o aviso indenizado.</p>
<p>Foi demitido sem justa causa? Veja também o <a href="seguro-desemprego.html">seguro-desemprego</a> e a <a href="fgts.html">multa do FGTS</a>.</p>
<p>Fontes: <a href="https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452compilado.htm">CLT, arts. 484-A e 487 a 491</a>, <a href="https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12506.htm">Lei 12.506/2011</a>, <a href="https://www.tst.jus.br/en/livro-de-jurisprudencia-indice">Súmula 380 e OJ 82 do TST</a> e <a href="https://www.tst.jus.br/en/-/tst-decide-que-aviso-previo-proporcional-e-obrigacao-limitada-ao-empregador">decisão do TST sobre os dias extras</a>.</p>`,
  faq: [
    ['Quem pede demissão cumpre mais de 30 dias de aviso?', 'Não. Para o TST, os 3 dias extras por ano são um direito do trabalhador, e não uma obrigação. Quem pede demissão cumpre 30 dias.'],
    ['Quem tem menos de 1 ano de empresa tem aviso prévio?', 'Sim, de 30 dias. Os dias extras começam quando você completa o primeiro ano: aí são 33.'],
    ['A empresa pode voltar atrás depois de dar o aviso?', 'Só se você aceitar. O mesmo vale para quem pediu demissão: a empresa pode aceitar ou não. Se os dois concordarem, o contrato continua como se o aviso não tivesse existido.'],
    ['O empregado doméstico tem aviso proporcional?', 'Sim. A Lei Complementar 150/2015 prevê 30 dias, mais 3 por ano de serviço, até 90 dias.'],
  ],
};
