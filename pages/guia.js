const CHECKOUT = 'https://pay.kiwify.com.br/X6OfraH';
module.exports = {
  slug: 'guia', CHECKOUT,
  titulo: 'Guia do Trabalhador CLT 2027 (PDF): confira holerite, férias, 13º e rescisão',
  descricao: 'Guia em PDF para conferir holerite, férias, 13º, horas extras e rescisão, já com a jornada de 42 horas e o mínimo de 2027. Modelos de mensagem para o RH e checklists. R$ 19,90.',
  h1: 'Guia do Trabalhador CLT 2027',
  sub: 'Tudo o que você precisa para conferir cada linha do holerite e da rescisão, num PDF de 18 páginas.',
  conteudo: (calcs, { capa }) => `<section class="compra">${capa}
<div><p class="preco">R$ 19,90</p><p>Pagamento único. Acesso imediato ao PDF depois da compra.</p>
<p><a class="botao" href="${CHECKOUT}" rel="nofollow">Comprar o guia</a></p>
<p class="aviso">Pagamento processado pela Kiwify (Pix, cartão ou boleto). Garantia de 7 dias pelo Código de Defesa do Consumidor.</p></div>
</section>
<h2>O que tem no guia</h2>
<ul>
<li>Como ler o holerite, linha por linha, e o que conferir em cada uma.</li>
<li>A jornada de 42 horas, as duas folgas por semana e como descobrir se a empresa calcula a sua hora com o divisor certo.</li>
<li>INSS e Imposto de Renda com exemplos e a isenção até R$ 5.000. As tabelas são as de 2026, porque as de 2027 ainda não foram publicadas.</li>
<li>Os 12 erros mais comuns no holerite.</li>
<li>Horas extras, banco de horas, adicional noturno e DSR, com fórmulas.</li>
<li>Férias: prazos, faltas, divisão em períodos e venda de 10 dias.</li>
<li>13º salário: parcelas, descontos e casos de demissão.</li>
<li>Rescisão em cada tipo de saída: o que entra, prazos e documentos.</li>
<li>FGTS, saque-aniversário e regras do seguro-desemprego.</li>
<li>Passo a passo do que fazer quando o valor está errado.</li>
<li>6 modelos de mensagem prontos para o RH.</li>
<li>Checklists para imprimir: todo mês, nas férias e na rescisão.</li>
</ul>
<h2>Para quem é</h2>
<p>Para quem trabalha com carteira assinada e quer ter certeza de que está recebendo o valor certo, ou vai sair da empresa e quer conferir a rescisão antes de assinar.</p>
<p>As calculadoras do site continuam gratuitas. O guia explica as regras por trás delas e o que fazer com o resultado.</p>
<p class="aviso">Material informativo, não substitui orientação de advogado, contador ou sindicato.</p>`,
};
