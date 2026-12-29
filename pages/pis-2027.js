const MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];

module.exports = {
  slug: 'pis-2027', ordem: 15, curto: 'Abono do PIS 2027', grupo: 'Uma vez por ano',
  titulo: 'PIS 2027: calcule o valor do abono e veja a data de pagamento',
  descricao: 'Calcule o abono do PIS 2027 (ano-base 2025): valor por meses trabalhados, de R$ 146 a R$ 1.743, quem tem direito e a data pelo mês de nascimento.',
  h1: 'Abono do PIS 2027: valor e data',
  sub: 'Para quem trabalhou com carteira em 2025. Veja se você cumpre as condições, quanto pode receber e quando.',
  aviso: 'Estimativa com o salário mínimo de R$ 1.743. Quem confirma o direito, o valor e a data é o Ministério do Trabalho, no aplicativo Carteira de Trabalho Digital, a partir de 05/02/2027.',
  campos: [
    { nome: 'meses', rotulo: 'Meses trabalhados em 2025 (15 dias ou mais contam como um mês)', tipo: 'select', valor: '12', opcoes: [['0', 'Menos de 30 dias no ano todo'], ...MESES.map((_, i) => [String(i + 1), i ? i + 1 + ' meses' : '1 mês'])] },
    { nome: 'media', rotulo: 'Média do salário bruto nos meses trabalhados em 2025 (R$)', valor: 2000, obrigatorio: true },
    { nome: 'nascimento', rotulo: 'Mês de nascimento', tipo: 'select', valor: '1', opcoes: MESES.map((m, i) => [String(i + 1), m]) },
    { nome: 'cadastro', rotulo: 'Primeiro emprego com carteira em empresa há 5 anos ou mais', tipo: 'select', valor: 'sim', opcoes: [['sim', 'Sim'], ['nao', 'Não']] },
  ],
  calcular: function (v) {
    const r = CLT.abonoPis({ meses: Number(v.meses), media: v.media, nascimento: Number(v.nascimento), cadastro5: v.cadastro === 'sim' });
    if (!r.direito) return { linhas: [['Condições informadas', 'Não cumpridas']], nota: 'Pelos dados informados, ' + r.faltas.join('; ') + '. Se tiver dúvida, consulte o aplicativo Carteira de Trabalho Digital a partir de 05/02/2027.' };
    let nota = 'Vale para quem trabalhou em empresa ou órgão público e teve os dados enviados corretamente ao eSocial. Confirme no aplicativo Carteira de Trabalho Digital a partir de 05/02/2027.';
    if (v.meses === '1') nota = 'Com 1 mês, confira se você somou pelo menos 30 dias de trabalho em 2025: sem isso, não há direito. ' + nota;
    return { linhas: [['Condições informadas', 'Cumpridas'], ['Valor estimado', r.valor, 1], ['Pagamento a partir de', r.data], ['Último dia para sacar', '30/12/2027']], nota };
  },
  conteudo: `<h2>Quem tem direito ao PIS em 2027</h2>
<p>O abono de 2027 se refere ao trabalho em 2025, o ano-base. É preciso cumprir todas estas condições:</p>
<ul><li>Ter trabalhado pelo menos 30 dias em 2025, seguidos ou não, para empresa ou órgão que contribui para o PIS ou o Pasep.</li>
<li>Ter recebido, em média, até <strong>R$ 2.874,00</strong> por mês em 2025.</li>
<li>Ter cadastro no PIS/Pasep há pelo menos cinco anos, contados da primeira admissão em um empregador que contribui.</li>
<li>Ter os dados informados corretamente pela empresa no eSocial.</li></ul>
<p>Empregador doméstico e empregador pessoa física, urbano ou rural, não contribuem para o PIS. O trabalho para eles não dá direito ao abono nem conta para os cinco anos. Se você completa os cinco anos depois de 2025, espere a consulta oficial para ter certeza.</p>
<h2>Calendário do PIS 2027</h2>
<table><tr><th>Mês de nascimento</th><th>Recebe a partir de</th></tr>
<tr><td>Janeiro</td><td>15/02/2027</td></tr>
<tr><td>Fevereiro</td><td>15/03/2027</td></tr>
<tr><td>Março e abril</td><td>15/04/2027</td></tr>
<tr><td>Maio e junho</td><td>17/05/2027</td></tr>
<tr><td>Julho e agosto</td><td>15/06/2027</td></tr>
<tr><td>Setembro e outubro</td><td>15/07/2027</td></tr>
<tr><td>Novembro e dezembro</td><td>16/08/2027</td></tr></table>
<p>O dinheiro fica disponível até 30/12/2027. A Caixa paga quem é do PIS (empresas privadas) e o Banco do Brasil paga quem é do Pasep (setor público).</p>
<h2>Valor do abono por meses trabalhados</h2>
<p>Cada mês trabalhado em 2025 vale 1/12 do salário mínimo em vigor no dia do pagamento. Com o <a href="salario-minimo-2027.html">mínimo de R$ 1.743 em 2027</a>, são R$ 145,25 por mês. No total, os centavos sobem para o real inteiro seguinte:</p>
<table><tr><th>Meses em 2025</th><th>Valor</th></tr>
${MESES.map((_, i) => `<tr><td>${i + 1}</td><td>R$ ${Math.ceil(1743 * (i + 1) / 12).toLocaleString('pt-BR')}</td></tr>`).join('\n')}</table>
<h2>Como contar os meses: a regra dos 15 dias</h2>
<p>Uma fração de 15 dias ou mais de trabalho conta como mês inteiro. Com menos de 15 dias, ela não entra na conta. Dois exemplos de quem ficou na empresa até o fim de 2025:</p>
<ul><li>Entrou em 10 de junho: são 21 dias em junho, que contam. Total de 7 meses e abono de R$ 1.017.</li>
<li>Entrou em 20 de junho: são 11 dias em junho, que não contam. Total de 6 meses e abono de R$ 872.</li></ul>
<p>Essa regra serve para o valor. Para ter direito, a soma do ano precisa chegar a 30 dias.</p>
<h2>Como calcular a sua média de 2025</h2>
<p>Some a remuneração bruta dos meses trabalhados e divida pelo número desses meses, não por 12. Horas extras, adicionais, comissões e gorjetas entram. O 13º e o terço de férias ficam de fora.</p>
<p>Exemplo: quem trabalhou 4 meses e recebeu R$ 10.000 no total tem média de R$ 2.500, dentro do limite. Com média de exatamente R$ 2.874,00 ainda há direito. Com R$ 2.874,01, não.</p>
<h2>Se o seu nome não aparecer na consulta</h2>
<p>A consulta abre em 05/02/2027, no aplicativo Carteira de Trabalho Digital e no portal gov.br. Se o abono não aparecer ou vier menor, peça à empresa que confira o que enviou ao eSocial. Se a correção chegar até 20/06/2027, o pagamento está previsto para 15/10/2027. Você também pode apresentar recurso pelo aplicativo ou em uma unidade do Ministério do Trabalho. O telefone 158 tira dúvidas.</p>
<h2>Ainda não sacou o PIS de 2026?</h2>
<p>O abono de 2026, de quem trabalhou em 2024, só pode ser sacado até <strong>30/12/2026</strong>. Depois dessa data, o valor volta para o governo, mas o direito não acaba na hora: você pode pedir a regularização em até cinco anos, contados do dia em que o dinheiro foi liberado.</p>
<p>Fontes: <a href="https://www.gov.br/trabalho-e-emprego/pt-br/noticias-e-conteudo/2026/dezembro/abono-salarial-2027-comeca-a-ser-pago-em-15-de-fevereiro-a-25-4-milhoes-de-trabalhadores">Ministério do Trabalho: calendário e limite de 2027</a>, <a href="https://www.gov.br/trabalho-e-emprego/pt-br/noticias-e-conteudo/2026/dezembro/mais-de-r-263-milhoes-do-abono-salarial-2026-ainda-estao-disponiveis-para-saque">Ministério do Trabalho: saque do abono de 2026</a>, <a href="https://www.planalto.gov.br/ccivil_03/leis/l7998.htm">Lei 7.998/1990, arts. 9º e 9º-A</a>, <a href="https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc135.htm">Emenda Constitucional 135/2024</a>, <a href="https://www.in.gov.br/en/web/dou/-/resolucao-codefat/mte-n-1.032-de-16-de-dezembro-de-2025-678999385">Resolução Codefat/MTE 1.032/2025</a>, <a href="https://www.gov.br/trabalho-e-emprego/pt-br/servicos/trabalhador/abono-salarial/manual-de-orientacao-para-o-empregador-atualizado-22-05.pdf">manual do abono salarial</a> e <a href="https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/D13219.htm">Decreto 13.219/2026</a> (salário mínimo).</p>`,
  faq: [
    ['O PIS 2027 é referente a qual ano?', 'Ao trabalho em 2025. Quem trabalhou só em 2026 não entra neste calendário.'],
    ['Qual é o valor do PIS em 2027?', 'De R$ 146, para 1 mês trabalhado em 2025, a R$ 1.743, para 12 meses. O valor não depende do seu salário, só do número de meses.'],
    ['Quando posso consultar o PIS 2027?', 'A partir de 05/02/2027, no aplicativo Carteira de Trabalho Digital ou no portal gov.br. O pagamento começa em 15/02/2027.'],
    ['Empregada doméstica recebe o abono do PIS?', 'Pelo trabalho doméstico, não. O empregador doméstico não contribui para o PIS. Quem também trabalhou em empresa em 2025 pode ter direito por esse outro emprego.'],
  ],
};
