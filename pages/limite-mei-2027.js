module.exports = {
  slug: 'limite-mei-2027', ordem: 14, curto: 'Limite do MEI 2027', grupo: 'Outras',
  titulo: 'Limite do MEI 2027: R$ 110 mil, cálculo proporcional e valor do DAS',
  descricao: 'O limite do MEI em 2027 é de R$ 110 mil, ou R$ 9.166,67 por mês para quem abre no ano. Calcule quanto falta, o que acontece se passar e o valor do DAS.',
  h1: 'Limite do MEI 2027: R$ 110 mil',
  sub: 'Veja quanto você ainda pode faturar, o que acontece se passar e o valor da guia DAS.',
  aviso: 'Não serve para o MEI caminhoneiro, que tem outro limite. Estimativa: não substitui contador nem os sistemas oficiais do MEI.',
  campos: [
    { nome: 'fat', rotulo: 'Faturamento de 2027 até agora (R$)', valor: 60000, obrigatorio: true },
    { nome: 'abertura', rotulo: 'Quando abriu o MEI', tipo: 'select', valor: '0', opcoes: [['0', 'Antes de 2027'], ...['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'].map((m, i) => [String(i + 1), m + ' de 2027'])] },
    { nome: 'atividade', rotulo: 'Atividade', tipo: 'select', valor: 'servicos', opcoes: [['comercio', 'Comércio ou indústria'], ['servicos', 'Serviços'], ['ambos', 'Comércio e serviços']] },
  ],
  calcular: function (v) {
    const r = CLT.limiteMei({ fat: v.fat, abertura: Number(v.abertura), atividade: v.atividade });
    const inicio = v.abertura === '0' ? '1º de janeiro de 2027' : 'a data de abertura';
    const texto = {
      dentro: ['Dentro do limite', 'Você continua no MEI. O limite vale para a soma de todas as vendas de 2027, sem descontar despesas. '],
      ate20: ['Passou em até 20%', 'Você sai do MEI em 1º de janeiro de 2028 e paga a diferença de imposto sobre o que passou. Comunique o excesso no Portal do Simples Nacional até o último dia útil do mês seguinte. '],
      acima20: ['Passou em mais de 20%', 'Você deixa de ser MEI desde ' + inicio + ', e os impostos são recalculados. Comunique o excesso até o último dia útil do mês seguinte e procure um contador. '],
    }[r.situacao];
    return { linhas: [
      ['Seu limite em 2027', r.limite], ['Limite com os 20% de tolerância', r.teto],
      r.excesso ? ['Passou do limite em', r.excesso, 1] : ['Falta para o limite', r.falta, 1],
      ['Situação', texto[0]], ['Guia DAS por mês em 2027', r.das]],
      nota: texto[1] + 'O valor do DAS é a soma das parcelas oficiais. Se a guia emitida pelo governo vier diferente, vale a guia.' };
  },
  oferta: `<aside class="oferta"><div class="capa" aria-hidden="true"><span>Kit MEI 2027</span><i></i><small>Planilha de vendas, limite e DAS, com guia em PDF</small></div><div><h2>Para acompanhar o limite o ano todo</h2><p>Esta calculadora é grátis. O Kit MEI 2027 serve para quem quer registrar cada venda: a planilha soma o ano, mostra quanto falta para o limite e controla a guia DAS mês a mês. O guia em PDF explica o limite, a guia e as novas regras de nota fiscal. Não emite nota nem gera a guia. Material informativo, não substitui contador.</p><p><a class="botao" href="https://pay.kiwify.com.br/eXIEOem" rel="nofollow">Ver o kit na Kiwify</a> <span class="valor">Planilha e PDF por R$ 19,90</span></p></div></aside>`,
  conteudo: `<h2>Qual é o limite do MEI em 2027</h2>
<p>O MEI pode faturar até <strong>R$ 110.000</strong> de janeiro a dezembro de 2027. Em 2026, o limite era de R$ 81.000. Para 2028, a lei prevê R$ 140.000.</p>
<p>Conta tudo o que você vendeu no ano, à vista ou a prazo, com ou sem nota. Vendas canceladas não entram, e as despesas não diminuem a conta.</p>
<h2>Abriu o MEI em 2027? O limite é proporcional</h2>
<p>São R$ 9.166,67 por mês, do mês de abertura até dezembro. O mês de abertura conta inteiro, mesmo que você abra no dia 31.</p>
<table><tr><th>Abertura</th><th>Meses</th><th>Limite em 2027</th><th>Com os 20%</th></tr>
<tr><td>Abril</td><td>9</td><td>R$ 82.500,03</td><td>R$ 99.000,04</td></tr>
<tr><td>Julho</td><td>6</td><td>R$ 55.000,02</td><td>R$ 66.000,02</td></tr>
<tr><td>Outubro</td><td>3</td><td>R$ 27.500,01</td><td>R$ 33.000,01</td></tr>
<tr><td>Dezembro</td><td>1</td><td>R$ 9.166,67</td><td>R$ 11.000,00</td></tr></table>
<p>Exemplo: quem abre em julho e fatura R$ 60.000 até dezembro passou do limite em R$ 4.999,98. Como não chegou a R$ 66.000,02, está na faixa de até 20%.</p>
<h2>O que acontece se passar do limite</h2>
<table><tr><th>Faturamento em 2027</th><th>O que muda</th></tr>
<tr><td>Até R$ 110.000</td><td>Continua no MEI</td></tr>
<tr><td>De R$ 110.000,01 a R$ 132.000 (até 20% acima)</td><td>Sai do MEI em 1º/01/2028. Paga a diferença de imposto sobre o que passou, sem acréscimos, no vencimento da guia de janeiro de 2028</td></tr>
<tr><td>Acima de R$ 132.000 (mais de 20%)</td><td>Deixa de ser MEI desde 1º/01/2027, ou desde a abertura, se abriu no ano. Os impostos são recalculados pelas regras gerais do Simples Nacional</td></tr></table>
<p>Esses valores são para quem abriu antes de 2027. Para quem abriu no ano, os 20% valem sobre o limite proporcional.</p>
<p>Nos dois casos, você precisa comunicar o excesso no Portal do Simples Nacional até o último dia útil do mês seguinte àquele em que passou. Sair do MEI não significa fechar a empresa: ela pode continuar no Simples Nacional como microempresa.</p>
<p>Vai trocar a carteira assinada pelo MEI? Veja antes, na <a href="clt-x-pj.html">calculadora CLT x PJ</a>, quanto a nota precisa valer para empatar.</p>
<p>Faz e vende doces, bolos ou artesanato? A <a href="calculadora-de-preco.html">calculadora de preço de venda</a> mostra quanto cobrar por unidade.</p>
<h2>Valor do DAS do MEI em 2027</h2>
<p>A parte do INSS é 5% do <a href="salario-minimo-2027.html">salário mínimo de 2027</a>: 5% de R$ 1.743 = R$ 87,15. As outras parcelas são fixas. A novidade é R$ 1,00 de CBS e IBS, os tributos criados pela reforma tributária.</p>
<table><tr><th>Atividade</th><th>INSS</th><th>ICMS</th><th>ISS</th><th>CBS e IBS</th><th>Total por mês</th></tr>
<tr><td>Comércio ou indústria</td><td>R$ 87,15</td><td>R$ 1,00</td><td>Não há</td><td>R$ 1,00</td><td>R$ 89,15</td></tr>
<tr><td>Serviços</td><td>R$ 87,15</td><td>Não há</td><td>R$ 5,00</td><td>R$ 1,00</td><td>R$ 93,15</td></tr>
<tr><td>Comércio e serviços</td><td>R$ 87,15</td><td>R$ 1,00</td><td>R$ 5,00</td><td>R$ 1,00</td><td>R$ 94,15</td></tr></table>
<p>Os totais são a nossa soma das parcelas previstas nas normas. Até 29/12/2026, não encontramos uma tabela pronta do governo. Se a guia oficial vier diferente, vale a guia.</p>
<p>A guia vence no dia 20 do mês seguinte. A que vence em 20/01/2027 é de dezembro e ainda tem o valor de 2026. A primeira com o valor novo é a de janeiro: vence em 22/02/2027, porque o dia 20 cai num sábado.</p>
<h2>O limite de R$ 110 mil já está garantido?</h2>
<p>Ele está na Lei Complementar 238/2026 e na regra do Comitê Gestor do Simples Nacional, com efeito a partir de 01/01/2027. Em 18/12/2026, o Comitê informou que os sistemas de opção já foram adaptados ao novo limite.</p>
<p>A lei tem uma condição: o Orçamento da União precisa considerar a perda de arrecadação. O relatório da receita do Orçamento de 2027 registra que essa perda, de R$ 1,6 bilhão, constou da proposta. O Congresso aprovou o Orçamento em 17/12/2026. Até 29/12/2026, não encontramos a sanção publicada. Se algo mudar, esta página será corrigida.</p>
<h2>MEI caminhoneiro</h2>
<p>O transportador autônomo de cargas inscrito como MEI tem outro limite: R$ 251.600 por ano, ou R$ 20.966,67 por mês para quem abre no ano. O INSS dele também é maior, de 12% do salário mínimo. Não use esta calculadora nesse caso.</p>
<h2>Fontes oficiais</h2>
<ul><li><a href="https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp238.htm">Lei Complementar 238/2026</a>, arts. 1º a 3º (limite e condição do Orçamento)</li>
<li><a href="https://normas.receita.fazenda.gov.br/sijut2consulta/link.action?idAto=154765">Resolução CGSN 198/2026</a> (limite de R$ 110 mil na regra do Simples)</li>
<li><a href="https://www8.receita.fazenda.gov.br/simplesnacional/Noticias/NoticiaCompleta.aspx?id=c89ad002-be81-401e-8b4f-9fdbd0879fd7">Aviso do Simples Nacional de 18/12/2026</a> (sistemas adaptados e quem passou em 2026)</li>
<li><a href="https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp123.htm">Lei Complementar 123/2006</a>, arts. 3º, 18-A e 18-F (receita bruta, 20% e caminhoneiro)</li>
<li><a href="https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm">Lei Complementar 214/2025</a>, Anexo XXIII (ICMS, ISS, CBS e IBS da guia)</li>
<li>Resoluções CGSN <a href="https://normas.receita.fazenda.gov.br/sijut2consulta/link.action?idAto=92278">140/2018</a>, arts. 40, 101 e 115, e <a href="https://normas.receita.fazenda.gov.br/sijut2consulta/link.action?idAto=152832">190/2026</a> (guia, vencimento e saída do MEI)</li>
<li><a href="https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/D13219.htm">Decreto 13.219/2026</a> (salário mínimo)</li>
<li><a href="https://legis.senado.gov.br/sdleg-getter/documento/download/bc6a303c-4ea9-46de-8644-21acb8475846">Relatório da receita do Orçamento de 2027</a> e <a href="https://www12.senado.leg.br/noticias/materias/2026/12/17/congresso-nacional-aprova-orcamento-2027">aprovação no Congresso</a></li></ul>`,
  faq: [
    ['Passei de R$ 81 mil em 2026. Continuo no MEI?', 'Para quem abriu antes de 2026: até R$ 97.200, continua automaticamente em 2027. De R$ 97.200,01 a R$ 110 mil, precisa pedir de novo a opção pelo Simei, de 4 a 29 de janeiro de 2027, no Portal do Simples Nacional. Acima de R$ 110 mil, não pode optar em janeiro de 2027.'],
    ['O limite é por mês ou por ano?', 'Por ano. Você pode vender mais de R$ 9.166,67 em um mês, desde que a soma do ano não passe do limite.'],
    ['O limite é sobre o lucro ou sobre as vendas?', 'Sobre as vendas, que a lei chama de receita bruta. Material, aluguel e outras despesas não são descontados.'],
    ['Pago o DAS mesmo sem vender nada no mês?', 'Sim. O valor é fixo e não depende do faturamento do mês.'],
    ['O DAS sobe porque o limite aumentou?', 'Não. Ele sobe porque o INSS acompanha o salário mínimo e porque entrou R$ 1,00 de CBS e IBS.'],
  ],
};
