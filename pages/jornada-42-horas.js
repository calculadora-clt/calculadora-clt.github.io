module.exports = {
  slug: 'jornada-42-horas', ordem: 8, curto: 'Jornada de 42 h', grupo: 'Horas e jornada',
  aviso: 'Estimativa com os divisores do Decreto 13.173/2026. Não substitui o cálculo do RH ou de um contador.',
  titulo: 'Jornada de 42 horas semanais: o que mudou e quanto vale a sua hora',
  descricao: 'Desde 16/12/2026 a jornada máxima é de 42 horas, com duas folgas por semana e sem redução de salário. Veja a regra das 8h24 e compare o valor da hora.',
  h1: 'Jornada de 42 horas: o que mudou e quanto vale a sua hora',
  sub: 'O salário do mês não muda, mas cada hora passa a valer mais. Compare a hora antes, agora e a partir de dezembro de 2027.',
  campos: [
    { nome: 'sal', rotulo: 'Salário bruto (R$)', valor: 3000, obrigatorio: true },
  ],
  calcular: function (v) {
    const [a, b, c] = [220, 210, 200].map((d) => CLT.horaExtra(v.sal, d, 1));
    return { linhas: [
      ['Hora normal até 15/12/2026 (÷ 220)', a.valorHora], ['Hora normal agora (÷ 210)', b.valorHora, 1], ['Hora normal a partir de 16/12/2027 (÷ 200)', c.valorHora],
      ['Hora extra a 50% até 15/12/2026', a.extra50], ['Hora extra a 50% agora', b.extra50, 1], ['Hora extra a 50% a partir de 16/12/2027', c.extra50]],
      nota: 'Para quem fazia 44 horas por semana e recebe por mês. Se o seu contrato ou a convenção coletiva já usa um divisor menor, como 200 ou 180, ele continua valendo.' };
  },
  conteudo: `<h2>O que mudou e quando</h2>
<p>A Emenda Constitucional 141, de 16/10/2026, reduziu a jornada máxima e criou a segunda folga semanal remunerada. A mudança vem em duas etapas:</p>
<table><tr><th>Período</th><th>Jornada máxima</th><th>Folgas por semana</th><th>Divisor da hora</th></tr>
<tr><td>Até 15/12/2026</td><td>44 horas</td><td>1</td><td>220</td></tr>
<tr><td>De 16/12/2026 a 15/12/2027</td><td>42 horas</td><td>2</td><td>210</td></tr>
<tr><td>A partir de 16/12/2027</td><td>40 horas</td><td>2</td><td>200</td></tr></table>
<p>As regras valem também para contratos que já existiam, inclusive de empregados domésticos e rurais.</p>
<h2>O salário não pode diminuir</h2>
<p>A emenda proíbe qualquer redução de salário por causa da nova jornada, e isso inclui os pisos salariais. Como o salário é o mesmo e as horas diminuem, o valor da hora sobe 4,76% agora e 10% a partir de 16/12/2027, sempre em relação ao divisor 220.</p>
<p>Exemplo: com salário de R$ 3.000, a hora normal vai de R$ 13,64 para <strong>R$ 14,29</strong>, e a hora extra a 50% vai de R$ 20,45 para <strong>R$ 21,43</strong>. Use a <a href="hora-extra.html">calculadora de hora extra</a> para o total do mês. O <a href="adicional-noturno.html">adicional noturno</a> usa o mesmo valor da hora, e o <a href="dsr-horas-extras.html">reflexo das horas extras no descanso</a> tem regra nova.</p>
<p>Quem recebe por hora, dia, tarefa ou peça deve ter o valor da unidade ajustado, para que a remuneração do mês não caia. Para quem ganha o piso nacional, veja o valor da hora no <a href="salario-minimo-2027.html">salário mínimo de 2027</a>.</p>
<h2>Duas folgas por semana</h2>
<p>Cada folga tem 24 horas seguidas, e uma delas deve cair, de preferência, no domingo. As duas podem ser juntas ou separadas, e não precisam ser no sábado e no domingo. Uma semana com só uma folga exige convenção ou acordo coletivo, com média de duas folgas por semana no mês.</p>
<p>Para quem recebe por mês, a segunda folga não aumenta o salário, porque o descanso já está incluído nele. O <a href="feriado-trabalhado.html">feriado trabalhado</a> continua com regra própria: outra folga ou pagamento em dobro.</p>
<h2>A regra das 8h24 por dia</h2>
<p>O limite normal continua em 8 horas por dia, e 42 horas em cinco dias dão 8 horas e 24 minutos. O STF decidiu que, até 15/12/2027, a empresa pode adotar cinco dias de 8h24 sem pagar hora extra pelos 24 minutos, se não houver convenção ou acordo coletivo com outra distribuição.</p>
<ul><li>O que passar de 8h24 no dia ou de 42 horas na semana, sem compensação válida, é hora extra.</li>
<li>Dividir as horas de forma desigual entre os dias exige negociação coletiva.</li>
<li>Em atividade insalubre há exigências próprias, como a licença prévia do art. 60 da CLT.</li></ul>
<h2>Quem fica de fora ou tem regra diferente</h2>
<ul><li><strong>Quem já fazia 40 horas ou menos:</strong> a jornada não diminui na mesma proporção, mas as duas folgas são garantidas.</li>
<li><strong>Diploma superior e salário alto:</strong> com remuneração de pelo menos 2,5 vezes o teto do INSS (cerca de R$ 21,2 mil pelo teto de 2026), o empregado pode ficar sem limite e sem controle de jornada. As duas folgas continuam obrigatórias. Se a empresa controla o horário, valem todas as regras.</li>
<li><strong>Terceirizados em contratos com o poder público:</strong> a redução de horas depende do ajuste do contrato com o órgão. A emenda dava até um ano para isso, e o STF reduziu o prazo para seis meses.</li>
<li><strong>Escala 12x36:</strong> continua permitida. As horas acima da média semanal do mês devem ser compensadas, com previsão em norma coletiva, ou pagas como extras.</li>
<li><strong>Servidores estatutários:</strong> dependem das leis do próprio regime.</li>
<li><strong>Estagiários:</strong> não entram, porque o estágio tem lei própria. O jovem aprendiz entra e tem direito às duas folgas.</li>
<li><strong>Contrato de primeiro emprego:</strong> a lei que o criou, de 29/12/2026, ainda fala em 44 horas. Veja o que se sabe na página sobre o <a href="primeiro-emprego.html">contrato de primeiro emprego</a>.</li></ul>
<h2>Fontes oficiais</h2>
<ul><li><a href="https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc141.htm">Emenda Constitucional 141/2026</a></li>
<li><a href="https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d13173.htm">Decreto 13.173/2026</a>, art. 5º (divisores 210 e 200)</li>
<li><a href="https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/legislacao/portarias-1/portarias-vigentes-3/Portaria2041de19denovembrode2026compiladaem11.12.26.pdf">Portaria MTE 2.041/2026</a>, texto compilado</li>
<li><a href="https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/fim-da-escala-6-x-1">Perguntas e respostas do Ministério do Trabalho</a></li>
<li><a href="https://noticias.stf.jus.br/postsnoticias/stf-mantem-regra-de-transicao-para-implementacao-da-jornada-5x2/">STF: regra de transição e 8h24</a>, e a <a href="https://agenciabrasil.ebc.com.br/justica/noticia/2026-12/stf-conclui-julgamento-sobre-escala-5x2-com-flexibilizacao-de-regra">conclusão do julgamento</a>, na Agência Brasil</li></ul>`,
  faq: [
    ['A jornada de 42 horas já está valendo?', 'Sim, desde 16/12/2026. O limite de 42 horas vale até 15/12/2027. A partir de 16/12/2027, a jornada máxima passa a ser de 40 horas por semana.'],
    ['O divisor da hora agora é 210 ou 220?', 'Para jornada de 42 horas semanais, o divisor é 210 desde 16/12/2026. O 220 continua correto só para horas trabalhadas até 15/12/2026. Um divisor menor previsto em lei, contrato ou norma coletiva é mantido.'],
    ['Trabalhar 8h24 por dia dá direito a hora extra?', 'Pelos 24 minutos, em regra não, até 15/12/2027, se a jornada for de 42 horas em cinco dias e não houver norma coletiva com outra distribuição. O que passar disso, sem compensação válida, é hora extra.'],
    ['Pequena empresa tem prazo maior?', 'Por enquanto, não. A emenda permite que uma lei complementar crie medidas temporárias para MEI, micro e pequenas empresas, mas até ela existir as datas são as mesmas para todos.'],
    ['O que acontece com o banco de horas antigo?', 'O saldo acumulado até 15/12/2026 continua valendo e deve ser compensado ou pago conforme o acordo que criou o banco. As horas trabalhadas desde 16/12/2026 seguem os novos limites.'],
  ],
};
