module.exports = {
  slug: 'primeiro-emprego', ordem: 13, curto: 'Primeiro emprego', grupo: 'Todo mês',
  titulo: 'Contrato de primeiro emprego (Lei 15.601/2026): quem pode, prazo e FGTS',
  descricao: 'Veja quem pode ter o contrato de primeiro emprego, o prazo de 6 a 24 meses e quanto muda no FGTS: 2%, 4% ou 6% em vez de 8%. Com calculadora grátis.',
  h1: 'Contrato de primeiro emprego: quem pode, prazo e FGTS',
  sub: 'A Lei 15.601/2026 criou um contrato com FGTS menor para jovens de 18 a 29 anos. Compare com o contrato comum.',
  aviso: 'Estimativa com o mesmo salário em todos os meses e sem rendimento. Inclui o depósito sobre 1/12 de 13º por mês. Não calcula férias, horas extras nem rescisão.',
  campos: [
    { nome: 'sal', rotulo: 'Salário bruto por mês (R$)', valor: 2000, obrigatorio: true },
    { nome: 'meses', rotulo: 'Duração do contrato, de 6 a 24 meses', valor: 12, passo: '1', obrigatorio: true },
    { nome: 'aliquota', rotulo: 'Tipo de empresa', tipo: 'select', valor: '6', opcoes: [['2', 'Microempresa (2%)'], ['4', 'Empresa de pequeno porte ou entidade sem fins lucrativos (4%)'], ['6', 'Demais empresas (6%)']] },
  ],
  calcular: function (v) {
    if (!(v.sal > 0)) throw CLT.erro('sal', 'Informe o salário');
    if (!(v.meses >= 6 && v.meses <= 24)) throw CLT.erro('meses', 'O contrato de primeiro emprego dura de 6 a 24 meses');
    const p = CLT.depositosFgts(v.sal, v.meses, Number(v.aliquota)), c = CLT.depositosFgts(v.sal, v.meses);
    return { linhas: [
      ['Depósito por mês no primeiro emprego (' + v.aliquota + '%)', p.deposito], ['Depósito por mês no contrato comum (8%)', c.deposito],
      ['FGTS em ' + v.meses + ' meses no primeiro emprego', p.base, 1], ['FGTS em ' + v.meses + ' meses no contrato comum', c.base],
      ['Diferença no FGTS', c.base - p.base]],
      nota: 'Os totais somam os depósitos sobre os salários e sobre o 13º. O FGTS é pago pela empresa e não é descontado do seu salário.' };
  },
  conteudo: `<p>A Lei 15.601 foi publicada em 29/12/2026 e vale desde esse dia. Conferimos esta página com o texto oficial em 29/12/2026.</p>
<h2>Quem pode ser contratado</h2>
<p>Quem tem de 18 a 29 anos, nunca teve vínculo formal de emprego e está em uma destas situações:</p>
<ul><li>está matriculado em curso superior, de educação profissional e tecnológica ou de educação de jovens e adultos (EJA);</li>
<li>já concluiu o ensino superior ou a educação profissional e tecnológica; ou</li>
<li>não concluiu nenhum dos dois e está fora da sala de aula. Nesse caso, tem 2 meses depois de obter o emprego para apresentar a matrícula e voltar a estudar. Se isso não acontecer, a empresa perde os benefícios da lei.</li></ul>
<p>Contrato de experiência, trabalho intermitente e trabalho avulso não contam como vínculo anterior. O contrato de aprendiz não aparece nessa lista de exceções.</p>
<p>Esse contrato não pode ser usado para trabalho intermitente, nem para os trabalhadores citados no art. 7º da CLT, como empregados domésticos e trabalhadores rurais.</p>
<h2>Quanto a empresa deposita de FGTS</h2>
<p>No contrato comum, o depósito é de 8%. No primeiro emprego, depende de quem contrata:</p>
<table><tr><th>Quem contrata</th><th>FGTS</th></tr>
<tr><td>Microempresa</td><td>2%</td></tr>
<tr><td>Empresa de pequeno porte, entidade sem fins lucrativos, entidade filantrópica, associação ou sindicato</td><td>4%</td></tr>
<tr><td>Demais empresas</td><td>6%</td></tr></table>
<p>Não sabe o porte da empresa? Pergunte ao RH antes de assinar.</p>
<h2>Exemplos calculados</h2>
<p>Salário de R$ 2.000 e contrato de 12 meses, com o depósito sobre o 13º:</p>
<table><tr><th>Contrato</th><th>Por mês</th><th>Em 12 meses</th><th>A menos que no comum</th></tr>
<tr><td>Microempresa (2%)</td><td>R$ 40</td><td>R$ 520</td><td>R$ 1.560</td></tr>
<tr><td>Pequeno porte ou entidade (4%)</td><td>R$ 80</td><td>R$ 1.040</td><td>R$ 1.040</td></tr>
<tr><td>Demais empresas (6%)</td><td>R$ 120</td><td>R$ 1.560</td><td>R$ 520</td></tr>
<tr><td>Contrato comum (8%)</td><td>R$ 160</td><td>R$ 2.080</td><td>Não se aplica</td></tr></table>
<p>A conta dos 6%: 2.000 × 6% = 120 por mês; 120 × 12 = 1.440; mais 120 sobre o 13º, total de R$ 1.560. Para o contrato comum, use a <a href="fgts.html">calculadora de FGTS</a>.</p>
<h2>Prazo e renovação</h2>
<ul><li>O contrato tem prazo determinado: no mínimo 6 e no máximo 24 meses.</li>
<li>Pode ser renovado até 3 vezes, mas a soma de tudo não passa de 24 meses.</li>
<li>Pode virar contrato por prazo indeterminado a qualquer momento, se você e a empresa concordarem.</li>
<li>Se o seu curso for interrompido, o contrato não deve ser rescindido se você se matricular em outro em até 2 meses. O limite de 24 meses continua.</li></ul>
<h2>Jornada: 44 ou 42 horas?</h2>
<p>O art. 441-E, criado por essa lei, fala em no máximo 8 horas por dia e 44 por semana. Já a Constituição, alterada pela Emenda 141/2026, diz que a jornada normal não passa de 42 horas semanais desde 16/12/2026. A emenda também diz que uma lei pode criar regimes diferentes, desde que respeite os limites da Constituição.</p>
<p>A Lei 15.601 não explica essa diferença, e não encontramos orientação oficial sobre ela. Se a proposta for de 44 horas, peça ao RH a explicação por escrito e consulte o sindicato. Veja como funciona a <a href="jornada-42-horas.html">jornada de 42 horas</a>.</p>
<p>A lei permite até 2 horas extras por dia, com acordo individual ou norma coletiva. No banco de horas, a compensação deve ocorrer em até 6 meses.</p>
<h2>Quando o contrato acaba</h2>
<p>A lei diz que são devidas a indenização sobre o saldo do FGTS e as demais verbas trabalhistas, “calculadas na forma da legislação aplicável”. Ela não informa um percentual para essa indenização. Por isso, a calculadora desta página não estima a rescisão.</p>
<p>Em contratos com prazo, quem é demitido antes do fim sem justa causa costuma ter direito à metade do que ainda receberia (art. 479 da CLT). No primeiro emprego, essa indenização não se aplica. Vale o art. 481, que leva às regras de rescisão dos contratos sem prazo quando uma das partes encerra o contrato antes.</p>
<h2>Limites para a empresa</h2>
<ul><li><strong>Só vagas novas:</strong> a referência é a média de empregados de janeiro a dezembro do ano anterior. Essa média precisa ser mantida no ano seguinte.</li>
<li><strong>Até 10% do quadro,</strong> também pela média do ano anterior. Fração de 0,5 ou mais conta como uma vaga: média de 34 empregados permite 3 contratos, e média de 35 permite 4.</li>
<li><strong>Empresas pequenas:</strong> com até 10 empregados, 1 contrato; de 11 a 20 empregados, até 2.</li>
<li><strong>INSS da empresa:</strong> a contribuição sobre a remuneração desses empregados é de 10%. Essa redução não vale para MEI nem para empresa do Simples Nacional.</li></ul>
<h2>O que ainda falta definir</h2>
<p>O governo ainda deve definir outras hipóteses de rescisão, por desempenho insuficiente, falta disciplinar grave e ausência injustificada ao curso. O Ministério do Trabalho e Emprego pode editar normas complementares. Até 29/12/2026, não encontramos nenhuma dessas normas publicada.</p>
<h2>Fontes oficiais</h2>
<ul><li><a href="https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/L15601.htm">Lei 15.601/2026</a>, que criou os arts. 441-A a 441-M da CLT e o art. 23-A da Lei 8.212/1991</li>
<li><a href="https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452compilado.htm">CLT</a>, arts. 7º, 479 e 481</li>
<li><a href="https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc141.htm">Emenda Constitucional 141/2026</a>, arts. 1º e 6º</li>
<li><a href="https://www.planalto.gov.br/ccivil_03/leis/l8036consol.htm">Lei 8.036/1990</a>, art. 15 (FGTS de 8%)</li></ul>`,
  faq: [
    ['O contrato de primeiro emprego já está valendo?', 'Sim. A Lei 15.601/2026 vale desde a publicação, em 29/12/2026. Alguns pontos, como outras hipóteses de rescisão, ainda dependem de regulamentação.'],
    ['Já trabalhei em contrato de experiência. Ainda posso?', 'Sim, se você cumprir os outros requisitos. A lei não considera o contrato de experiência, o trabalho intermitente e o trabalho avulso como vínculo formal anterior.'],
    ['Preciso estar estudando?', 'Não para ser contratado. Mas quem não concluiu o ensino superior nem a educação profissional e está fora da escola tem 2 meses para apresentar a matrícula e voltar a estudar.'],
    ['O FGTS menor diminui o meu salário?', 'Não. O FGTS é depositado pela empresa e não sai do salário. O que diminui é o valor que entra na sua conta do FGTS.'],
    ['A empresa pode passar meu contrato atual para primeiro emprego?', 'A lei exige que a contratação seja para um novo posto de trabalho e que a pessoa não tenha tido vínculo formal antes. Ela só prevê o caminho inverso: transformar o primeiro emprego em contrato por prazo indeterminado.'],
  ],
};
