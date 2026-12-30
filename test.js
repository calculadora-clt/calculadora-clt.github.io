// node test.js — confere os cálculos contra valores conhecidos de 2026
const C = require('./assets/calc.js');
const eq = (a, b, msg) => { if (Math.abs(a - b) > 0.011) { console.error('FALHOU', msg, a, '!=', b); process.exitCode = 1; } };

eq(C.inss(1621), 121.58, 'inss minimo');
eq(C.inss(8475.55), 988.09, 'inss teto');
eq(C.inss(20000), 988.09, 'inss acima teto');
eq(C.irrf(5000, C.inss(5000)), 0, 'isento ate 5000');
eq(C.irrf(4000, C.inss(4000)), 0, 'isento 4000');
eq(C.irrf(6000, C.inss(6000)), 385.10, 'redutor 6000');
eq(C.irrf(10000, C.inss(10000)), 1569.55, 'sem redutor 10000');
eq(C.irrf(7350, C.inss(7350)) > 0 ? 1 : 0, 1, 'acima de 7350 tributa');
eq(C.salarioLiquido(3000).liquido, 3000 - C.inss(3000), 'liquido 3000');
eq(C.decimoTerceiro(3000, 12).bruto, 3000, '13 cheio');
eq(C.decimoTerceiro(3000, 6).bruto, 1500, '13 meio');
eq(C.ferias(3000).terco, 1000, 'terco ferias');
eq(C.ferias(3000, 30, true).abono, 1000, 'abono 10 dias');
eq(C.horaExtra(2100, 210, 10).extra50, 150, 'hora extra 50');
eq(C.horaExtra(2200, 220, 10).extra50, 150, 'hora extra 50 ate 15/12/2026');
// exemplo do Ministério do Trabalho: salário de R$ 3.000 nas três fases
for (const [d, h, he] of [[220, 13.64, 20.45], [210, 14.29, 21.43], [200, 15, 22.5]]) {
  eq(C.horaExtra(3000, d, 1).valorHora, h, 'hora divisor ' + d);
  eq(C.horaExtra(3000, d, 1).extra50, he, 'extra divisor ' + d);
}

// adicional noturno
eq(C.adicionalNoturno(2100, 210, 7).horasPagas, 8, '7h no relogio = 8h noturnas');
eq(C.adicionalNoturno(2100, 210, 154).total, 352, 'noturno urbano 20%');
eq(C.adicionalNoturno(2100, 210, 154, true).total, 385, 'noturno rural 25% sem hora reduzida');
eq(C.adicionalNoturno(2100, 210, 154, false, 35).total, 616, 'noturno convencao 35%');
eq(C.adicionalNoturno(2100, 210, 154, false, 10).total, 352, 'convencao menor nao reduz o minimo legal');

// DSR sobre horas extras: 1/6 desde 16/12/2026 (exemplo do Ministério do Trabalho) e regra antiga
eq(C.dsrUmSexto(120), 20, 'dsr um sexto');
eq(C.dsrUmSexto(150), 25, 'dsr um sexto do mes');
eq(C.dsrHorasExtras(150, 25, 5), 30, 'dsr 25 uteis e 5 descansos');
eq(C.dsrHorasExtras(150, 26, 4), 23.08, 'dsr arredonda centavos');
eq(C.dsrHorasExtras(150, 24, 6), 37.5, 'dsr com feriado');
eq(C.dsrHorasExtras(0, 25, 5), 0, 'sem hora extra, sem dsr');
for (const [u, d] of [[0, 5], [27, 5]]) {
  let erro = 0;
  try { C.dsrHorasExtras(150, u, d); } catch { erro = 1; }
  eq(erro, 1, 'dsr recusa dias invalidos ' + u + '+' + d);
}

// rescisão sem justa causa, aviso indenizado
const r = C.rescisao({ sal: 3000, admissao: '2023-03-10', saida: '2026-12-21', tipo: 'sem_justa', aviso: 'indenizado', fgts: 10000 });
eq(r.anos, 3, 'anos'); eq(r.diasAviso, 39, 'aviso 39 dias');
eq(r.saldo, 2100, 'saldo 21 dias');
eq(r.meses13, 13, '12 de 2026 + jan/2027 projetado');
eq(r.multaFgts, 4000, 'multa 40%');
// pedido de demissão sem cumprir aviso
const p = C.rescisao({ sal: 3000, admissao: '2026-01-05', saida: '2026-06-30', tipo: 'pedido', aviso: 'nao_cumprido' });
eq(p.meses13, 6, '13 jan-jun'); eq(p.mesesFerias, 6, 'ferias 6 meses'); eq(p.descontoAviso, 3000, 'desconto aviso'); eq(p.multaFgts, 0, 'sem multa');
// justa causa: só saldo + vencidas
const j = C.rescisao({ sal: 3000, admissao: '2020-01-01', saida: '2026-05-15', tipo: 'justa', vencidas: 1 });
eq(j.decimo, 0, 'justa sem 13'); eq(j.feriasVenc, 3000, 'vencidas pagas'); eq(j.terco, 1000, 'terco vencidas');

