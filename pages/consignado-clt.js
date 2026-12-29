const C = require('../assets/calc.js');
const brl = (n) => 'R$ ' + n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

module.exports = {
  slug: 'consignado-clt', ordem: 17, curto: 'Consignado CLT', grupo: 'Todo mês',
  titulo: 'Calculadora do Consignado CLT 2027: margem de 35% e desconto na rescisão',
  descricao: 'Calcule a margem do consignado CLT (Crédito do Trabalhador): até 35% do salário depois de INSS e IR. Veja também quanto pode sair da sua rescisão.',
  h1: 'Consignado CLT: margem e desconto na rescisão',
  sub: 'Veja o máximo que as parcelas podem tirar do seu salário por mês e quanto a empresa pode descontar se você sair.',
  aviso: 'INSS e Imposto de Renda pelas tabelas de 2026, até saírem as de 2027. Estimativa: não substitui o cálculo do RH nem os dados do seu contrato.',
  campos: [
    { nome: 'sal', rotulo: 'Salário bruto do mês, com extras e adicionais (R$)', valor: 3000, obrigatorio: true },
    { nome: 'faltas', rotulo: 'Desconto de faltas e atrasos (R$)', valor: 0 },
    { nome: 'pensao', rotulo: 'Pensão alimentícia descontada na folha (R$)', valor: 0 },
    { nome: 'outros', rotulo: 'Outros descontos obrigatórios, como ordem judicial ou Fies (R$)', valor: 0 },
    { nome: 'deps', rotulo: 'Dependentes no IR', valor: 0, passo: '1' },
    { nome: 'base', rotulo: 'Se for sair da empresa: total líquido da rescisão, sem a multa do FGTS (R$, opcional)', valor: '' },
    { nome: 'pct', rotulo: 'Percentual da rescisão dado em garantia no contrato (%)', valor: '' },
    { nome: 'saldo', rotulo: 'Saldo devedor do empréstimo (R$)', valor: '' },
  ],
  calcular: function (v) {
    const m = CLT.margemConsignado(v);
    const mes = [['Desconto de INSS no mês', m.inss], ['Desconto de Imposto de Renda no mês', m.irrf], ['Remuneração disponível no mês', m.disponivel]];
    const margem = ['Margem: máximo de parcelas por mês', m.margem, 1];
    const teto = 'A margem é o limite para a soma de todas as parcelas de consignado deste emprego, não uma sugestão de quanto pegar.';
    if (!(v.base > 0)) return { linhas: [margem, ...mes], nota: teto + (v.pct > 0 || v.saldo > 0 ? ' Para ver o desconto na rescisão, informe também o total líquido da rescisão.' : '') };
    const r = CLT.consignadoRescisao(v);
    let nota = teto;
    if (!(v.pct > 0)) nota += ' Rescisão: a conta usou 0% em garantia. Confira o percentual no contrato: se houver garantia, haverá desconto.';
    else if (!(v.saldo > 0)) return { linhas: [margem, ['Limite do desconto na rescisão', r.limite, 1], ...mes], nota: nota + ' Rescisão: falta o saldo devedor. Se a dívida for menor que esse limite, o desconto também será. Peça o valor atualizado ao banco.' };
    else if (r.divida > 0) nota += ' A dívida que sobra não acaba com a demissão.';
    return { linhas: [margem, ['Desconto do consignado na rescisão', r.desconto, 1],
      ['Limite pelo percentual em garantia', r.limite], ['Rescisão depois do desconto', r.recebe], ['Dívida que sobra', r.divida], ...mes], nota };
  },
  conteudo: `<h2>Como a margem de 35% é calculada</h2>
<p>No consignado CLT, chamado de Crédito do Trabalhador, a parcela sai direto do salário. A soma das parcelas não pode passar de <strong>35% da remuneração disponível</strong>, um valor menor que o salário bruto. A conta é assim:</p>
<ol><li>Some as verbas que têm desconto de INSS: salário, horas extras, adicionais e comissões.</li>
<li>Tire faltas e atrasos, INSS, Imposto de Renda, pensão alimentícia e outros descontos obrigatórios.</li>
<li>Calcule 35% do que sobrou.</li></ol>
<p>Descontos que você autorizou, como convênio e plano de saúde, não diminuem essa base. Vale-transporte, prêmios e participação nos lucros também ficam fora da conta.</p>
<p>Exemplo do manual do Ministério do Trabalho e Emprego: salário de R$ 4.000, menos R$ 350 de INSS, R$ 150 de Imposto de Renda e R$ 100 de faltas, deixa R$ 3.400. A margem é 35% disso: <strong>R$ 1.190</strong>.</p>
<h2>Margem por salário</h2>
<p>Sem faltas, pensão ou dependentes, com as tabelas de 2026:</p>
<table><tr><th>Salário bruto</th><th>Remuneração disponível</th><th>Margem de 35%</th></tr>
${[2000, 3000, 4000, 5000, 8000].map((sal) => { const m = C.margemConsignado({ sal }); return `<tr><td>${brl(sal)}</td><td>${brl(m.disponivel)}</td><td>${brl(m.margem)}</td></tr>`; }).join('\n')}</table>
<p>Para ver todos os descontos do mês, use a <a href="salario-liquido.html">calculadora de salário líquido</a>.</p>
<h2>Por que a margem muda</h2>
<ul><li><strong>Na contratação,</strong> só contam as verbas habituais. Hora extra de um mês só não aumenta a margem. Para simular essa situação, informe apenas o que você recebe sempre.</li>
<li><strong>No desconto,</strong> a empresa refaz a conta todo mês. Se o salário cair e a parcela passar dos 35%, o desconto pode ser parcial, e a empresa precisa avisar você. A diferença deve ser paga direto ao banco.</li>
<li><strong>No 13º,</strong> não há desconto de parcela na folha anual.</li></ul>
<h2>É 35% ou 40%?</h2>
<p>A lei fala em 40% no total, mas separa: 35% para empréstimos, financiamentos e arrendamentos, e 5% só para cartão de crédito consignado. Como esta página trata de empréstimo, ela usa 35%.</p>
<h2>Quanto a empresa pode descontar na rescisão</h2>
<p>Depende do que você deu em garantia no contrato. O desconto é o <strong>menor</strong> destes dois valores:</p>
<ul><li>o percentual em garantia, de até 35%, aplicado sobre a rescisão já sem os descontos obrigatórios;</li>
<li>o saldo devedor do empréstimo.</li></ul>
<table><tr><th>Exemplos do manual</th><th>Caso 1</th><th>Caso 2</th></tr>
<tr><td>Rescisão sem os descontos obrigatórios</td><td>R$ 17.245,00</td><td>R$ 5.663,33</td></tr>
<tr><td>Percentual em garantia</td><td>25%</td><td>15%</td></tr>
<tr><td>Limite pelo percentual</td><td>R$ 4.311,25</td><td>R$ 849,49</td></tr>
<tr><td>Saldo devedor</td><td>R$ 15.600,00</td><td>R$ 700,00</td></tr>
<tr><td>Desconto</td><td>R$ 4.311,25</td><td>R$ 700,00</td></tr></table>
<p><strong>Sem percentual em garantia, a empresa não pode descontar nada desse contrato na rescisão,</strong> nem a parcela do mês. O desconto também não deve ser feito se o banco não tiver informado o percentual ou o saldo devedor até a data da saída.</p>
<h2>O que preencher na parte da rescisão</h2>
<ul><li><strong>Total líquido da rescisão:</strong> use o resultado da <a href="rescisao.html">calculadora de rescisão</a>. Ele já vem sem INSS e Imposto de Renda. Tire também a pensão alimentícia, se houver. Entram saldo de salário, aviso prévio, férias com 1/3 e 13º proporcional. A multa do FGTS fica fora.</li>
<li><strong>Percentual em garantia:</strong> está no contrato. O banco deve informar esse número antes da contratação. Não presuma 35%.</li>
<li><strong>Saldo devedor:</strong> peça ao banco o valor atualizado. Não some as parcelas que faltam, porque elas incluem juros futuros.</li></ul>
<p>Contrato feito antes das regras de garantia, publicadas em 26/06/2026? Nele, a parcela é convertida em um percentual, de até 35%, pela comparação com a sua margem média de até 12 meses. Peça esse percentual ao banco ou ao RH.</p>
<h2>O FGTS também pode entrar</h2>
<p>Além da rescisão, o trabalhador pode ter dado em garantia até 10% do saldo do FGTS, só para quem está no saque-rescisão, e até 100% da multa paga pela empresa. Essas garantias valem na demissão sem justa causa, na rescisão indireta, na culpa recíproca e na força maior, e só são usadas se ainda sobrar dívida depois do desconto na rescisão. A calculadora não inclui essa parte. Para estimar o saldo e a multa, use a <a href="fgts.html">calculadora de FGTS</a>.</p>
<h2>E a dívida que sobra?</h2>
<p>Ela continua existindo. O desconto pode passar para outro emprego que você já tenha ou venha a ter, ou a dívida pode ser renegociada com o banco. Contratos anteriores à Medida Provisória 1.292/2025 não passam sozinhos para outro emprego. Os feitos enquanto ela valia só passam se o contrato disser isso com clareza.</p>
<h2>Fontes oficiais</h2>
<p>Conferidas em 29/12/2026.</p>
<ul><li><a href="https://www.planalto.gov.br/ccivil_03/leis/2003/l10.820.htm">Lei 10.820/2003</a>, arts. 1º e 2º</li>
<li><a href="https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/legislacao/portarias-1/portarias-vigentes-3/word-portaria-mte-no-435-de-20-de-marco-de-2025-compilada-em-26-06-2026.pdf">Portaria MTE 435/2025, compilada em 26/06/2026</a>, arts. 7º, 9º, 14, 25-A, 28 e 30</li>
<li><a href="https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/credito-do-trabalhador/empregador/manual-operacional-do-empregador">Manual do Empregador do Crédito do Trabalhador, versão 2.1</a>, itens 5.1, 5.2, 5.5 e 5.7</li>
<li><a href="https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/cgconsig-comite-gestor-das-operacoes-de-credito-consignado/resolucoes/resolucao-no-3-de-25-06-2026.pdf">Resolução CGCONSIG/MTE 3/2026</a>, arts. 1º a 3º</li>
<li><a href="https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/credito-do-trabalhador/empregador/comunicado-aos-empregadores/orientacoes-adicionais-sobre-a-funcionalidade-de-garantias-no-credito-do-trabalhador.pdf">Comunicado do MTE de 21/07/2026</a>, sobre o desconto na rescisão</li></ul>`,
  faq: [
    ['Qual é a margem do consignado CLT?', 'Até 35% da remuneração disponível, que é a soma das verbas com INSS menos faltas, INSS, Imposto de Renda, pensão e outros descontos obrigatórios. O limite vale para a soma das parcelas de consignado do emprego.'],
    ['Quem é demitido perde 35% da rescisão?', 'Não necessariamente. O desconto segue o percentual que o trabalhador deu em garantia no contrato e nunca passa do saldo devedor. Sem percentual em garantia, a empresa não desconta nada desse contrato na rescisão.'],
    ['Quem pede demissão também tem o desconto?', 'Sim, se deu a rescisão em garantia. Essa garantia vale em qualquer tipo de saída. Já as garantias do FGTS não podem ser usadas no pedido de demissão.'],
    ['O consignado é descontado do 13º?', 'Não na folha anual do 13º salário. Na rescisão é diferente: o manual do Ministério do Trabalho e Emprego inclui o 13º proporcional na base do desconto.'],
  ],
};
