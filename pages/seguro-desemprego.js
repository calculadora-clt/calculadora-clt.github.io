module.exports = {
  slug: 'seguro-desemprego', ordem: 10, curto: 'Seguro-desemprego', grupo: 'Saída da empresa',
  titulo: 'Calculadora Seguro-Desemprego 2027: valor e número de parcelas',
  descricao: 'Calcule o seguro-desemprego em 2027: se você tem direito, quantas parcelas recebe e o valor de cada uma, com o piso de R$ 1.743. Grátis, sem cadastro.',
  h1: 'Calculadora de seguro-desemprego 2027',
  sub: 'Veja se você tem direito, quantas parcelas recebe e o valor de cada uma.',
  aviso: 'Faixas salariais de 2026, as últimas publicadas pelo Ministério do Trabalho. A tabela de 2027 ainda não saiu, então parcelas acima do salário mínimo podem mudar. Estimativa: quem decide é o Ministério do Trabalho.',
  campos: [
    { nome: 'media', rotulo: 'Média dos 3 últimos salários brutos (R$)', valor: 2500, obrigatorio: true },
    { nome: 'tipo', rotulo: 'Motivo da saída', tipo: 'select', valor: 'sem_justa', opcoes: [['sem_justa', 'Sem justa causa ou indireta'], ['pedido', 'Pedido de demissão'], ['acordo', 'Acordo (demissão consensual)'], ['justa', 'Demissão por justa causa']] },
    { nome: 'pedido', rotulo: 'Qual é o seu pedido', tipo: 'select', valor: '1', opcoes: [['1', '1ª vez (últimos 18 meses)'], ['2', '2ª vez (últimos 12 meses)'], ['3', '3ª vez ou mais (últimos 6 meses)'], ['domestico', 'Doméstico (últimos 24 meses)']] },
    { nome: 'carencia', rotulo: 'Meses com salário dentro desse período', valor: 12, passo: '1', obrigatorio: true },
    { nome: 'meses36', rotulo: 'Meses trabalhados nos últimos 36 meses, sem os empregos já usados em outro pedido', valor: 24, passo: '1', obrigatorio: true },
    { nome: 'intervalo', rotulo: 'Se já recebeu antes: meses entre a dispensa daquele pedido e a de agora', valor: '', passo: '1' },
    { nome: 'pagamento', rotulo: 'Data de pagamento da parcela (define o salário mínimo)', tipo: 'select', valor: '2027', opcoes: [['2027', 'Desde 11/01/27 (R$ 1.743)'], ['2026', 'Até 10/01/27 (R$ 1.621)']] },
  ],
  calcular: function (v) {
    const r = CLT.seguroDesemprego({ media: v.media, tipo: v.tipo, pedido: v.pedido, carencia: v.carencia, meses36: v.meses36, intervalo: v.intervalo, minimo: CLT.T.minimos[v.pagamento] });
    if (!r.direito) return { linhas: [['Direito ao seguro-desemprego', 'Não']], nota: r.motivo };
    const dom = v.pedido === 'domestico';
    const l = [['Direito ao seguro-desemprego', 'Sim, pelos dados informados'], ['Quantidade de parcelas', dom ? 'até ' + r.parcelas : String(r.parcelas)]];
    if (!dom) l.push(['Resultado da tabela de 2026', r.tabela]);
    l.push(['Valor de cada parcela', r.valor, 1], ['Soma das parcelas', r.total]);
    let nota = 'Peça entre o 7º e o ' + (dom ? '90º' : '120º') + ' dia depois da dispensa.';
    if (dom) nota = 'O empregado doméstico recebe um salário mínimo por parcela. ' + nota;
    else if (r.piso) nota = 'O resultado da tabela ficou abaixo do salário mínimo, então vale o mínimo. ' + nota;
    else if (r.valor > r.tabela) nota = 'A lei manda arredondar os centavos para o real inteiro acima. ' + nota;
    return { linhas: l, nota };
  },
  conteudo: `<h2>Quem tem direito</h2>
<p>Tem direito quem foi dispensado sem justa causa, inclusive por rescisão indireta, está desempregado e não tem renda própria suficiente para sustentar a si e à família. Também não pode receber benefício contínuo da Previdência, com exceções como auxílio-acidente e pensão por morte. Pedido de demissão, acordo, justa causa e plano de demissão voluntária não dão direito.</p>
<p>O tempo de trabalho exigido muda conforme o número de vezes que você já pediu:</p>
<table><tr><th>Pedido</th><th>Meses com salário antes da dispensa</th></tr>
<tr><td>1ª vez</td><td>12 nos últimos 18</td></tr>
<tr><td>2ª vez</td><td>9 nos últimos 12</td></tr>
<tr><td>3ª vez ou mais</td><td>Todos os últimos 6</td></tr></table>
<p>Entre a dispensa que gerou o último seguro e a nova dispensa, é preciso passar um período de 16 meses. Antes disso, quem parou de receber porque arrumou outro emprego e foi dispensado de novo sem justa causa pode retomar as parcelas que sobraram.</p>
<h2>Quantas parcelas você recebe</h2>
<table><tr><th>Meses trabalhados nos últimos 36</th><th>1ª vez</th><th>2ª vez</th><th>3ª vez ou mais</th></tr>
<tr><td>6 a 8</td><td>Sem direito</td><td>Sem direito</td><td>3</td></tr>
<tr><td>9 a 11</td><td>Sem direito</td><td>3</td><td>3</td></tr>
<tr><td>12 a 23</td><td>4</td><td>4</td><td>4</td></tr>
<tr><td>24 ou mais</td><td>5</td><td>5</td><td>5</td></tr></table>
<p>Para contar os meses desta tabela, 15 dias ou mais de trabalho valem um mês inteiro. Empregos já usados em outro pedido não contam de novo.</p>
<h2>Tabela do valor da parcela</h2>
<p>Até 29/12/2026, o Ministério do Trabalho não havia publicado as faixas de 2027. Estas são as de 2026, em vigor desde 11/01/2026:</p>
<table><tr><th>Média dos 3 últimos salários</th><th>Valor da parcela</th></tr>
<tr><td>Até R$ 2.222,17</td><td>Média × 0,8</td></tr>
<tr><td>R$ 2.222,18 a R$ 3.703,99</td><td>R$ 1.777,74 + metade do que passar de R$ 2.222,17</td></tr>
<tr><td>Acima de R$ 3.703,99</td><td>R$ 2.518,65</td></tr></table>
<p>Se o resultado tiver centavos, a lei manda arredondar para o real inteiro acima. Por isso o teto de R$ 2.518,65 aparece na calculadora como R$ 2.519.</p>
<h2>Qual salário mínimo vale como piso</h2>
<p>Nenhuma parcela pode ser menor que o salário mínimo. Vale a data em que o dinheiro fica disponível: até o dia 10, conta o mínimo do mês anterior; depois do dia 10, o do próprio mês. Então o piso é de R$ 1.621 para parcelas pagas até 10/01/2027 e de R$ 1.743 a partir de 11/01/2027, com o <a href="salario-minimo-2027.html">salário mínimo de 2027</a>.</p>
<h2>Exemplos calculados</h2>
<p>Parcelas pagas a partir de 11/01/2027, com as faixas de 2026:</p>
<table><tr><th>Situação</th><th>Conta</th><th>Resultado</th></tr>
<tr><td>Média de R$ 1.900, 1º pedido, 14 meses de trabalho</td><td>1.900 × 0,8 = R$ 1.520, abaixo do piso</td><td>4 parcelas de R$ 1.743</td></tr>
<tr><td>Média de R$ 2.500, 1º pedido, 24 meses</td><td>1.777,74 + 277,83 × 0,5 = R$ 1.916,66</td><td>5 parcelas de R$ 1.917</td></tr>
<tr><td>Média de R$ 5.000, 2º pedido, 10 meses</td><td>Teto de R$ 2.518,65</td><td>3 parcelas de R$ 2.519</td></tr></table>
<h2>Prazo para pedir</h2>
<p>Peça do 7º ao 120º dia depois da dispensa, pelo aplicativo Carteira de Trabalho Digital ou pelo portal gov.br. A primeira parcela é liberada 30 dias depois do pedido, e as outras a cada 30 dias.</p>
<h2>Empregado doméstico</h2>
<p>A regra é outra: 15 meses de trabalho doméstico nos últimos 24, até 3 parcelas de um salário mínimo e pedido do 7º ao 90º dia. O intervalo de 16 meses também vale. O doméstico recebe o mínimo vigente na época do pagamento, então uma parcela paga de 1º a 10/01/2027 pode já vir com R$ 1.743, e não com os R$ 1.621 que a calculadora mostra.</p>
<p>O seguro é pago pelo governo e não entra na conta da empresa. Para saber o que ela deve pagar, use a <a href="rescisao.html">calculadora de rescisão</a>. Veja também a <a href="fgts.html">multa do FGTS</a> e os dias de <a href="aviso-previo.html">aviso prévio</a>.</p>
<p>Fontes: <a href="https://www.planalto.gov.br/ccivil_03/leis/l7998.htm">Lei 7.998/1990</a>, <a href="https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp150.htm">Lei Complementar 150/2015</a>, <a href="https://portalfat.trabalho.gov.br/wp-content/uploads/2026/09/Resolucao-no-957-de-21-de-setembro-de-2022-Revisao-do-SD.pdf">Resolução Codefat 957/2022</a> e <a href="https://www.gov.br/trabalho-e-emprego/pt-br/noticias-e-conteudo/2026/janeiro/mte-reajusta-valores-do-beneficio-seguro-desemprego">tabela do Ministério do Trabalho</a>.</p>`,
  faq: [
    ['Qual é o valor do seguro-desemprego em 2027?', 'O piso é de R$ 1.743 para parcelas pagas a partir de 11/01/2027. As faixas e o teto de 2027 ainda não foram publicados até 29/12/2026. Pela tabela de 2026, o teto é de R$ 2.518,65.'],
    ['Quem pede demissão ou faz acordo recebe seguro-desemprego?', 'Não. O seguro é para quem foi dispensado sem justa causa, inclusive por rescisão indireta. A lei exclui de forma expressa a demissão por acordo.'],
    ['Quem tem MEI pode receber?', 'Pode. Só ter o registro de MEI não prova renda suficiente para sustentar a família, a não ser que a declaração anual do MEI mostre essa renda.'],
    ['O que acontece se eu conseguir outro emprego?', 'O pagamento é suspenso. Se você for dispensado de novo sem justa causa dentro do mesmo período de 16 meses, pode retomar as parcelas que faltavam.'],
  ],
};