// seguro-desemprego: faixas de 2026, piso, teto e arredondamento para o real inteiro acima
const sd = (v) => C.seguroDesemprego({ media: 2500, pedido: '1', carencia: 12, meses36: 24, minimo: 1743, ...v });
for (const [media, tabela, valor] of [[2222.17, 1777.74, 1778], [2222.18, 1777.75, 1778], [3703.99, 2518.65, 2519], [3704, 2518.65, 2519], [20000, 2518.65, 2519], [2178.75, 1743, 1743], [2178.77, 1743.02, 1744], [1743, 1394.4, 1743]]) {
  eq(sd({ media }).tabela, tabela, 'seguro tabela ' + media);
  eq(sd({ media }).valor, valor, 'seguro valor ' + media);
}
eq(sd({ media: 1800, minimo: 1621 }).valor, 1621, 'seguro piso ate 10/01/2027');
// [pedido, carencia, meses36, parcelas]; 0 = sem direito
for (const [pedido, carencia, meses36, n] of [
  ['1', 11, 24, 0], ['1', 12, 12, 4], ['1', 12, 23, 4], ['1', 12, 24, 5], ['1', 18, 36, 5],
  ['2', 8, 24, 0], ['2', 9, 8, 0], ['2', 9, 9, 3], ['2', 9, 11, 3], ['2', 9, 12, 4], ['2', 9, 23, 4], ['2', 9, 24, 5],
  ['3', 5, 24, 0], ['3', 6, 5, 0], ['3', 6, 6, 3], ['3', 6, 11, 3], ['3', 6, 12, 4], ['3', 6, 23, 4], ['3', 6, 24, 5],
  ['domestico', 14, 0, 0], ['domestico', 15, 0, 3],
]) eq(sd({ pedido, carencia, meses36, intervalo: pedido === 'domestico' ? 0 : 16 }).parcelas || 0, n, 'seguro parcelas ' + [pedido, carencia, meses36]);
eq(sd({ pedido: 'domestico', carencia: 15, media: 5000 }).valor, 1743, 'seguro domestico recebe o minimo');
for (const tipo of ['pedido', 'acordo', 'justa']) eq(sd({ tipo }).direito ? 1 : 0, 0, 'seguro sem direito: ' + tipo);
for (const pedido of ['2', 'domestico']) eq(sd({ pedido, carencia: pedido === '2' ? 12 : 24, intervalo: 15 }).direito ? 1 : 0, 0, 'seguro antes de 16 meses ' + pedido);
for (const v of [{ media: 0 }, { carencia: 19 }, { meses36: 37 }, { meses36: 11 }, { pedido: '2' }]) {
  let erro = 0;
  try { sd(v); } catch { erro = 1; }
  eq(erro, 1, 'seguro recusa ' + JSON.stringify(v));
}

// saldo: admissão no mesmo mês, fevereiro inteiro e mês de 31 dias
const resc = (v) => C.rescisao({ sal: 3000, admissao: '2024-01-10', saida: '2026-09-20', tipo: 'sem_justa', aviso: 'trabalhado', ...v });
eq(resc({ admissao: '2026-09-10' }).saldo, 1100, 'saldo desde a admissao');
eq(resc({ saida: '2026-02-28' }).saldo, 3000, 'fevereiro inteiro');
eq(resc({ saida: '2026-02-27' }).saldo, 2700, 'fevereiro incompleto');
eq(resc({ admissao: '2026-02-10', saida: '2026-02-28' }).saldo, 1900, 'admissao em fevereiro');
eq(resc({ saida: '2026-10-31' }).saldo, 3000, 'mes de 31 dias');
eq(resc({ tipo: 'acordo', aviso: 'indenizado', admissao: '2025-01-10' }).aviso, 1650, 'acordo: metade de 33 dias');
eq(resc({ admissao: '2025-08-31', saida: '2026-04-12' }).mesesFerias, 7, 'admissao no dia 31');
const s1 = resc({ sal: 2345.67, aviso: 'indenizado' });
eq(s1.saldo + s1.aviso + s1.decimo + s1.feriasProp + s1.feriasVenc + s1.terco, s1.bruto, 'bruto igual a soma das linhas');

