module.exports = {
  slug: 'calculadora-de-preco', ordem: 18, curto: 'Preço de venda', grupo: 'Outras',
  titulo: 'Calculadora de preço de venda: bolo, doce e artesanato',
  descricao: 'Calcule quanto cobrar pelo que você faz: materiais, seu tempo, contas do mês, taxa de venda e margem de lucro. Grátis, com exemplo resolvido.',
  h1: 'Quanto cobrar pelo que você faz?',
  sub: 'Para quem faz e vende bolo, doce ou artesanato. A conta inclui os materiais, o seu tempo, as contas do mês e a taxa de venda.',
  aviso: 'Os números preenchidos são um exemplo inventado: troque pelos seus. O resultado é uma conta de custo. Não garante venda nem lucro e não substitui contador.',
  oferta: ' ', // a oferta padrão é sobre holerite e não serve para esta página
  campos: [
    { nome: 'materiais', rotulo: 'Materiais da receita ou do lote inteiro, com embalagem (R$)', valor: 51.49, obrigatorio: true },
    { nome: 'rende', rotulo: 'Quantas unidades rende para vender', valor: 10, obrigatorio: true },
    { nome: 'minutos', rotulo: 'Minutos de trabalho na receita ou no lote', valor: 90, obrigatorio: true },
    { nome: 'ganho', rotulo: 'Quanto quer receber por mês pelo seu trabalho (R$)', valor: 2000 },
    { nome: 'fixos', rotulo: 'Contas fixas do negócio por mês (R$)', valor: 400 },
    { nome: 'horas', rotulo: 'Horas de produção por mês', valor: 100, obrigatorio: true },
    { nome: 'taxa', rotulo: 'Taxa de venda, como cartão ou aplicativo (%)', valor: 5 },
    { nome: 'taxaFixa', rotulo: 'Taxa fixa por unidade vendida (R$)', valor: 0 },
    { nome: 'margem', rotulo: 'Margem de lucro que você quer (% do preço)', valor: 25 },
  ],
  calcular: function (v) {
    const r = CLT.precoVenda(v), brl = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }), pct = (n) => n.toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + '%';
    let nota = v.margem > 0 && r.somado > 0 ? 'Erro comum: somar ' + pct(v.margem) + ' ao custo. O preço seria ' + brl(r.somado) + (r.lucroSomado > 0 ? ' e o lucro, só ' + pct(r.lucroSomado / r.somado * 100) + ' do preço.' : ', sem nenhum lucro depois das taxas.') : '';
    if (!(v.ganho > 0)) nota += ' Você não informou quanto quer receber: este preço não paga o seu tempo.';
    return { linhas: [
      ['Preço por unidade', r.preco, 1],
      ['Para onde vai o preço'], ['Materiais', r.materiais], ['Seu trabalho', r.trabalho], ['Contas fixas', r.fixo], ['Taxas de venda', r.taxas], ['Lucro por unidade', r.lucro],
      ['Antes da taxa e do lucro'], ['Custo total por unidade', r.custo]], nota };
  },
  conteudo: `<h2>Como calcular o preço de venda</h2>
<p>O preço precisa pagar quatro coisas e ainda deixar o lucro: os materiais, o seu tempo, as contas do mês e a taxa de quem vende para você. A conta é esta:</p>
<p><strong>Preço = (custo total + taxa fixa) ÷ (100% − taxa de venda − margem)</strong></p>
<p>O resultado sobe para o centavo de cima. O lucro que aparece já vem depois de pagar as suas horas.</p>
<h2>Exemplo resolvido: bolo de pote</h2>
<p>Os números são inventados, só para mostrar a conta. Uma receita rende 10 potes, gasta R$ 51,49 em materiais e leva 90 minutos. A pessoa quer receber R$ 2.000 por mês, tem R$ 400 de contas fixas e produz 100 horas por mês.</p>
<ol><li><strong>Materiais:</strong> 51,49 ÷ 10 = R$ 5,149 por pote.</li>
<li><strong>Seu trabalho:</strong> 2.000 ÷ 100 = R$ 20 por hora. Como 90 minutos são 1,5 hora, são R$ 30 na receita e R$ 3,00 por pote.</li>
<li><strong>Contas fixas:</strong> 400 ÷ 100 = R$ 4 por hora. São R$ 6 na receita e R$ 0,60 por pote.</li>
<li><strong>Custo total:</strong> 5,149 + 3,00 + 0,60 = R$ 8,749.</li>
<li><strong>Preço,</strong> com taxa de venda de 5% e margem de 25%: 8,749 ÷ 0,70 = 12,498…, que sobe para <strong>R$ 12,50</strong>.</li></ol>
<p>Conferindo: de R$ 12,50 saem R$ 0,63 de taxa e R$ 8,75 de custo. Sobram R$ 3,12 de lucro, cerca de 25% do preço.</p>
<h2>O erro comum: somar a margem ao custo</h2>
<p>Margem é a parte do <strong>preço</strong> que sobra como lucro. Somar a mesma porcentagem ao custo dá um preço menor. Veja com custo de R$ 10 e 30%, sem taxa de venda:</p>
<table><tr><th>Conta</th><th>Preço</th><th>Lucro</th><th>Parte do preço que é lucro</th></tr>
<tr><td>Dividir: 10 ÷ 0,70</td><td>R$ 14,29</td><td>R$ 4,29</td><td>30%</td></tr>
<tr><td>Somar: 10 × 1,30</td><td>R$ 13,00</td><td>R$ 3,00</td><td>23,1%</td></tr></table>
<p>Com taxa de venda, a diferença aumenta, porque a taxa é cobrada sobre o preço inteiro, e não sobre o custo.</p>
<h2>O que colocar em cada campo</h2>
<ul><li><strong>Materiais:</strong> só o que foi usado, e não o pacote inteiro. Se o pacote de 1.000 g custa R$ 5,50 e a receita leva 240 g, o custo é 5,50 ÷ 1.000 × 240 = R$ 1,32. Some embalagem e etiqueta.</li>
<li><strong>Unidades:</strong> conte só as que dá para vender. As que quebram, queimam ou viram amostra ficam fora.</li>
<li><strong>Minutos de trabalho:</strong> preparo, montagem e embalagem. Tempo de forno ou de secagem, em que você faz outra coisa, não entra.</li>
<li><strong>Contas fixas:</strong> o que você paga todo mês para produzir, vendendo ou não, como energia, gás, internet e guia do MEI. Se a conta é da casa, use só a parte do negócio. Não inclua aqui materiais nem o seu pagamento.</li>
<li><strong>Horas de produção:</strong> os dias em que você produz vezes as horas de cada dia, sem contar entrega, compras e atendimento.</li>
<li><strong>Taxa de venda:</strong> confira a taxa atual no contrato ou no site de quem cobra. Vende direto, sem taxa? Deixe 0. Se o seu imposto é uma porcentagem da venda, some aqui.</li>
<li><strong>Taxa fixa:</strong> se ela é cobrada por pedido, divida pelo número de unidades que costumam ir no pedido.</li></ul>
<h2>E se o preço ficar alto demais?</h2>
<p>Mude um número por vez e veja o que pesa mais. Fazer lotes maiores no mesmo tempo, gastar menos material ou vender por um canal com taxa menor reduz o preço sem cortar o que você recebe. Se baixar a margem, confira se o lucro ainda compensa.</p>
<p>Vende como MEI? Acompanhe também o <a href="limite-mei-2027.html">limite de faturamento de 2027</a>: ele conta o total das vendas, sem descontar os custos.</p>`,
  faq: [
    ['Como calcular o preço de um bolo de pote?', 'Some os materiais usados, o valor do seu tempo e a parte das contas do mês, e divida pelo número de potes. Depois, divida esse custo por 100% menos a taxa de venda e a margem. Com custo de R$ 8,749, taxa de 5% e margem de 25%, o preço é R$ 12,50.'],
    ['Posso só multiplicar o custo dos ingredientes por 2 ou por 3?', 'É rápido, mas essa conta não mostra se o preço paga o seu tempo, as contas do mês e a taxa de venda. Um produto que gasta pouco ingrediente e muito tempo pode dar prejuízo.'],
    ['Qual é a diferença entre margem e acréscimo?', 'A margem é uma parte do preço. O acréscimo é uma porcentagem somada ao custo. Com custo de R$ 10, margem de 30% dá R$ 14,29, e acréscimo de 30% dá R$ 13,00.'],
    ['Qual margem de lucro devo usar?', 'Não existe um número certo para todos. Teste valores diferentes e compare com o que os clientes pagam por produtos parecidos na sua região.'],
  ],
};
