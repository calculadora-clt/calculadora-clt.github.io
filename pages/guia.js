const CHECKOUT = 'https://pay.kiwify.com.br/X6OfraH';
module.exports = {
  slug: 'guia', CHECKOUT,
  titulo: 'Guia do Trabalhador CLT 2027: como conferir o holerite',
  descricao: 'Aprenda a descobrir se a empresa usou o divisor certo na sua hora extra e veja o que há em cada capítulo do guia em PDF para conferir holerite e rescisão.',
  h1: 'Como conferir o seu holerite, linha por linha',
  sub: 'O que o Guia do Trabalhador CLT 2027 ensina, com um trecho para você usar agora, de graça.',
  conteudo: (calcs, { capa }) => `<p>A calculadora mostra quanto você deveria receber. Quando o holerite traz outro número, faltam duas respostas: em qual linha está a diferença e o que dizer ao RH. O guia, em PDF, foi escrito para essa hora.</p>
<p>Ele serve para quem tem carteira assinada e quer conferir o holerite, as férias ou o 13º, e para quem vai sair da empresa e quer entender a rescisão antes de assinar. Custa R$ 19,90. <a href="#comprar">Ver como comprar</a>.</p>
<h2>Um trecho do guia: a empresa usou o divisor certo?</h2>
<p>O divisor transforma o salário do mês em valor da hora. Com a <a href="jornada-42-horas.html">jornada de 42 horas</a>, ele caiu de 220 para 210 em 16/12/2026. Se a folha não foi atualizada, a hora extra sai menor. Para descobrir pelo holerite:</p>
<ol>
<li>Ache a linha de horas extras a 50% e divida o valor pago pela quantidade de horas.</li>
<li>Divida o resultado por 1,5. Esse é o valor da hora que a empresa usou. Se o seu adicional for outro, troque o 1,5: 60% vira 1,6 e 100% vira 2.</li>
<li>Divida o seu salário por esse valor. O resultado é o divisor: deve dar 210 ou menos.</li>
</ol>
<p><strong>Exemplo:</strong> salário de R$ 2.100 e 10 horas extras a 50% feitas em janeiro de 2027, pagas por R$ 143,18. A conta: 143,18 ÷ 10 ÷ 1,5 = R$ 9,55, e 2.100 ÷ 9,55 dá cerca de 220. A empresa usou o divisor antigo. O correto é R$ 150,00: faltam <strong>R$ 6,82</strong>, mais o reflexo no repouso.</p>
<p>Horas feitas até 15/12/2026 ainda usam o 220. Para esse erro, o guia traz uma mensagem pronta para o RH. Um trecho dela:</p>
<blockquote><p>“No holerite de [mês/ano], as horas extras foram calculadas com a hora de R$ [valor], que corresponde ao divisor 220. Desde 16/12/2026, com a jornada de 42 horas semanais, o divisor é 210 (Decreto 13.173/2026, art. 5º), e a minha hora normal passa a ser de R$ [salário ÷ 210].”</p></blockquote>
<h2>O que há em cada capítulo</h2>
<ol>
<li><strong>Como ler o seu holerite:</strong> uma tabela com as linhas mais comuns, o que é cada uma e o que conferir.</li>
<li><strong>Jornada e valor da hora:</strong> as 42 horas, as duas folgas por semana, a regra das 8h24 e os divisores 220, 210 e 200.</li>
<li><strong>INSS e Imposto de Renda:</strong> as contas passo a passo, com as tabelas de 2026.</li>
<li><strong>Os 12 erros mais comuns no holerite:</strong> o que é cada um e qual é a regra certa.</li>
<li><strong>Horas extras, adicional noturno e repouso:</strong> fórmulas, banco de horas e o reflexo de 1/6.</li>
<li><strong>Férias:</strong> prazos, divisão em períodos, desconto por faltas e venda de 10 dias.</li>
<li><strong>13º salário:</strong> parcelas, descontos e o que acontece na saída.</li>
<li><strong>Rescisão:</strong> o que entra em cada tipo de saída, aviso prévio, prazo e documentos.</li>
<li><strong>FGTS e seguro-desemprego:</strong> depósitos, multa, saque-aniversário e tempo de trabalho exigido.</li>
<li><strong>Encontrou um erro?</strong> A ordem do que fazer, das provas até a Justiça do Trabalho.</li>
<li><strong>Modelos de mensagem para o RH:</strong> seis textos, sobre erro no holerite, divisor antigo, segunda folga, Imposto de Renda, venda de férias e rescisão em atraso.</li>
<li><strong>Checklists para imprimir:</strong> todo mês, nas férias e na rescisão.</li>
</ol>
<h2>Se as calculadoras são grátis, por que pagar?</h2>
<p>Talvez você não precise. As <a href="./">calculadoras</a> continuam gratuitas, e muitas das regras do guia também estão explicadas nas páginas do site. Se você só quer um número, use a calculadora.</p>
<p>O guia é para quem prefere ter tudo em um arquivo: a leitura do holerite em ordem, os erros para procurar, as mensagens para copiar e as listas para marcar. Você paga pela organização e pelos modelos prontos, não por uma informação secreta.</p>
<h2>Para quem o guia não serve</h2>
<ul>
<li>Servidor estatutário, estagiário, autônomo ou MEI: as regras são outras.</li>
<li>Quem recebe por comissão e quer calcular o repouso: o guia só indica onde confirmar a regra.</li>
<li>Quem precisa da convenção coletiva da categoria: ela pode dar mais do que a lei, e o guia não traz as regras de cada uma.</li>
<li>Quem já precisa das tabelas de INSS e Imposto de Renda de 2027: elas ainda não foram publicadas, e o guia usa as de 2026.</li>
<li>Quem já tem um processo ou um caso de justa causa: procure um advogado ou o sindicato.</li>
</ul>
<section class="compra" id="comprar">${capa}
<div><h2>Guia do Trabalhador CLT 2027</h2><p class="preco">R$ 19,90</p><p>Arquivo em PDF, com pagamento único. O acesso é liberado quando o pagamento é confirmado.</p>
<p><a class="botao" href="${CHECKOUT}" rel="nofollow">Comprar o guia na Kiwify</a></p>
<p class="aviso">Pagamento por Pix, cartão ou boleto, no site da Kiwify. Você pode desistir em até 7 dias e receber o dinheiro de volta (art. 49 do Código de Defesa do Consumidor).</p></div>
</section>
<p class="aviso">Material informativo. Não substitui orientação de advogado, contador ou sindicato.</p>`,
  faq: [
    ['O guia garante que eu vou receber a diferença?', 'Não. Ele ajuda a encontrar a diferença e a pedir a correção por escrito. A resposta depende da empresa e do seu caso, e uma conta diferente nem sempre é erro: faltas, médias e a convenção coletiva podem mudar o valor.'],
    ['As tabelas de INSS e Imposto de Renda já são as de 2027?', 'Não. Em 29/12/2026, quando o guia foi fechado, elas ainda não tinham sido publicadas. O guia usa as de 2026 e avisa isso ao lado das contas. O salário mínimo de R$ 1.743 e a jornada de 42 horas já são os de 2027.'],
    ['Consigo ler no celular?', 'Sim, em qualquer aplicativo que abra PDF. As páginas são do tamanho A4, então pode ser preciso ampliar as tabelas. Os checklists também podem ser impressos.'],
    ['O guia faz as contas por mim?', 'Não. Ele explica as fórmulas e mostra exemplos. Para calcular o seu caso, use as calculadoras gratuitas do site.'],
    ['Vou sair da empresa. O guia basta?', 'Ele explica o que entra em cada tipo de saída, os prazos e os documentos. Para estimar os valores, use a calculadora de rescisão, que é gratuita. Se quiser comparar o termo da empresa linha por linha, o Kit Rescisão, vendido à parte, traz uma planilha para isso. O <a href="https://pay.kiwify.com.br/vMV2RnH" rel="nofollow">Pacote CLT 2027</a> reúne o guia, a Planilha de Horas Extras e o Kit Rescisão por R$ 39,90. Comprados separadamente, os três custam R$ 59,70.'],
    ['Preciso comprar mais alguma coisa?', 'Não. Na tela de pagamento, a Kiwify também oferece a Planilha de Horas Extras 2027 por R$ 14,90. Ela é opcional, e o guia funciona sem ela.'],
  ],
};