// páginas: calcular() com os valores padrão do formulário
global.CLT = C;
const pagina = (nome, v = {}) => {
  const pg = require('./pages/' + nome);
  return pg.calcular({ ...Object.fromEntries(pg.campos.map((c) => [c.nome, c.valor])), ...v }).linhas.map((l) => l[1]);
};
eq(pagina('hora-extra')[3], 150, 'pagina hora extra');
eq(pagina('adicional-noturno')[4], 352, 'pagina adicional noturno');
eq(pagina('salario-minimo-2027')[1], 1743, 'minimo 2027');
eq(pagina('salario-minimo-2027')[2], 122, 'aumento do minimo');
eq(pagina('salario-minimo-2027', { pct: 150 })[1], 2614.5, 'um minimo e meio');
eq(C.horaExtra(1743, 210, 1).valorHora, 8.3, 'hora do minimo, divisor 210');
eq(C.horaExtra(1743, 200, 1).valorHora, 8.72, 'hora do minimo, divisor 200');
eq(C.horaExtra(1743, 210, 1).extra50, 12.45, 'hora extra do minimo');
eq(pagina('jornada-42-horas')[1], 14.29, 'pagina jornada 42');
eq(pagina('dsr-horas-extras')[2], 25, 'pagina dsr regra nova');
eq(pagina('dsr-horas-extras', { regra: 'antiga', jornada: '220', sal: 2200 })[2], 30, 'pagina dsr regra antiga');
// exemplos publicados na página: [entrada, parcela, soma]
for (const [v, valor, soma] of [[{ media: 1900, carencia: 14, meses36: 14 }, 1743, 6972], [{}, 1917, 9585], [{ media: 5000, pedido: '2', carencia: 10, meses36: 10, intervalo: 16 }, 2519, 7557]]) {
  eq(pagina('seguro-desemprego', v)[3], valor, 'pagina seguro parcela'); eq(pagina('seguro-desemprego', v)[4], soma, 'pagina seguro soma');
}

// 13º: mais de 12 meses calcula 12 e avisa
eq(pagina('decimo-terceiro', { meses: 13 })[0], 3000, 'pagina 13 limita a 12 meses');
for (const [meses, avisa] of [[0, 0], [11, 0], [12, 0], [13, 1], [120, 1]]) {
  eq(/12 meses/.test(require('./pages/decimo-terceiro').calcular({ sal: 3000, meses, deps: 0 }).nota || '') ? 1 : 0, avisa, 'aviso do 13 com ' + meses + ' meses');
}

// aviso prévio: [admissão, aviso dado em, tipo, trabalhado, anos, dias, fim, valor]; salário de R$ 3.000 = R$ 100 por dia
for (const [admissao, comunicacao, tipo, trabalhado, anos, dias, fim, valor] of [
  ['2023-03-10', '2026-12-21', 'sem_justa', false, 3, 39, '2027-01-29', 3900],
  ['2026-06-01', '2026-12-21', 'sem_justa', false, 0, 30, '2027-01-20', 3000],
  ['2025-01-10', '2026-01-08', 'sem_justa', false, 0, 30, '2026-02-07', 3000], // falta 1 dia para completar o ano
  ['2025-01-10', '2026-01-09', 'sem_justa', false, 1, 33, '2026-02-11', 3300],
  ['2007-01-02', '2027-01-04', 'sem_justa', true, 20, 90, '2027-04-04', 9000],
  ['1997-01-02', '2027-01-04', 'sem_justa', false, 30, 90, '2027-04-04', 9000], // teto
  ['2024-02-29', '2025-02-27', 'sem_justa', false, 0, 30, '2025-03-29', 3000],
  ['2024-02-29', '2025-02-28', 'sem_justa', false, 1, 33, '2025-04-02', 3300],
  ['2024-02-29', '2028-02-28', 'sem_justa', false, 4, 42, '2028-04-10', 4200],
  ['2027-06-01', '2028-01-30', 'sem_justa', true, 0, 30, '2028-02-29', 3000], // termina em 29/02
  ['2010-01-04', '2027-01-04', 'pedido', true, 17, 30, '2027-02-03', 3000],
  ['2010-01-04', '2027-01-04', 'pedido', false, 17, 30, null, 3000],
  ['2025-01-10', '2026-09-20', 'acordo', false, 1, 16.5, null, 1650],
  ['2025-01-10', '2026-09-20', 'acordo', true, 1, 33, '2026-10-23', 3300],
  ['2006-06-01', '2007-06-01', 'pedido', true, 1, 30, '2007-07-01', 3000], // datas de acórdão do TST que aplica a Súmula 380
]) {
  const a = C.avisoPrevio({ sal: 3000, admissao, comunicacao, tipo, trabalhado }), caso = 'aviso ' + [admissao, comunicacao, tipo, trabalhado];
  eq(a.anos, anos, caso + ' anos'); eq(a.dias, dias, caso + ' dias'); eq(a.valor, valor, caso + ' valor');
  if (a.fim !== fim) { console.error('FALHOU', caso, a.fim, '!=', fim); process.exitCode = 1; }
}
eq(C.avisoPrevio({ sal: 3000, admissao: '2023-03-10', comunicacao: '2026-12-21', tipo: 'sem_justa' }).valor, r.aviso, 'aviso igual ao da rescisao');

