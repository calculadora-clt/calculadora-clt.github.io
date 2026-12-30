// Cálculos trabalhistas CLT. Tabelas 2026 (atualizar todo janeiro).
// Fontes: Portaria interministerial INSS 2026; Lei 15.270/2025 (redutor IRRF).
(function (root) {
  // campo = nome do campo da página onde o erro aparece
  const erro = (campo, msg) => Object.assign(new Error(msg), { campo });
  const T = {
    ano: 2026,
    minimos: { 2026: 1621, 2027: 1743 }, // Decretos 12.797/2025 e 13.219/2026; a tabela do INSS abaixo ainda é a de 2026
    inss: [[1621.0, 0.075], [2902.84, 0.09], [4354.27, 0.12], [8475.55, 0.14]],
    irrf: [[2428.8, 0, 0], [2826.65, 0.075, 182.16], [3751.05, 0.15, 394.16], [4664.68, 0.225, 675.49], [Infinity, 0.275, 908.73]],
    // seguro-desemprego: faixas do MTE desde 11/01/2026; trocar quando sair a tabela de 2027 (e os textos em pages/seguro-desemprego.js)
    seguro: { faixa1: 2222.17, faixa2: 3703.99, base: 1777.74, teto: 2518.65 },
    depIR: 189.59,
    simplificado: 607.2,
  };
  const r2 = (x) => Math.round((x + Number.EPSILON) * 100) / 100;

  function inss(base) {
    let t = 0, prev = 0;
    for (const [lim, a] of T.inss) {
      if (base > prev) t += (Math.min(base, lim) - prev) * a;
      prev = lim;
    }
    return r2(t);
  }

  // rend = rendimento tributável bruto; usaSimplificado = false para 13º (tributação exclusiva)
  function irrf(rend, inssV, deps = 0, pensao = 0, usaSimplificado = true) {
    const legal = inssV + deps * T.depIR + pensao;
    const ded = usaSimplificado ? Math.max(legal, T.simplificado) : legal;
    const base = Math.max(0, rend - ded);
    let imp = 0;
    for (const [lim, a, d] of T.irrf) if (base <= lim) { imp = base * a - d; break; }
    imp = Math.max(0, imp);
    let red = 0; // redutor Lei 15.270/2025
    if (rend <= 5000) red = Math.min(312.89, imp);
    else if (rend <= 7350) red = Math.max(0, 978.62 - 0.133145 * rend);
    return r2(Math.max(0, imp - red));
  }

  function salarioLiquido(bruto, deps = 0, outros = 0) {
    const i = inss(bruto), ir = irrf(bruto, i, deps);
    return { bruto: r2(bruto), inss: i, irrf: ir, outros: r2(outros), liquido: r2(bruto - i - ir - outros) };
  }

  function ferias(sal, dias = 30, vender = false, deps = 0) {
    const gozo = vender ? Math.min(dias, 20) : dias;
    const f = (sal / 30) * gozo, terco = f / 3;
    const abono = vender ? (sal / 30) * 10 : 0, tercoAbono = abono / 3; // abono pecuniário: sem INSS/IR
    const i = inss(f + terco), ir = irrf(f + terco, i, deps);
    return {
      ferias: r2(f), terco: r2(terco), abono: r2(abono), tercoAbono: r2(tercoAbono), inss: i, irrf: ir,
      liquido: r2(f + terco + abono + tercoAbono - i - ir),
    };
  }

  function decimoTerceiro(sal, meses = 12, deps = 0) {
    const bruto = (sal / 12) * Math.min(12, Math.max(0, meses));
    const p1 = r2(bruto / 2), i = inss(bruto), ir = irrf(bruto, i, deps, 0, false);
    return { bruto: r2(bruto), parcela1: p1, inss: i, irrf: ir, parcela2: r2(bruto - p1 - i - ir), liquido: r2(bruto - i - ir) };
  }

  function horaExtra(sal, jornada = 210, h50 = 0, h100 = 0) {
    const vh = sal / jornada;
    const v50 = vh * 1.5 * h50, v100 = vh * 2 * h100;
    return { valorHora: r2(vh), extra50: r2(v50), extra100: r2(v100), total: r2(v50 + v100) };
  }

  // mensalista: o salário já paga o descanso; o trabalho sem folga vale mais 2 dias (Lei 605/1949, art. 9º; Súmula 146 do TST)
  // doze = escala 12x36: feriado já pago no salário e compensado (CLT, art. 59-A, parágrafo único)
  function feriadoTrabalhado({ sal, feriados, folgas = 0, doze = false }) {
    if (!(sal > 0)) throw erro('sal', 'Informe o salário');
    if (!(feriados > 0)) throw erro('feriados', 'Informe pelo menos 1 feriado trabalhado');
    if (folgas > feriados) throw erro('folgas', 'As folgas não podem passar dos feriados trabalhados');
    const emDobro = doze ? 0 : feriados - folgas, extra = r2(sal / 30 * 2 * emDobro);
    return { dia: r2(sal / 30), emDobro, extra, total: r2(sal + extra) };
  }

  // regra desde 16/12/2026 (Portaria MTE 2.041/2026, art. 11, § 7º): 1/6 das extras da semana, logo 1/6 do total do mês
  const dsrUmSexto = (extras) => r2(extras / 6);

  // regra até 15/12/2026; extras = valor das horas extras do mês, já com adicional; sábado conta como dia útil
  function dsrHorasExtras(extras, diasUteis, descansos) {
    if (!(diasUteis > 0)) throw erro('uteis', 'Informe pelo menos 1 dia útil');
    if (diasUteis + descansos > 31) throw erro('uteis', 'Dias úteis, domingos e feriados somam mais de 31 dias');
    return r2(extras / diasUteis * descansos);
  }

  // horas = horas no relógio; urbano/doméstico: 20% e hora de 52min30s; rural: 25% e hora de 60min
  function adicionalNoturno(sal, jornada = 210, horas = 0, rural = false, pctConvencao = 0) {
    const pct = Math.max(rural ? 25 : 20, pctConvencao);
    const vh = sal / jornada, horasPagas = rural ? horas : horas * 60 / 52.5;
    return { valorHora: r2(vh), pct, horasPagas: r2(horasPagas), porHora: r2(vh * pct / 100), total: r2(vh * pct / 100 * horasPagas) };
  }

  // ---- rescisão ----
  const D = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)); };
  const addDays = (dt, n) => new Date(dt.getTime() + n * 86400000);
  const addMonths = (dt, n) => {
    const y = dt.getUTCFullYear(), m = dt.getUTCMonth() + n, d = dt.getUTCDate();
    const last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    return new Date(Date.UTC(y, m, Math.min(d, last)));
  };
  const daysIncl = (a, b) => Math.round((b - a) / 86400000) + 1;

  function anosCompletos(adm, fim) {
    let n = 0;
    // Date.UTC leva 29/02 para 01/03 nos anos comuns (Código Civil, art. 132, § 3º)
    while (new Date(Date.UTC(adm.getUTCFullYear() + n + 1, adm.getUTCMonth(), adm.getUTCDate())) <= addDays(fim, 1)) n++;
    return n;
  }
  // meses do 13º no ano da data final (mês conta com 15+ dias trabalhados)
  function meses13(adm, fim) {
    let n = 0;
    for (let m = 0; m <= fim.getUTCMonth(); m++) {
      const ini = new Date(Date.UTC(fim.getUTCFullYear(), m, 1));
      const end = new Date(Date.UTC(fim.getUTCFullYear(), m + 1, 0));
      const a = adm > ini ? adm : ini, b = fim < end ? fim : end;
      if (b >= a && daysIncl(a, b) >= 15) n++;
    }
    return n;
  }
  // meses de férias proporcionais desde o último aniversário de admissão
  function mesesFerias(adm, fim) {
    const ini = addMonths(adm, 12 * anosCompletos(adm, fim));
    let n = 0, cur = ini;
    while (addMonths(ini, n + 1) <= addDays(fim, 1)) cur = addMonths(ini, ++n); // sempre a partir de ini: 31/08 não vira dia 30 para sempre
    if (n < 12 && cur <= fim && daysIncl(cur, fim) >= 15) n++;
    return Math.min(n, 12);
  }

  const diasAvisoPrevio = (anos) => Math.min(90, 30 + 3 * anos); // Lei 12.506/2011
  const MULTA_FGTS = { sem_justa: 40, acordo: 20 }, SAQUE_FGTS = { sem_justa: 100, acordo: 80 }; // %

  // tipo: sem_justa | pedido | acordo ; fim = null quando a lei não define a data (acordo) ou não há projeção (pedido não cumprido)
  function avisoPrevio({ sal, admissao, comunicacao, tipo, trabalhado }) {
    const adm = D(admissao), com = D(comunicacao);
    if (!(sal > 0)) throw erro('sal', 'Informe o salário');
    if (com < adm) throw erro('comunicacao', 'A data do aviso está antes da admissão');
    const anos = anosCompletos(adm, com);
    const cheio = tipo === 'pedido' ? 30 : diasAvisoPrevio(anos); // o proporcional só vale a favor do empregado
    const dias = tipo === 'acordo' && !trabalhado ? cheio / 2 : cheio;
    const fim = trabalhado || tipo === 'sem_justa' ? addDays(com, dias).toISOString().slice(0, 10) : null;
    return { anos, dias, fim, valor: r2(sal / 30 * dias) };
  }

  // depósitos sobre os salários e sobre 1/12 de 13º por mês, sem rendimento
  function depositosFgts(sal, meses, pct = 8) {
    const deposito = r2(sal * pct / 100), depSalarios = r2(deposito * meses), dep13 = r2(deposito * meses / 12);
    return { deposito, depSalarios, dep13, base: r2(depSalarios + dep13) };
  }

  // saldoReal = saldo do extrato (0 = estimar, sem rendimento); a multa incide sobre os depósitos, sem descontar saques (Decreto 99.684, art. 9º, § 1º)
  function fgts({ sal, meses, tipo, saldoReal = 0, saques = 0, aniversario = false }) {
    if (!(sal > 0)) throw erro('sal', 'Informe o salário');
    if (!(meses > 0)) throw erro('meses', 'Informe pelo menos 1 mês de trabalho');
    const { deposito, depSalarios, dep13, base: soma } = depositosFgts(sal, meses);
    const estimado = !(saldoReal > 0), base = estimado ? soma : r2(saldoReal + saques);
    if (saques > base) throw erro('saques', 'Os saques passam do total de depósitos estimado. Informe também o saldo do extrato');
    const saldo = r2(base - saques), pctMulta = MULTA_FGTS[tipo] || 0;
    return { deposito, depSalarios, dep13, estimado, base, saldo, pctMulta, multa: r2(base * pctMulta / 100), saque: aniversario ? 0 : r2(saldo * (SAQUE_FGTS[tipo] || 0) / 100) };
  }

  // tipo: sem_justa | pedido | acordo | justa ; aviso: indenizado | trabalhado | nao_cumprido
  function rescisao({ sal, admissao, saida, tipo, aviso = 'indenizado', vencidas = 0, fgts = null, deps = 0 }) {
    const adm = D(admissao), fim = D(saida);
    if (fim < adm) throw erro('saida', 'Data de saída antes da admissão');
    const anos = anosCompletos(adm, fim);
    const diasAviso = diasAvisoPrevio(anos);
    let diasAvisoPago = 0, descontoAviso = 0;
    if (aviso === 'indenizado') {
      if (tipo === 'sem_justa') diasAvisoPago = diasAviso;
      if (tipo === 'acordo') diasAvisoPago = diasAviso / 2; // CLT, art. 484-A, I, a: metade exata
    }
    if (tipo === 'pedido' && aviso === 'nao_cumprido') descontoAviso = sal;
    const proj = addDays(fim, Math.floor(diasAvisoPago)); // aviso indenizado projeta o contrato
    // mês inteiro trabalhado vale 30 dias, inclusive fevereiro; quem entrou no mesmo mês recebe desde a admissão
    const dia1 = new Date(Date.UTC(fim.getUTCFullYear(), fim.getUTCMonth(), 1));
    const mesInteiro = adm <= dia1 && addDays(fim, 1).getUTCDate() === 1;
    const saldoDias = mesInteiro ? 30 : Math.min(30, daysIncl(adm > dia1 ? adm : dia1, fim));
    const saldo = (sal / 30) * saldoDias;
    const avisoV = (sal / 30) * diasAvisoPago;
    const justa = tipo === 'justa';
    // projeção pode cruzar o ano ou o aniversário de admissão
    const fimAno = new Date(Date.UTC(fim.getUTCFullYear(), 11, 31));
    const m13 = justa ? 0 : proj > fimAno ? meses13(adm, fimAno) + meses13(adm, proj) : meses13(adm, proj);
    const d13 = (sal / 12) * m13;
    const mF = justa ? 0 : mesesFerias(adm, proj) + 12 * (anosCompletos(adm, proj) - anos);
    const fProp = (sal / 12) * mF, fVenc = sal * vencidas;
    const tercoF = (fProp + fVenc) / 3;
    const iSaldo = inss(saldo), irSaldo = irrf(saldo, iSaldo, deps);
    const i13 = inss(d13), ir13 = irrf(d13, i13, deps, 0, false);
    const bruto = [saldo, avisoV, d13, fProp, fVenc, tercoF].reduce((t, x) => t + r2(x), 0); // soma igual às linhas mostradas
    const descontos = iSaldo + irSaldo + i13 + ir13 + descontoAviso;
    const saldoFgts = fgts != null ? fgts : depositosFgts(sal, Math.max(1, Math.round(daysIncl(adm, fim) / 30.44))).base;
    const multa = (MULTA_FGTS[tipo] || 0) / 100, saque = (SAQUE_FGTS[tipo] || 0) / 100;
    return {
      anos, diasAviso: diasAvisoPago, saldoDias, saldo: r2(saldo), aviso: r2(avisoV), meses13: m13, decimo: r2(d13),
      mesesFerias: mF, feriasProp: r2(fProp), feriasVenc: r2(fVenc), terco: r2(tercoF),
      inss: r2(iSaldo + i13), irrf: r2(irSaldo + ir13), descontoAviso: r2(descontoAviso),
      bruto: r2(bruto), liquido: r2(Math.max(0, bruto - descontos)),
      fgtsEstimado: fgts == null, saldoFgts: r2(saldoFgts), multaFgts: r2(saldoFgts * multa), saqueFgts: r2(saldoFgts * saque),
      seguroDesemprego: tipo === 'sem_justa',
    };
  }

  // ---- seguro-desemprego (Lei 7.998/1990, LC 150/2015 e Resolução Codefat 957/2022) ----
  // pedido: '1' | '2' | '3' (terceiro em diante) | 'domestico'; intervalo = meses desde a dispensa do último seguro (0 = não informado)
  const CARENCIA = { 1: [12, 18], 2: [9, 12], 3: [6, 6], domestico: [15, 24] }; // [meses exigidos, janela]
  function seguroDesemprego({ media, tipo = 'sem_justa', pedido = '1', carencia, meses36, intervalo = 0, minimo }) {
    const nao = (motivo) => ({ direito: false, motivo });
    const dom = pedido === 'domestico', [exigidos, janela] = CARENCIA[pedido];
    if (tipo !== 'sem_justa') return nao('O seguro-desemprego só é pago a quem foi dispensado sem justa causa, inclusive por rescisão indireta.');
    if (!dom && !(media > 0)) throw erro('media', 'Informe a média dos 3 últimos salários');
    if (carencia > janela) throw erro('carencia', 'Os meses com salário não podem passar de ' + janela + ' neste tipo de pedido');
    if (!dom && meses36 > 36) throw erro('meses36', 'Os meses trabalhados não podem passar de 36');
    if (pedido === '1' && meses36 < carencia) throw erro('meses36', 'Os meses trabalhados nos últimos 36 não podem ser menos que os meses com salário nos últimos 18');
    if ((pedido === '2' || pedido === '3') && !(intervalo > 0)) throw erro('intervalo', 'Informe quantos meses se passaram desde a dispensa do último seguro');
    if (carencia < exigidos) return nao('Faltam meses de trabalho: este pedido exige ' + exigidos + ' nos últimos ' + janela + ' meses, e você informou ' + carencia + '.');
    if (pedido !== '1' && intervalo > 0 && intervalo < 16) return nao('Um novo seguro exige 16 meses desde a dispensa que gerou o último. Se sobraram parcelas daquele pedido, você pode retomar o saldo.');
    if (!dom && meses36 < exigidos) return nao('Sem os empregos já usados em outro pedido, faltam meses de trabalho: são pelo menos ' + exigidos + ' nos últimos 36.');
    const parcelas = dom ? 3 : meses36 >= 24 ? 5 : meses36 >= 12 ? 4 : 3;
    const { faixa1, faixa2, base, teto } = T.seguro;
    const tabela = dom ? minimo : r2(media <= faixa1 ? media * 0.8 : media <= faixa2 ? base + (media - faixa1) * 0.5 : teto);
    const valor = Math.ceil(Math.max(tabela, minimo)); // centavos sobem para o real inteiro (art. 4º, § 4º)
    return { direito: true, parcelas, tabela, piso: tabela < minimo, valor, total: valor * parcelas };
  }

  // ---- MEI (LC 238/2026, art. 2º; LC 123/2006, art. 18-A; LC 214/2025, Anexo XXIII) ----
  // abertura: 0 = antes de 2027; 1 a 12 = mês de 2027. Limites só de 2027: em 2028 o ano passa a R$ 140 mil
  function limiteMei({ fat, abertura = 0, atividade }) {
    // janeiro fica em 110.000: 12 x 9.166,67 passaria do limite do ano em 4 centavos
    const limite = abertura <= 1 ? 110000 : r2(9166.67 * (13 - abertura)), teto = r2(limite * 1.2);
    const das = r2(T.minimos[2027] * 0.05 + 1 + { comercio: 1, servicos: 5, ambos: 6 }[atividade]); // INSS + CBS e IBS + ICMS e ISS
    return { limite, teto, falta: r2(Math.max(0, limite - fat)), excesso: r2(Math.max(0, fat - limite)), situacao: fat <= limite ? 'dentro' : fat <= teto ? 'ate20' : 'acima20', das };
  }

  // ---- abono do PIS/Pasep de 2027, ano-base 2025 (Lei 7.998/1990, art. 9º; EC 135/2024; Resolução Codefat 1.032/2025; calendário do MTE de 09/12/2026) ----
  // em dezembro: trocar limite e calendário pelos do ano seguinte (e os textos em pages/pis-2027.js)
  const PIS = { limite: 2874, datas: ['15/02/2027', '15/03/2027', '15/04/2027', '15/04/2027', '17/05/2027', '17/05/2027', '15/06/2027', '15/06/2027', '15/07/2027', '15/07/2027', '16/08/2027', '16/08/2027'] };
  // meses: 0 (menos de 30 dias no ano) a 12, já com 15 dias ou mais contados como mês; nascimento: 1 a 12
  function abonoPis({ meses, media, nascimento, cadastro5 }) {
    if (!(media > 0)) throw erro('media', 'Informe a média salarial de 2025');
    const faltas = [];
    if (meses < 1) faltas.push('é preciso ter trabalhado pelo menos 30 dias em 2025');
    if (media > PIS.limite) faltas.push('a média salarial de 2025 passa do limite de R$ 2.874,00');
    if (!cadastro5) faltas.push('é preciso ter cadastro no PIS/Pasep há pelo menos 5 anos');
    if (faltas.length) return { direito: false, faltas };
    return { direito: true, valor: Math.ceil(T.minimos[2027] * meses / 12), data: PIS.datas[nascimento - 1] }; // centavos sobem para o real inteiro (art. 9º, § 4º)
  }

  // ---- CLT x PJ, regras do Simples de 2027 (LC 123/2006, art. 18, com os Anexos III e V dados pela LC 214/2025) ----
  // um ano completo de CLT: 11 salários, um mês de férias com 1/3, 13º, FGTS (também sobre o 1/3) e 12 meses de benefícios
  function cltAnual(sal, deps = 0, beneficios = 0) {
    if (!(sal > 0)) throw erro('sal', 'Informe o salário CLT');
    const mes = salarioLiquido(sal, deps).liquido, salarios = r2(11 * mes), fer = ferias(sal, 30, false, deps).liquido;
    const d13 = decimoTerceiro(sal, 12, deps).liquido, dep = r2(depositosFgts(sal, 12).base + sal / 3 * 0.08), ben = r2(12 * beneficios);
    const total = r2(salarios + fer + d13 + dep + ben);
    return { mes, salarios, ferias: fer, decimo: d13, fgts: dep, beneficios: ben, total, porMes: r2(total / 12) };
  }

  // shortcut: só as 3 primeiras faixas do Anexo III; acima de R$ 60 mil por mês entram faixas novas e o imposto sobre lucros altos (Lei 15.270/2025)
  const PJ_MAX = 60000, ANEXO3 = [[180000, 0.06, 0], [360000, 0.112, 9360], [720000, 0.135, 17640]];
  // 12 notas iguais por ano. simples: pró-labore de 28% da nota (Fator R), no mínimo um salário mínimo; o resto é lucro isento
  function pjMensal(valor, { regime = 'simples', custos = 0, deps = 0 } = {}) {
    if (!(valor > 0)) throw erro('pj', 'Informe o valor mensal como PJ');
    if (regime === 'mei') {
      const { situacao, das } = limiteMei({ fat: r2(12 * valor), atividade: 'servicos' });
      if (situacao !== 'dentro') throw erro('pj', 'Esse valor passa do limite do MEI em 2027, de R$ 110.000 por ano. Escolha Simples Nacional em Tipo de empresa');
      return { das, proLabore: 0, inss: 0, irrf: 0, custos: r2(custos), liquido: r2(valor - das - custos) };
    }
    if (valor > PJ_MAX) throw erro('pj', 'Esta calculadora vai até R$ 60.000 por mês como PJ');
    const ano = r2(12 * valor), [, aliq, deduzir] = ANEXO3.find(([lim]) => ano <= lim);
    const das = r2(valor * (ano * aliq - deduzir) / ano), proLabore = r2(Math.max(T.minimos[2027], valor * 0.28));
    const i = r2(Math.min(proLabore, T.inss.at(-1)[0]) * 0.11), ir = irrf(proLabore, i, deps);
    return { das, proLabore, inss: i, irrf: ir, custos: r2(custos), liquido: r2(valor - das - i - ir - custos) };
  }

  // menor valor mensal, em centavos, que deixa como PJ pelo menos `alvo` por mês; null se não houver dentro do limite do regime
  function pjEmpate(alvo, op = {}) {
    let lo = 0, hi = op.regime === 'mei' ? 916666 : PJ_MAX * 100;
    const chega = (c) => pjMensal(c / 100, op).liquido >= alvo;
    if (!chega(hi)) return null;
    while (hi - lo > 1) { const m = Math.floor((lo + hi) / 2); if (chega(m)) hi = m; else lo = m; }
    return hi / 100;
  }

  // ---- consignado CLT, Crédito do Trabalhador (Lei 10.820/2003, art. 1º, § 1º; Portaria MTE 435/2025, arts. 7º e 30; Manual do Empregador 2.1, itens 5.1 e 5.7) ----
  const CONSIG_MAX = 35; // %; os outros 5% da lei são só para cartão consignado
  // centavos sempre para baixo, como nos exemplos do manual (15% de 5.663,33 = 849,49)
  const parteConsig = (base, pct) => Math.floor(Math.round(base * 100) * pct / 100 + 1e-6) / 100;

  // sal = verbas com INSS no mês; outros = descontos obrigatórios que não reduzem o IR (ordem judicial, Fies)
  function margemConsignado({ sal, faltas = 0, pensao = 0, outros = 0, deps = 0 }) {
    if (!(sal > 0)) throw erro('sal', 'Informe o salário');
    if (faltas > sal) throw erro('faltas', 'O desconto de faltas não pode passar do salário');
    const base = sal - faltas, i = inss(base), ir = irrf(base, i, deps, pensao);
    const disponivel = r2(Math.max(0, base - i - ir - pensao - outros));
    return { inss: i, irrf: ir, disponivel, margem: parteConsig(disponivel, CONSIG_MAX) };
  }

  // base = verbas rescisórias já sem INSS, IR, pensão e outros descontos obrigatórios; pct = percentual dado em garantia
  function consignadoRescisao({ base, pct, saldo }) {
    if (pct > CONSIG_MAX) throw erro('pct', 'O percentual em garantia vai até 35%');
    const limite = parteConsig(base, pct), desconto = r2(Math.min(limite, saldo));
    return { limite, desconto, divida: r2(saldo - desconto), recebe: r2(base - desconto) };
  }

  // ---- preço de venda de quem faz e vende: mesma conta e mesmos arredondamentos da aba Preço final da Planilha de Precificação ----
  // materiais e minutos são da receita ou do lote inteiro; taxa e margem em % do preço; horas = horas de produção no mês
  function precoVenda({ materiais, rende, minutos = 0, ganho = 0, fixos = 0, horas, taxa = 0, taxaFixa = 0, margem = 0 }) {
    if (!(rende > 0)) throw erro('rende', 'Informe quantas unidades a receita rende');
    if (!(horas > 0)) throw erro('horas', 'Informe as horas de produção por mês');
    if (taxa + margem >= 100) throw erro('margem', 'Taxa e margem somam 100% ou mais: nenhum preço paga isso. Baixe a margem');
    const h = minutos / 60 / rende, mat = materiais / rende, trabalho = h * ganho / horas, fixo = h * fixos / horas, custo = mat + trabalho + fixo;
    const lucro = (p) => p - r2(p * taxa / 100) - taxaFixa - custo;
    const preco = Math.ceil(Math.round((custo + taxaFixa) / (1 - (taxa + margem) / 100) * 1e6) / 1e4) / 100; // centavo de cima
    const somado = r2(custo * (1 + margem / 100)); // o erro comum: porcentagem somada ao custo
    return { materiais: r2(mat), trabalho: r2(trabalho), fixo: r2(fixo), custo: r2(custo), preco, taxas: r2(r2(preco * taxa / 100) + taxaFixa), lucro: r2(lucro(preco)), somado, lucroSomado: r2(lucro(somado)) };
  }

  const api = { T, erro, inss, irrf, salarioLiquido, ferias, decimoTerceiro, horaExtra, feriadoTrabalhado, dsrUmSexto, dsrHorasExtras, adicionalNoturno, avisoPrevio, depositosFgts, fgts, rescisao, seguroDesemprego, limiteMei, abonoPis, cltAnual, pjMensal, pjEmpate, margemConsignado, consignadoRescisao, precoVenda, meses13, mesesFerias, anosCompletos };
  if (typeof module !== 'undefined') module.exports = api; else root.CLT = api;
})(this);
