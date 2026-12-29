# Descomplicando CLT: direção visual

**Quem usa.** Pessoa de 18 a 35 anos, no celular, com o holerite na mão, sem entender os nomes e com uma dúvida de dinheiro.

**Ideia.** O site é a legenda do holerite. O termo da empresa aparece riscado e, logo depois, vem a tradução em uma caixa amarela, como a legenda dos vídeos que esse público já lê o dia todo.

**Regra de cor.** Azul-céu é o papel do holerite: topo das páginas, faixas de tabela. Amarelo é sempre a explicação ou a resposta: legenda, resultado, lista de perguntas. Azul-tinta escreve. Vermelho só em desconto e erro. Amarelo nunca é enfeite.

| Papel | Claro | Escuro |
|---|---|---|
| Fundo | #ffffff | #0e1a2e |
| Céu (holerite) | #a9cdff | #17335f |
| Céu suave | #e6f1ff | #16263f |
| Sol (tradução) | #ffc83d | #ffc83d |
| Tinta | #0f2f5f | #f1f6ff |
| Desconto no amarelo | #8f1f14 | #8f1f14 |

**Letra.** Gabarito (Naipe Foundry, do Brasil) nos títulos e valores: redonda, pesada, sem ar de repartição. Figtree no texto e nas contas: aberta, simpática e com zero sem corte, que em dinheiro lê melhor. As duas são OFL, em `assets/fonts/` (ver LICENCA.txt). Dinheiro sempre com algarismos de mesma largura.

**Forma.** Cantos bem redondos na calculadora e nos botões, sem sombra dura. Listas em linha com letra grande, nunca cartões iguais em grade. Texto corrido em uma coluna central.

**Símbolo.** Um risco embolado em cima, uma barra reta embaixo: o complicado e o descomplicado.

**Movimento.** Um momento só: o risco passa sobre o termo e a legenda entra. O resto confirma uma ação (contagem do valor, barra). Até 0,5 s, transform e opacity, desligado com prefers-reduced-motion.

**Evitar.** Sobretítulo em maiúscula, emoji como ícone, brilho, vidro, gradiente, azul-marinho ocupando o topo, piada com o dinheiro da pessoa.

**Página nova.** Basta o arquivo em `pages/`. Para ter pergunta na lista e legenda no topo, inclua o slug em `TRADUCAO`, no build.js; sem isso, a lista usa `curto` e `sub`.