// FGTS: exemplos publicados na página e casos de borda
const f = (v) => C.fgts({ sal: 3000, meses: 24, tipo: 'sem_justa', ...v });
for (const [v, deposito, saldo, multa, saque] of [
  [{}, 240, 6240, 2496, 6240], [{ tipo: 'acordo' }, 240, 6240, 1248, 4992], [{ saques: 1000 }, 240, 5240, 2496, 5240],
  [{ tipo: 'pedido' }, 240, 6240, 0, 0], [{ tipo: 'justa' }, 240, 6240, 0, 0], [{ aniversario: true }, 240, 6240, 2496, 0],
  [{ saldoReal: 10000 }, 240, 10000, 4000, 10000], [{ saldoReal: 10000, saques: 2000, tipo: 'acordo' }, 240, 10000, 2400, 8000],
  [{ sal: 1743, meses: 1 }, 139.44, 151.06, 60.42, 151.06],
]) {
  const x = f(v), caso = 'fgts ' + JSON.stringify(v);
  eq(x.deposito, deposito, caso + ' deposito'); eq(x.saldo, saldo, caso + ' saldo'); eq(x.multa, multa, caso + ' multa'); eq(x.saque, saque, caso + ' saque');
}
for (const g of [() => f({ sal: 0 }), () => f({ meses: 0 }), () => f({ saques: 7000 }), () => C.avisoPrevio({ sal: 3000, admissao: '2026-02-01', comunicacao: '2026-01-31', tipo: 'pedido' })]) {
  let erro = 0;
  try { g(); } catch { erro = 1; }
  eq(erro, 1, 'recusa dado invalido: ' + g);
}

// rescisão sem saldo informado usa a mesma estimativa da página de FGTS: 24 meses e R$ 3.000
for (const [tipo, multa, saque] of [['sem_justa', 2496, 6240], ['acordo', 1248, 4992], ['pedido', 0, 0]]) {
  const x = resc({ saida: '2026-01-09', tipo });
  eq(x.saldoFgts, 6240, 'rescisao estima FGTS com 13º ' + tipo); eq(x.saldoFgts, f({ tipo }).saldo, 'rescisao igual ao FGTS ' + tipo);
  eq(x.multaFgts, multa, 'rescisao multa estimada ' + tipo); eq(x.saqueFgts, saque, 'rescisao saque estimado ' + tipo);
}
eq(resc({ saida: '2026-01-09', fgts: 5000 }).saldoFgts, 5000, 'rescisao usa o saldo informado');

// primeiro emprego: exemplos publicados e limites de 6 e 24 meses
for (const [v, mes, total, comum, dif] of [
  [{}, 120, 1560, 2080, 520], [{ aliquota: '4' }, 80, 1040, 2080, 1040], [{ aliquota: '2' }, 40, 520, 2080, 1560],
  [{ sal: 1743, meses: 6, aliquota: '2' }, 34.86, 226.59, 906.36, 679.77], [{ sal: 3000, meses: 24 }, 180, 4680, 6240, 1560],
]) {
  const x = pagina('primeiro-emprego', v), caso = 'primeiro emprego ' + JSON.stringify(v);
  eq(x[0], mes, caso + ' mes'); eq(x[2], total, caso + ' total'); eq(x[3], comum, caso + ' comum'); eq(x[4], dif, caso + ' diferenca');
}
for (const v of [{ meses: 5 }, { meses: 25 }, { sal: 0 }]) {
  let erro = 0;
  try { pagina('primeiro-emprego', v); } catch { erro = 1; }
  eq(erro, 1, 'primeiro emprego recusa ' + JSON.stringify(v));
}

