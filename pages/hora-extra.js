module.exports = {
  slug: 'hora-extra', ordem: 5, curto: 'Hora extra', grupo: 'Horas e jornada',
  aviso: 'Estimativa com o divisor 210, em vigor desde 16/12/2026. Não substitui o cálculo do RH ou de um contador.',
  titulo: 'Calculadora de Hora Extra 2027: 50% e 100% com a jornada de 42 horas',
  descricao: 'Calcule o valor da sua hora extra com adicional de 50% e de 100% já com a jornada de 42 horas e o divisor 210. Grátis e sem cadastro.',
  h1: 'Calculadora de hora extra 2027',
  sub: 'Descubra quanto vale sua hora normal e quanto você deve receber pelas horas extras.',
  campos: [
    { nome: 'sal', rotulo: 'Salário bruto (R$)', valor: 2100, obrigatorio: true },
    { nome: 'jornada', rotulo: 'Jornada mensal (horas)', tipo: 'select', valor: '210', opcoes: [['210', '210 h (42 h, desde 16/12/2026)'], ['200', '200 h (40 h/semana)'], ['180', '180 h (36 h/semana)'], ['150', '150 h (30 h/semana)'], ['220', '220 h (44 h, até 15/12/2026)']] },
    { nome: 'h50', rotulo: 'Horas extras a 50%', valor: 10, passo: '0.5' },
    { nome: 'h100', rotulo: 'Horas extras a 100%', valor: 0, passo: '0.5' },
  ],
  calcular: function (v) {
    const r = CLT.horaExtra(v.sal, Number(v.jornada), v.h50, v.h100);
    return { linhas: [['Valor da hora normal', r.valorHora], ['Horas extras a 50%', r.extra50], ['Horas extras a 100%', r.extra100], ['Total de horas extras', r.total, 1]],
      nota: 'Valor bruto, antes de INSS e IR. Horas extras habituais também aumentam o descanso remunerado (DSR), as férias e o 13º.' };
  },
  oferta: `<aside class="oferta"><div class="capa" aria-hidden="true"><span>Pacote CLT 2027</span><i></i><small>Guia, planilha de horas extras e Kit Rescisão</small></div><div><h2>E as horas extras do mês inteiro?</h2><p>Para uma conta só, use esta calculadora, grátis. Para anotar o ponto e somar o mês, basta a <a href="https://pay.kiwify.com.br/J0U1OiQ" rel="nofollow" style="color:inherit">planilha, de R$ 14,90</a>. O pacote só vale se você também quer o guia do holerite e o Kit Rescisão. INSS e IR pelas tabelas de 2026. Material informativo.</p><p><a class="botao" href="https://pay.kiwify.com.br/vMV2RnH" rel="nofollow">Ver o pacote na Kiwify</a> <span class="valor">Tudo por R$ 39,90</span></p></div></aside>`,
  conteudo: `<h2>Como calcular a hora extra</h2>
<p>Divida o salário pela jornada mensal para achar o valor da hora normal. A hora extra vale pelo menos 50% a mais em dias comuns. O trabalho em dia de folga ou feriado, sem outra folga para compensar, é pago em dobro: veja a conta do <a href="feriado-trabalhado.html">feriado trabalhado</a>. Convenções coletivas podem garantir percentuais maiores.</p>
<p>Exemplo: salário de R$ 2.100 e jornada de 210 horas dão R$ 10 por hora. A hora extra a 50% vale R$ 15, e a 100% vale R$ 20.</p>
<h2>Qual jornada mensal usar</h2>
<table><tr><th>Quando a hora foi trabalhada</th><th>Jornada máxima</th><th>Divida o salário por</th></tr>
<tr><td>Até 15/12/2026</td><td>44 h por semana</td><td>220</td></tr>
<tr><td>De 16/12/2026 a 15/12/2027</td><td>42 h por semana</td><td>210</td></tr>
<tr><td>A partir de 16/12/2027</td><td>40 h por semana</td><td>200</td></tr></table>
<p>Os divisores 210 e 200 estão no Decreto 13.173/2026, art. 5º. Se a lei, o contrato ou a convenção coletiva prevê um número menor, vale o mais favorável a você. Em dezembro de 2026, faça duas contas: uma para as horas até o dia 15 e outra para as horas a partir do dia 16. Veja <a href="jornada-42-horas.html">o que mudou com a jornada de 42 horas</a>.</p>
<p>Horas extras frequentes também aumentam o valor do descanso. Calcule na página de <a href="dsr-horas-extras.html">DSR sobre horas extras</a>.</p>
<h2>Limite de horas extras</h2>
<p>A CLT permite até 2 horas extras por dia, salvo exceções previstas em lei ou acordo. Até 15/12/2027, a empresa pode adotar cinco dias de 8h24 sem pagar hora extra pelos 24 minutos, se não houver norma coletiva com outra distribuição.</p>`,
  faq: [
    ['O divisor da hora extra é 210 ou 220?', 'Para horas trabalhadas desde 16/12/2026 com jornada de 42 horas semanais, o divisor é 210. O 220 vale só para horas trabalhadas até 15/12/2026, quando o limite era de 44 horas.'],
    ['Minha hora extra ficou mais cara?', 'Sim, se você fazia 44 horas por semana e recebe por mês. O salário é o mesmo, mas dividido por 210 em vez de 220, o que aumenta o valor da hora em 4,76%.'],
    ['Hora extra tem desconto de INSS e IR?', 'Sim. As horas extras somam-se ao salário do mês e entram na base do INSS e do Imposto de Renda.'],
  ],
};
