module.exports = {
  slug: 'feriado-trabalhado', ordem: 19, curto: 'Feriado trabalhado', grupo: 'Horas e jornada',
  titulo: 'Feriado trabalhado 2027: calcule o pagamento em dobro ou a folga',
  descricao: 'Trabalhou no feriado? Calcule quanto entra além do salário, veja quando a folga substitui o pagamento em dobro e o que muda na escala 12x36.',
  h1: 'Feriado trabalhado: quanto você recebe a mais',
  sub: 'Veja quanto entra além do salário do mês, o que muda se a empresa der folga e como fica a escala 12x36.',
  aviso: 'Valores brutos, para quem recebe por mês. Estimativa: não substitui o cálculo do RH nem a convenção coletiva da sua categoria.',
  campos: [
    { nome: 'sal', rotulo: 'Salário bruto do mês (R$)', valor: 2100, obrigatorio: true },
    { nome: 'feriados', rotulo: 'Feriados trabalhados no mês', valor: 1, passo: '1', obrigatorio: true },
    { nome: 'folgas', rotulo: 'Desses, quantos a empresa compensou com outra folga', valor: 0, passo: '1' },
    { nome: 'escala', rotulo: 'Sua escala', tipo: 'select', valor: 'comum', opcoes: [['comum', '5x2 ou outra escala comum'], ['12x36', '12x36, com acordo escrito ou convenção']] },
  ],
  calcular: function (v) {
    const doze = v.escala === '12x36', r = CLT.feriadoTrabalhado({ ...v, doze });
    const nota = doze ? 'Na escala 12x36, a CLT considera o feriado já pago no salário do mês e compensado pelas folgas da escala. Confira se a sua convenção coletiva ou o seu contrato garante um pagamento a mais.'
      : r.emDobro ? 'O extra são dois dias de salário por feriado sem folga, porque o salário do mês já paga o descanso, não o trabalho. Se o holerite trouxer só um dia a mais, pergunte ao RH como a conta foi feita.'
        : 'Com outra folga no lugar do feriado, não há pagamento em dobro. Confira se a folga foi mesmo a mais, sem trocar o nome de uma folga que você já teria.';
    return { linhas: [['Extra pelo feriado, além do salário', r.extra, 1], ['Valor de um dia (salário ÷ 30)', r.dia], ['Feriados pagos em dobro', String(r.emDobro)], ['Salário bruto do mês', v.sal], ['Total bruto do mês', r.total]], nota };
  },
  conteudo: `<h2>Feriado trabalhado é pago em dobro?</h2>
<p>Sim, se a empresa não der outro dia de folga. É o que diz a Lei 605/1949, no art. 9º. A jornada de 42 horas e a segunda folga semanal, que valem desde 16/12/2026, não mudaram essa regra.</p>
<h2>Quanto entra além do salário</h2>
<p>Quem recebe por mês ganha o mesmo salário com ou sem feriado, porque o descanso daquele dia já está pago. Se você trabalha no feriado e não folga em outro dia, o <strong>trabalho</strong> é pago em dobro, fora o salário:</p>
<ol><li>Divida o salário por 30 para achar o valor de um dia.</li>
<li>Multiplique por 2.</li>
<li>Multiplique pelo número de feriados trabalhados sem folga.</li></ol>
<p>Exemplo: salário de R$ 2.100. Um dia vale R$ 70. O feriado trabalhado rende R$ 140 a mais, e o mês fecha em R$ 2.240, antes dos descontos.</p>
<table><tr><th>Salário de R$ 2.100</th><th>Extra</th><th>Total bruto</th></tr>
<tr><td>Descansou no feriado</td><td>R$ 0</td><td>R$ 2.100</td></tr>
<tr><td>Trabalhou e teve outra folga</td><td>R$ 0</td><td>R$ 2.100</td></tr>
<tr><td>Trabalhou sem outra folga</td><td>R$ 140</td><td>R$ 2.240</td></tr>
<tr><td>Trabalhou na escala 12x36</td><td>R$ 0</td><td>R$ 2.100</td></tr></table>
<h2>Meu holerite trouxe só um dia a mais. Está certo?</h2>
<p>Essa é a dúvida mais comum. Algumas empresas dizem que um dia já está no salário e pagam só mais um. Em 2026, a 1ª Turma do TST rejeitou esse argumento: o salário do mês paga o descanso, e o trabalho no feriado é pago em dobro além dele. A base é a Súmula 146, que continua valendo. Como cada processo tem seus detalhes, e uma decisão de 2023 calculou só um dia quando as horas já tinham sido pagas como extras, veja o que o holerite já inclui antes de cobrar a diferença.</p>
<h2>E se a empresa paga por hora trabalhada?</h2>
<p>A portaria do Ministério do Trabalho manda usar o valor do dia normal de trabalho. Aqui, o dia é o salário dividido por 30, conta que o TST já usou e que a lei do trabalho doméstico traz por escrito. Outra forma comum é pagar as horas feitas no feriado com 100% a mais. Com salário de R$ 2.100 e 8h24 de trabalho, seriam R$ 168. Para fazer essa conta, use o campo de 100% da <a href="hora-extra.html">calculadora de hora extra</a>, com 8,4 horas. A convenção coletiva pode definir a forma ou um valor maior.</p>
<p>Se o seu salário é por hora, esta calculadora não serve: o descanso no feriado é calculado pela sua jornada, não por 30 avos.</p>
<h2>Feriado pode ser pago com folga?</h2>
<p>Pode. Com outro dia de folga, a empresa não deve o pagamento em dobro. Sobre o prazo:</p>
<ul><li>A Lei 605 não fixa uma data para a folga.</li>
<li>A Portaria 2.041/2026 pede a folga <strong>na mesma semana</strong> quando há trabalho em dia de repouso. O texto não separa com clareza o feriado da folga semanal. Por isso, a mesma semana é o prazo mais seguro.</li>
<li>Convenção ou acordo coletivo pode trocar o dia do feriado.</li></ul>
<p>A folga do feriado é uma folga a mais. Ela não substitui as <a href="jornada-42-horas.html">duas folgas da semana</a>.</p>
<h2>Feriado na escala 12x36</h2>
<p>Na 12x36 é diferente. O art. 59-A da CLT diz que o salário do mês já inclui o descanso em feriados e que os feriados trabalhados estão compensados. Por isso, em regra, não há pagamento em dobro nem folga extra. A escala precisa estar em acordo individual escrito, convenção ou acordo coletivo.</p>
<p>Muita página ainda cita a Súmula 444 do TST, que garantia o dobro na 12x36. Ela foi <strong>cancelada em 2025</strong>, com efeito desde 11/11/2017. Em dezembro de 2026, o TST publicou decisão que aplica a regra nova também a contratos assinados antes da reforma, para feriados trabalhados depois dela. A convenção coletiva pode garantir mais: confira a sua.</p>
<p>O que mudou em dezembro de 2026 foi outra coisa: se os plantões do mês passarem da média de 42 horas por semana, as horas a mais devem ser compensadas, como previsto em norma coletiva, ou pagas como extras.</p>
<h2>Se o feriado cair na sua folga</h2>
<p>Você não recebe duas vezes nem ganha outra folga automaticamente. Mas a empresa não pode mudar a escala só para fazer a sua folga cair no feriado e tirar esse descanso.</p>
<h2>O comércio pode abrir no feriado?</h2>
<p>No comércio em geral, só com autorização em <strong>convenção coletiva</strong> e respeitando a lei do município. Desde 22/07/2026, a Portaria 1.316 lista as atividades que não dependem disso, como padarias, farmácias, postos de combustíveis, hotéis, restaurantes, bares, salões de beleza e feiras livres. Estar autorizada a abrir não livra a empresa de dar folga ou pagar em dobro.</p>
<h2>Trabalho doméstico</h2>
<p>A conta é a mesma. A Lei Complementar 150/2015 manda dividir o salário por 30 e pagar em dobro o feriado sem compensação, além do descanso já incluído no salário. Na 12x36, o feriado também é considerado compensado.</p>
<h2>O extra tem desconto?</h2>
<p>Os valores desta página são brutos. Para estimar o que cai na conta, some o extra ao salário na <a href="salario-liquido.html">calculadora de salário líquido</a>. Fez hora extra em outros dias do mês? Veja também o <a href="dsr-horas-extras.html">DSR sobre horas extras</a>.</p>
<h2>Fontes oficiais</h2>
<p>Conferidas em 29/12/2026.</p>
<ul><li><a href="https://www.planalto.gov.br/ccivil_03/leis/l0605.htm">Lei 605/1949</a>, arts. 7º a 9º</li>
<li><a href="https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452compilado.htm">CLT</a>, arts. 59-A e 611-A, XI</li>
<li><a href="https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc141.htm">Emenda Constitucional 141/2026</a> e <a href="https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d13173.htm">Decreto 13.173/2026</a>, art. 3º</li>
<li><a href="https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/legislacao/portarias-1/portarias-vigentes-3/Portaria2041de19denovembrode2026compiladaem11.12.26.pdf">Portaria MTE 2.041/2026</a>, arts. 5º, 8º, 11 e 12, e <a href="https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/fim-da-escala-6-x-1">perguntas e respostas do Ministério do Trabalho</a> (10, 17, 24 e 86)</li>
<li><a href="https://www.planalto.gov.br/ccivil_03/leis/l10101.htm">Lei 10.101/2000</a>, art. 6º-A, e <a href="https://pesquisa.in.gov.br/imprensa/jsp/visualiza/index.jsp?data=22/07/2026&amp;jornal=602&amp;pagina=2&amp;totalArquivos=2">Portaria MTE 1.316/2026</a>, sobre o comércio</li>
<li><a href="https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp150.htm">Lei Complementar 150/2015</a>, arts. 2º e 10</li>
<li><a href="https://jurisprudencia.tst.jus.br/?tipoJuris=SUM&amp;orgao=TST&amp;pesquisar=1">Súmulas do TST</a>, 146 (em vigor) e 444 (cancelada)</li>
<li>Decisões do TST: <a href="https://jurisprudencia-backend.tst.jus.br/rest/documentos/3a37c8496cdb416a2e430db1ad36e2b6">RR 12163-28.2017.5.03.0092</a>, sobre quem recebe por mês (cita a de 2023), e <a href="https://jurisprudencia-backend.tst.jus.br/rest/documentos/c30adb52d61658528aa6d51735dabadd">RR 0010109-22.2024.5.03.0035</a>, sobre a 12x36</li></ul>`,
  faq: [
    ['Feriado trabalhado é 100%?', 'O trabalho no feriado sem outra folga é pago em dobro, ou seja, com 100% a mais. Para quem recebe por mês, esse pagamento vem além do salário: dois dias de salário por feriado, segundo a Súmula 146 do TST.'],
    ['Feriado trabalhado pode ser pago com folga?', 'Sim. Se a empresa der outro dia de folga, não precisa pagar em dobro. O mais seguro é que a folga seja na mesma semana, prazo que a Portaria 2.041/2026 traz para o trabalho em dia de repouso.'],
    ['Quem trabalha 12x36 recebe feriado em dobro?', 'Em regra, não. O art. 59-A da CLT considera o feriado compensado e já pago no salário do mês. A convenção coletiva pode garantir um valor a mais.'],
    ['O feriado caiu na minha folga. Tenho direito a outra?', 'Não automaticamente. O descanso da semana e o do feriado no mesmo dia não se somam.'],
  ],
};