// MEI: mesmos casos de borda de produtos/kit-mei-2027/teste.py e exemplos publicados: [faturamento, abertura, limite, teto, falta, excesso, situação]
for (const [fat, abertura, limite, teto, falta, excesso, situacao] of [
  [0, 0, 110000, 132000, 110000, 0, 'dentro'], [60000, 0, 110000, 132000, 50000, 0, 'dentro'],
  [110000, 0, 110000, 132000, 0, 0, 'dentro'], [110000.01, 0, 110000, 132000, 0, 0.01, 'ate20'],
  [132000, 0, 110000, 132000, 0, 22000, 'ate20'], [132000.01, 0, 110000, 132000, 0, 22000.01, 'acima20'],
  [90000, 1, 110000, 132000, 20000, 0, 'dentro'], [0, 4, 82500.03, 99000.04, 82500.03, 0, 'dentro'],
  [55000.02, 7, 55000.02, 66000.02, 0, 0, 'dentro'], [55000.03, 7, 55000.02, 66000.02, 0, 0.01, 'ate20'], [60000, 7, 55000.02, 66000.02, 0, 4999.98, 'ate20'],
  [66000.02, 7, 55000.02, 66000.02, 0, 11000, 'ate20'], [66000.03, 7, 55000.02, 66000.02, 0, 11000.01, 'acima20'],
  [0, 10, 27500.01, 33000.01, 27500.01, 0, 'dentro'], [9166.67, 12, 9166.67, 11000, 0, 0, 'dentro'],
]) {
  const x = C.limiteMei({ fat, abertura, atividade: 'servicos' }), caso = 'mei ' + [fat, abertura];
  for (const [k, y] of Object.entries({ limite, teto, falta, excesso })) if (Math.abs(x[k] - y) > 0.001) { console.error('FALHOU', caso, k, x[k], '!=', y); process.exitCode = 1; } // aqui 1 centavo decide
  if (x.situacao !== situacao) { console.error('FALHOU', caso, x.situacao, '!=', situacao); process.exitCode = 1; }
}
for (const [atividade, das] of [['comercio', 89.15], ['servicos', 93.15], ['ambos', 94.15]]) {
  if (C.limiteMei({ fat: 0, atividade }).das !== das) { console.error('FALHOU das', atividade); process.exitCode = 1; }
  eq(pagina('limite-mei-2027', { atividade })[4], das, 'pagina mei das ' + atividade);
}
eq(pagina('limite-mei-2027')[2], 50000, 'pagina mei falta');
eq(pagina('limite-mei-2027', { fat: 60000, abertura: '7' })[2], 4999.98, 'pagina mei excesso');

// abono do PIS 2027: 1/12 de R$ 1.743 por mês, centavos para cima; limite de R$ 2.874 inclusive
const pis = (v) => C.abonoPis({ meses: 12, media: 2000, nascimento: 1, cadastro5: true, ...v });
[146, 291, 436, 581, 727, 872, 1017, 1162, 1308, 1453, 1598, 1743].forEach((x, i) => eq(pis({ meses: i + 1 }).valor, x, 'pis ' + (i + 1) + ' meses'));
eq(pis({ media: 2874 }).direito, true, 'pis no limite');
eq(pis({ media: 2874.01 }).direito, false, 'pis 1 centavo acima');
eq(pis({ meses: 0 }).direito, false, 'pis menos de 30 dias');
eq(pis({ cadastro5: false }).direito, false, 'pis sem 5 anos de cadastro');
eq(pis({ meses: 0, media: 3000, cadastro5: false }).faltas.length, 3, 'pis lista todas as faltas');
['15/02', '15/03', '15/04', '15/04', '17/05', '17/05', '15/06', '15/06', '15/07', '15/07', '16/08', '16/08'].forEach((d, i) => eq(pis({ nascimento: i + 1 }).data === d + '/2027', true, 'pis data mes ' + (i + 1)));
eq(pagina('pis-2027')[1], 1743, 'pagina pis');
eq(pagina('pis-2027', { meses: '1', nascimento: '12' })[2] === '16/08/2027', true, 'pagina pis data');

// CLT x PJ, contas feitas à mão. R$ 3.000: 11 x 2.751,40 + férias 3.631,40 + 13º 2.751,40 + FGTS 3.200 (240 x 13 + 8% de 1.000)
for (const [sal, ben, salarios, fer, d13, dep, total, mes] of [
  [3000, 0, 30265.4, 3631.4, 2751.4, 3200, 39848.2, 3320.68], [3000, 500, 30265.4, 3631.4, 2751.4, 3200, 45848.2, 3820.68],
  [10000, 0, 81865.96, 9859.03, 7442.36, 10666.67, 109834.02, 9152.84],
]) {
  const x = C.cltAnual(sal, 0, ben), caso = 'clt anual ' + [sal, ben];
  eq(x.salarios, salarios, caso + ' salarios'); eq(x.ferias, fer, caso + ' ferias'); eq(x.decimo, d13, caso + ' 13'); eq(x.fgts, dep, caso + ' fgts'); eq(x.total, total, caso + ' total'); eq(x.porMes, mes, caso + ' mes');
}
// [nota, DAS, pró-labore, INSS, IR, líquido]: Fator R com piso de um mínimo até 6.225; faixas do Anexo III mudam em 15.000 e 30.000 por mês
for (const [valor, das, pl, i, ir, liquido] of [
  [5000, 300, 1743, 191.73, 0, 4508.27], [6225, 373.5, 1743, 191.73, 0, 5659.77], [10000, 600, 2800, 308, 0, 9092], [15000, 900, 4200, 462, 0, 13638],
  [20000, 1460, 5600, 616, 228.86, 17695.14], [30000, 2580, 8400, 924, 1147.17, 25348.83], [60000, 6630, 16800, 932.31, 3454.88, 48982.81],
]) {
  const x = C.pjMensal(valor), caso = 'pj ' + valor;
  eq(x.das, das, caso + ' das'); eq(x.proLabore, pl, caso + ' pro-labore'); eq(x.inss, i, caso + ' inss'); eq(x.irrf, ir, caso + ' ir'); eq(x.liquido, liquido, caso + ' liquido');
}
eq(C.pjMensal(5000, { custos: 300 }).liquido, 4208.27, 'pj com custos');
eq(C.pjMensal(5000, { regime: 'mei' }).liquido, 4906.85, 'pj mei: 5.000 - 93,15');
eq(C.pjMensal(9166.66, { regime: 'mei' }).liquido, 9073.51, 'pj mei no limite');
eq(C.pjEmpate(3320.68), 3736.61, 'empate de R$ 3.000: (3.320,68 + 191,73) / 0,94');
eq(C.pjEmpate(3320.68, { regime: 'mei' }), 3413.83, 'empate mei');
eq(C.pjEmpate(48982.81), 60000, 'empate no maximo da calculadora');
for (const [alvo, op] of [[48983, {}], [9073.52, { regime: 'mei' }]]) if (C.pjEmpate(alvo, op) !== null) { console.error('FALHOU: empate deveria ser null', alvo); process.exitCode = 1; }
for (const sal of [1621, 1743, 5000, 5000.01, 7350, 8475.55, 12000, 30000]) for (const op of [{}, { custos: 450, deps: 2 }]) {
  const alvo = C.cltAnual(sal, op.deps).porMes, e = C.pjEmpate(alvo, op);
  if (!(C.pjMensal(e, op).liquido >= alvo && C.pjMensal(e - 0.01, op).liquido < alvo)) { console.error('FALHOU: empate não é o menor valor', sal, e); process.exitCode = 1; }
}
for (const g of [() => C.cltAnual(0), () => C.pjMensal(0), () => C.pjMensal(60000.01), () => C.pjMensal(9166.67, { regime: 'mei' })]) {
  let erro = 0;
  try { g(); } catch { erro = 1; }
  eq(erro, 1, 'clt x pj recusa: ' + g);
}
eq(pagina('clt-x-pj')[0], 3736.61, 'pagina clt x pj empate'); eq(pagina('clt-x-pj')[7], 2971.04, 'pagina clt x pj diferenca no ano');

// consignado CLT: exemplos do Manual do Empregador 2.1 do MTE (itens 5.1, 5.2 e 5.7.3); o manual usa INSS e IR próprios, por isso entram como descontos prontos
const cons = (base, pct, saldo) => C.consignadoRescisao({ base, pct, saldo });
const exato = (a, b, msg) => { if (a !== b) { console.error('FALHOU', msg, a, '!=', b); process.exitCode = 1; } }; // aqui 1 centavo conta
exato(cons(3400, 35, 1e6).limite, 1190, 'manual: 35% de 3.400');
exato(cons(462.5, 35, 1e6).limite, 161.87, 'manual: 35% de 462,50, centavos para baixo');
exato(cons(17245, 25, 15600).desconto, 4311.25, 'manual: 25% em garantia');
exato(cons(17245, 25, 15600).divida, 11288.75, 'divida que sobra');
exato(cons(5663.33, 15, 700).limite, 849.49, 'manual: 15% de 5.663,33');
exato(cons(5663.33, 15, 700).desconto, 700, 'manual: limitado ao saldo devedor');
exato(cons(5663.33, 15, 700).divida, 0, 'divida quitada');
exato(cons(5663.33, 0, 700).desconto, 0, 'sem garantia, sem desconto');
exato(cons(5663.33, 35, 0).desconto, 0, 'sem saldo devedor, sem desconto');
// margem do mês, contas feitas à mão com as tabelas de 2026
for (const [v, i, ir, disponivel, margem] of [
  [{ sal: 3000 }, 248.6, 0, 2751.4, 962.99],
  [{ sal: 3000, faltas: 100, pensao: 600, outros: 50 }, 236.69, 0, 2013.31, 704.65],
  [{ sal: 10000 }, 988.09, 1569.55, 7442.36, 2604.82],
  [{ sal: 10000, pensao: 2000 }, 988.09, 1019.55, 5992.36, 2097.32],
  [{ sal: 2000, pensao: 1900 }, 155.69, 0, 0, 0],
]) {
  const x = C.margemConsignado(v), caso = 'margem ' + JSON.stringify(v);
  eq(x.inss, i, caso + ' inss'); eq(x.irrf, ir, caso + ' ir'); eq(x.disponivel, disponivel, caso + ' disponivel'); eq(x.margem, margem, caso);
}
for (const g of [() => C.margemConsignado({ sal: 0 }), () => C.margemConsignado({ sal: 1000, faltas: 1000.01 }), () => cons(1000, 35.01, 500)]) {
  let erro = 0;
  try { g(); } catch { erro = 1; }
  eq(erro, 1, 'consignado recusa: ' + g);
}
eq(pagina('consignado-clt')[0], 962.99, 'pagina consignado margem'); exato(pagina('consignado-clt').length, 4, 'sem dados da rescisao, so a margem');
eq(pagina('consignado-clt', { base: 17245, pct: 25, saldo: 15600 })[1], 4311.25, 'pagina consignado rescisao');
eq(pagina('consignado-clt', { base: 17245, pct: 25 })[1], 4311.25, 'pagina consignado sem saldo mostra so o limite'); exato(pagina('consignado-clt', { base: 17245, pct: 25 }).length, 5, 'pagina consignado sem saldo');

// preço de venda: os três exemplos da Planilha de Precificação, com os valores que ela mostra na aba Preço final
for (const [nome, v, espera] of [
  ['bolo de pote', { materiais: 51.49, rende: 10, minutos: 90, taxa: 5, margem: 25 }, { materiais: 5.15, trabalho: 3, fixo: 0.6, custo: 8.75, preco: 12.5, taxas: 0.63, lucro: 3.12 }],
  ['brigadeiro', { materiais: 19.625, rende: 30, minutos: 80, taxa: 5, margem: 25 }, { materiais: 0.65, trabalho: 0.89, fixo: 0.18, custo: 1.72, preco: 2.46 }],
  ['caderneta', { materiais: 38.345, rende: 4, minutos: 170, taxa: 15, taxaFixa: 4, margem: 20 }, { materiais: 9.59, trabalho: 14.17, fixo: 2.83, custo: 26.59, preco: 47.06, taxas: 11.06, lucro: 9.41 }],
]) {
  const x = C.precoVenda({ ganho: 2000, fixos: 400, horas: 100, ...v });
  for (const [k, y] of Object.entries(espera)) exato(x[k], y, 'planilha, ' + nome + ', ' + k);
}
// aba Margem x acréscimo: custo de 10 e 30%
const dez = { materiais: 10, rende: 1, horas: 1, margem: 30 };
exato(C.precoVenda(dez).preco, 14.29, 'margem de 30%'); exato(C.precoVenda(dez).somado, 13, 'acrescimo de 30%'); exato(C.precoVenda(dez).lucroSomado, 3, 'lucro do acrescimo');
exato(C.precoVenda({ ...dez, margem: 50 }).preco, 20, 'preco redondo nao ganha 1 centavo');
exato(pagina('calculadora-de-preco')[0], 12.5, 'pagina preco: bolo de pote da planilha');

// feriado trabalhado, contas feitas à mão: salário ÷ 30 x 2 por feriado sem folga
for (const [v, dia, emDobro, extra, total] of [
  [{ sal: 3000, feriados: 1 }, 100, 1, 200, 3200],
  [{ sal: 1743, feriados: 1 }, 58.1, 1, 116.2, 1859.2], // o dia do mínimo de 2027 confere com o Decreto 13.219
  [{ sal: 2000, feriados: 3, folgas: 1 }, 66.67, 2, 266.67, 2266.67], // arredonda só no fim: 4 x 66,67 daria 266,68
  [{ sal: 3000, feriados: 2, folgas: 2 }, 100, 0, 0, 3000],
  [{ sal: 3000, feriados: 2, doze: true }, 100, 0, 0, 3000],
]) {
  const x = C.feriadoTrabalhado(v), caso = 'feriado ' + JSON.stringify(v);
  exato(x.dia, dia, caso + ' dia'); exato(x.emDobro, emDobro, caso + ' em dobro'); exato(x.extra, extra, caso + ' extra'); exato(x.total, total, caso + ' total');
}
exato(pagina('feriado-trabalhado')[0], 140, 'pagina feriado: exemplo do texto'); exato(pagina('feriado-trabalhado')[4], 2240, 'pagina feriado total');
exato(pagina('feriado-trabalhado', { folgas: 1 })[0], 0, 'pagina feriado com folga'); exato(pagina('feriado-trabalhado', { escala: '12x36' })[0], 0, 'pagina feriado 12x36');
exato(C.horaExtra(2100, 210, 0, 8.4).extra100, 168, 'feriado pago por hora, exemplo do texto');

// cada erro de cálculo aponta um campo que existe na página
for (const [nome, v, campo] of [
  ['dsr-horas-extras', { regra: 'antiga', uteis: 0 }, 'uteis'], ['dsr-horas-extras', { regra: 'antiga', uteis: 28, descansos: 5 }, 'uteis'],
  ['aviso-previo', { sal: 0, admissao: '2024-01-10', comunicacao: '2026-01-10' }, 'sal'], ['aviso-previo', { admissao: '2026-01-10', comunicacao: '2024-01-10' }, 'comunicacao'],
  ['fgts', { sal: 0 }, 'sal'], ['fgts', { meses: 0 }, 'meses'], ['fgts', { saldo: 0, saques: 9999999 }, 'saques'],
  ['rescisao', { admissao: '2026-01-10', saida: '2024-01-10' }, 'saida'],
  ['seguro-desemprego', { media: 0 }, 'media'], ['seguro-desemprego', { pedido: '1', carencia: 19 }, 'carencia'], ['seguro-desemprego', { pedido: '1', carencia: 12, meses36: 37 }, 'meses36'],
  ['seguro-desemprego', { pedido: '1', carencia: 12, meses36: 11 }, 'meses36'], ['seguro-desemprego', { pedido: '2', carencia: 9, meses36: 12, intervalo: 0 }, 'intervalo'],
  ['pis-2027', { media: 0 }, 'media'], ['primeiro-emprego', { sal: 0 }, 'sal'], ['primeiro-emprego', { meses: 25 }, 'meses'],
  ['clt-x-pj', { sal: 0 }, 'sal'], ['clt-x-pj', { pj: 0 }, 'pj'], ['clt-x-pj', { pj: 60001 }, 'pj'], ['clt-x-pj', { pj: 9167, regime: 'mei' }, 'pj'],
  ['consignado-clt', { sal: 0 }, 'sal'], ['consignado-clt', { faltas: 3000.01 }, 'faltas'], ['consignado-clt', { base: 5000, pct: 36, saldo: 100 }, 'pct'],
  ['feriado-trabalhado', { sal: 0 }, 'sal'], ['feriado-trabalhado', { feriados: 0 }, 'feriados'], ['feriado-trabalhado', { folgas: 2 }, 'folgas'],
  ['calculadora-de-preco', { rende: 0 }, 'rende'], ['calculadora-de-preco', { horas: 0 }, 'horas'], ['calculadora-de-preco', { taxa: 75 }, 'margem'],
]) {
  let e = {};
  try { pagina(nome, v); } catch (err) { e = err; }
  exato(e.campo, campo, 'campo do erro em ' + nome + ' ' + JSON.stringify(v));
  exato(require('./pages/' + nome).campos.some((c) => c.nome === campo), true, nome + ' tem o campo ' + campo);
}
// erro novo tem de dizer o campo: use erro('campo', 'texto') em calc.js e CLT.erro nas páginas
for (const f of ['assets/calc.js', ...require('fs').readdirSync(__dirname + '/pages').map((x) => 'pages/' + x)]) {
  exato(/throw new Error/.test(require('fs').readFileSync(__dirname + '/' + f, 'utf8')), false, f + ' lança erro sem campo');
}

// leitura dos números digitados: usa a função ler() do próprio app.js, que só roda no navegador
const fonteLer = require('fs').readFileSync(require('path').join(__dirname, 'assets/app.js'), 'utf8').match(/^  function ler\(texto\) \{[\s\S]*?^  \}/m);
if (!fonteLer) { console.error('FALHOU: function ler(texto) não encontrada em assets/app.js'); process.exitCode = 1; } else {
  const ler = new Function(fonteLer[0] + '; return ler;')();
  for (const [texto, n] of [
    ['3.500,00', 3500], ['3.500', 3500], ['3500', 3500], ['3500,5', 3500.5], ['3500,', 3500], ['3500.5', 3500.5], ['3500.50', 3500.5],
    ['1.234.567,89', 1234567.89], ['R$ 3.500,00', 3500], [' 3500 ', 3500], ['0,5', 0.5], ['0', 0], ['', 0], ['   ', 0],
    ['abc', NaN], ['3,500.00', NaN], ['3.50.0', NaN], ['35.00,00', NaN], ['0.500', NaN], ['1,2,3', NaN], ['-100', NaN], ['1e3', NaN], [',5', NaN],
  ]) if (!Object.is(ler(texto), n)) { console.error('FALHOU leitura de', JSON.stringify(texto), ler(texto), '!=', n); process.exitCode = 1; }
  // valor inicial aparece com vírgula no campo e tem de ser lido igual
  for (const p of require('fs').readdirSync(__dirname + '/pages')) for (const c of require('./pages/' + p).campos || []) {
    if (typeof c.valor === 'number') exato(ler(String(c.valor).replace('.', ',')), c.valor, p + ' valor inicial de ' + c.nome);
  }
}

if (!process.exitCode) console.log('OK: todos os testes passaram');
