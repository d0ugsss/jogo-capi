import type { Dif, Gerador, QCalculo, QMultipla } from '../../types';
import { formatarNumero as f } from '../../engine/corrigir';

type R = () => number;
const pick = <T,>(r: R, a: readonly T[]): T => a[Math.floor(r() * a.length)];
const int = (r: R, a: number, b: number) => a + Math.floor(r() * (b - a + 1));
const embaralhar = <T,>(r: R, a: T[]): T[] => {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};

/**
 * Resultado que pode precisar de arredondamento para inteiro:
 * aceita o valor exato e os dois inteiros vizinhos (arredondar para cima ou para baixo).
 */
function inteiroArredondado(
  base: Omit<QCalculo, 'tipo' | 'resposta' | 'tolerancia' | 'mostrar' | 'explica'>,
  exato: number,
  conta: string,
): QCalculo {
  const inteiro = Math.abs(exato - Math.round(exato)) < 1e-9;
  const arred = Math.round(exato);
  return {
    ...base,
    tipo: 'calc',
    resposta: exato,
    tolerancia: inteiro ? 0 : 0.999,
    mostrar: `${inteiro ? '' : '≈ '}${f(arred)} ${base.unidade}`,
    explica: inteiro ? `${conta} = ${f(exato)} ${base.unidade}.` : `${conta} ≈ ${f(exato)}, arredonda para ${f(arred)} ${base.unidade}.`,
  };
}

const FONTE_CALC = 'Cálculo de medicação: 1 mL = 20 gotas = 60 microgotas (padrão dos equipos no Brasil).';

function mc(base: { id: string; tema: string; dif: Dif; fonte: string; explica: string; enunciado: string }, certa: string, erradas: string[], r: R): QMultipla {
  const opcoes = embaralhar(r, [certa, ...erradas.filter((x) => x !== certa).slice(0, 3)]);
  return { ...base, tipo: 'mc', opcoes, correta: opcoes.indexOf(certa) };
}

export const GERADORES: Gerador[] = [
  {
    id: 'gotejamento-macro',
    tema: 'calculo',
    dif: 2,
    nivelMin: 0,
    gerar: (r) => {
      const v = pick(r, [250, 500, 500, 1000, 1000, 1500, 2000]);
      const t = pick(r, [4, 6, 8, 8, 12, 12, 24]);
      return inteiroArredondado(
        {
          id: 'gen:gotejamento-macro',
          tema: 'calculo',
          dif: 2,
          fonte: FONTE_CALC,
          enunciado: `Prescrição: ${f(v)} mL de SF 0,9% para correr em ${t} horas, em equipo de macrogotas. Quantas gotas por minuto?`,
          unidade: 'gotas/min',
        },
        v / (t * 3),
        `Gotas/min = volume ÷ (horas × 3) = ${f(v)} ÷ (${t} × 3) = ${f(v)} ÷ ${t * 3}`,
      );
    },
  },
  {
    id: 'gotejamento-micro',
    tema: 'calculo',
    dif: 1,
    nivelMin: 0,
    gerar: (r) => {
      const v = pick(r, [100, 120, 240, 250, 500, 500, 1000]);
      const t = pick(r, [2, 4, 6, 8, 12, 24]);
      return inteiroArredondado(
        {
          id: 'gen:gotejamento-micro',
          tema: 'calculo',
          dif: 1,
          fonte: FONTE_CALC,
          enunciado: `Correr ${f(v)} mL em ${t} horas com equipo de microgotas. Quantas microgotas por minuto?`,
          unidade: 'microgotas/min',
        },
        v / t,
        `Microgotas/min = volume ÷ horas = ${f(v)} ÷ ${t}`,
      );
    },
  },
  {
    id: 'gotejamento-minutos',
    tema: 'calculo',
    dif: 2,
    nivelMin: 1,
    gerar: (r) => {
      const v = pick(r, [50, 100, 100, 150, 200, 250]);
      const m = pick(r, [20, 30, 30, 40, 60]);
      return inteiroArredondado(
        {
          id: 'gen:gotejamento-minutos',
          tema: 'calculo',
          dif: 2,
          fonte: FONTE_CALC,
          enunciado: `Um antibiótico diluído em ${v} mL deve correr em ${m} minutos, em equipo de macrogotas. Quantas gotas por minuto?`,
          unidade: 'gotas/min',
        },
        (v * 20) / m,
        `Com tempo em minutos: gotas/min = volume × 20 ÷ minutos = ${v} × 20 ÷ ${m} = ${f(v * 20)} ÷ ${m}`,
      );
    },
  },
  {
    id: 'bomba-infusao',
    tema: 'calculo',
    dif: 1,
    nivelMin: 2,
    gerar: (r) => {
      const v = pick(r, [100, 250, 500, 500, 1000, 1000]);
      const t = pick(r, [2, 4, 6, 8, 12, 24]);
      const exato = v / t;
      const uma = Math.round(exato * 10) / 10;
      return {
        id: 'gen:bomba-infusao',
        tema: 'calculo',
        dif: 1,
        tipo: 'calc',
        fonte: 'Bomba de infusão: vazão em mL/h = volume (mL) ÷ tempo (h).',
        enunciado: `Infundir ${f(v)} mL em ${t} horas na bomba de infusão. Qual a vazão em mL/h?`,
        unidade: 'mL/h',
        resposta: exato,
        tolerancia: 0.5,
        mostrar: `${Number.isInteger(exato) ? '' : '≈ '}${f(uma)} mL/h`,
        explica: `mL/h = volume ÷ horas = ${f(v)} ÷ ${t} = ${f(exato)} mL/h.`,
      };
    },
  },
  {
    id: 'regra-de-tres',
    tema: 'calculo',
    dif: 1,
    nivelMin: 0,
    gerar: (r) => {
      // Escolhe apresentação e volume final "redondos".
      for (;;) {
        const c = pick(r, [10, 20, 25, 40, 50, 80, 100, 200, 250, 500]);
        const va = pick(r, [1, 2, 2, 5, 10]);
        const vol = pick(r, [0.25, 0.5, 0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8]);
        if (vol >= va) continue;
        const d = (c * vol) / va;
        if (!Number.isInteger(d * 2) || d < 1) continue;
        return {
          id: 'gen:regra-de-tres',
          tema: 'calculo',
          dif: 1,
          tipo: 'calc',
          fonte: 'Regra de três simples.',
          enunciado: `Uma ampola contém ${f(c)} mg em ${va} mL. Foram prescritos ${f(d)} mg. Quantos mL aspirar?`,
          unidade: 'mL',
          resposta: vol,
          tolerancia: 0.01,
          explica: `${f(c)} mg estão em ${va} mL; ${f(d)} mg estão em x. x = ${f(d)} × ${va} ÷ ${f(c)} = ${f(vol)} mL.`,
        };
      }
    },
  },
  {
    id: 'conversao',
    tema: 'calculo',
    dif: 1,
    nivelMin: 0,
    gerar: (r) => {
      const tipo = int(r, 0, 4);
      const base = { id: 'gen:conversao', tema: 'calculo', dif: 1 as Dif, tipo: 'calc' as const, fonte: '1 g = 1.000 mg; 1 mg = 1.000 mcg; 1 L = 1.000 mL.' };
      if (tipo === 0) {
        const g = pick(r, [0.1, 0.25, 0.5, 1, 1.5, 2]);
        return { ...base, enunciado: `${f(g)} g equivalem a quantos mg?`, unidade: 'mg', resposta: g * 1000, explica: `Multiplica por 1.000: ${f(g)} × 1.000 = ${f(g * 1000)} mg.` };
      }
      if (tipo === 1) {
        const mg = pick(r, [50, 125, 250, 500, 750, 1500]);
        return { ...base, enunciado: `${f(mg)} mg equivalem a quantos gramas?`, unidade: 'g', resposta: mg / 1000, tolerancia: 0.0001, explica: `Divide por 1.000: ${f(mg)} ÷ 1.000 = ${f(mg / 1000)} g.` };
      }
      if (tipo === 2) {
        const mg = pick(r, [0.1, 0.25, 0.5, 1, 2]);
        return { ...base, enunciado: `${f(mg)} mg equivalem a quantos microgramas (mcg)?`, unidade: 'mcg', resposta: mg * 1000, explica: `Multiplica por 1.000: ${f(mg)} × 1.000 = ${f(mg * 1000)} mcg.` };
      }
      if (tipo === 3) {
        const mcg = pick(r, [50, 100, 250, 500, 750]);
        return { ...base, enunciado: `${f(mcg)} mcg equivalem a quantos mg?`, unidade: 'mg', resposta: mcg / 1000, tolerancia: 0.0001, explica: `Divide por 1.000: ${f(mcg)} ÷ 1.000 = ${f(mcg / 1000)} mg.` };
      }
      const l = pick(r, [0.25, 0.5, 1.5, 2]);
      return { ...base, enunciado: `${f(l)} litro equivale a quantos mL?`, unidade: 'mL', resposta: l * 1000, explica: `Multiplica por 1.000: ${f(l)} × 1.000 = ${f(l * 1000)} mL.` };
    },
  },
  {
    id: 'insulina',
    tema: 'calculo',
    dif: 2,
    nivelMin: 0,
    gerar: (r) => {
      const ui = int(r, 4, 40);
      return {
        id: 'gen:insulina',
        tema: 'calculo',
        dif: 2,
        tipo: 'calc',
        fonte: 'Insulinas no Brasil: concentração padrão U-100 (100 UI/mL).',
        enunciado: `Prescrição: ${ui} UI de insulina. O frasco é de 100 UI/mL. Quantos mL isso representa?`,
        unidade: 'mL',
        resposta: ui / 100,
        tolerancia: 0.001,
        explica: `100 UI estão em 1 mL; ${ui} UI estão em x. x = ${ui} ÷ 100 = ${f(ui / 100)} mL. Na seringa de insulina, aspira-se direto até a marca de ${ui} UI.`,
      };
    },
  },
  {
    id: 'heparina',
    tema: 'calculo',
    dif: 2,
    nivelMin: 0,
    gerar: (r) => {
      const ui = pick(r, [1000, 2500, 5000, 7500, 10000, 12500]);
      return {
        id: 'gen:heparina',
        tema: 'calculo',
        dif: 2,
        tipo: 'calc',
        fonte: 'Regra de três com unidades internacionais (UI).',
        enunciado: `Um frasco-ampola de heparina tem 25.000 UI em 5 mL. Foram prescritas ${f(ui)} UI. Quantos mL aspirar?`,
        unidade: 'mL',
        resposta: ui / 5000,
        tolerancia: 0.01,
        explica: `25.000 UI ÷ 5 mL = 5.000 UI por mL. ${f(ui)} ÷ 5.000 = ${f(ui / 5000)} mL.`,
      };
    },
  },
  {
    id: 'glicose-gramas',
    tema: 'calculo',
    dif: 2,
    nivelMin: 1,
    gerar: (r) => {
      if (r() < 0.5) {
        const v = pick(r, [250, 500, 1000]);
        const p = pick(r, [5, 10]);
        return {
          id: 'gen:glicose-gramas',
          tema: 'calculo',
          dif: 2,
          tipo: 'calc',
          fonte: 'Solução a P% contém P gramas em cada 100 mL.',
          enunciado: `Quantos gramas de glicose há em ${f(v)} mL de soro glicosado a ${p}%?`,
          unidade: 'g',
          resposta: (v * p) / 100,
          explica: `${p}% = ${p} g em 100 mL. ${f(v)} mL × ${p} ÷ 100 = ${f((v * p) / 100)} g.`,
        };
      }
      const g = pick(r, [5, 10, 15, 20, 25]);
      return {
        id: 'gen:glicose-gramas',
        tema: 'calculo',
        dif: 2,
        tipo: 'calc',
        fonte: 'Solução a P% contém P gramas em cada 100 mL.',
        enunciado: `Quantas ampolas de glicose a 50% de 10 mL são necessárias para obter ${g} g de glicose?`,
        unidade: 'ampolas',
        resposta: g / 5,
        explica: `50% = 50 g em 100 mL, então 10 mL têm 5 g. ${g} ÷ 5 = ${f(g / 5)} ampola(s).`,
      };
    },
  },
  {
    id: 'dose-kg',
    tema: 'calculo',
    dif: 2,
    nivelMin: 1,
    gerar: (r) => {
      const d = pick(r, [5, 10, 15, 20, 25]);
      const p = int(r, 6, 30);
      return {
        id: 'gen:dose-kg',
        tema: 'calculo',
        dif: 2,
        tipo: 'calc',
        fonte: 'Dose por peso: mg/kg × peso (kg).',
        enunciado: `Prescrição de ${d} mg/kg por dose para uma criança de ${p} kg. Quantos mg por dose?`,
        unidade: 'mg',
        resposta: d * p,
        explica: `${d} mg × ${p} kg = ${f(d * p)} mg por dose.`,
      };
    },
  },
  {
    id: 'dose-kg-volume',
    tema: 'calculo',
    dif: 3,
    nivelMin: 2,
    gerar: (r) => {
      for (;;) {
        const d = pick(r, [5, 10, 15, 20]);
        const p = int(r, 8, 25);
        const c = pick(r, [100, 125, 200, 250]);
        const dose = d * p;
        const ml = (dose * 5) / c;
        if (ml > 15 || !Number.isInteger(ml * 10)) continue;
        return {
          id: 'gen:dose-kg-volume',
          tema: 'calculo',
          dif: 3,
          tipo: 'calc',
          fonte: 'Dose por peso e regra de três.',
          enunciado: `Prescrição de ${d} mg/kg para uma criança de ${p} kg. A suspensão tem ${c} mg em 5 mL. Quantos mL por dose?`,
          unidade: 'mL',
          resposta: ml,
          tolerancia: 0.05,
          explica: `Dose: ${d} × ${p} = ${f(dose)} mg. Volume: ${f(dose)} × 5 ÷ ${c} = ${f(ml)} mL.`,
        };
      }
    },
  },
  {
    id: 'reconstituicao',
    tema: 'calculo',
    dif: 3,
    nivelMin: 2,
    gerar: (r) => {
      if (r() < 0.5) {
        const d = pick(r, [1_000_000, 1_500_000, 2_000_000, 2_500_000, 3_000_000, 4_000_000]);
        return {
          id: 'gen:reconstituicao',
          tema: 'calculo',
          dif: 3,
          tipo: 'calc',
          fonte: 'Reconstituição: concentração = quantidade do frasco ÷ volume final.',
          enunciado: `Frasco de penicilina G cristalina com 5.000.000 UI. Após a reconstituição, o volume final é de 10 mL. Foram prescritas ${f(d)} UI. Quantos mL aspirar?`,
          unidade: 'mL',
          resposta: d / 500_000,
          tolerancia: 0.01,
          explica: `5.000.000 UI ÷ 10 mL = 500.000 UI/mL. ${f(d)} ÷ 500.000 = ${f(d / 500_000)} mL.`,
        };
      }
      const g = pick(r, [0.5, 1, 1, 2]);
      const vf = pick(r, [5, 10, 10, 20]);
      const vol = pick(r, [1, 2, 2.5, 3, 4, 5, 7.5]);
      const ml = Math.min(vol, vf);
      const d = (g * 1000 * ml) / vf;
      return {
        id: 'gen:reconstituicao',
        tema: 'calculo',
        dif: 3,
        tipo: 'calc',
        fonte: 'Reconstituição: concentração = quantidade do frasco ÷ volume final.',
        enunciado: `Frasco-ampola com ${f(g)} g de pó, reconstituído para volume final de ${vf} mL. Foram prescritos ${f(d)} mg. Quantos mL aspirar?`,
        unidade: 'mL',
        resposta: ml,
        tolerancia: 0.01,
        explica: `${f(g)} g = ${f(g * 1000)} mg em ${vf} mL = ${f((g * 1000) / vf)} mg/mL. ${f(d)} ÷ ${f((g * 1000) / vf)} = ${f(ml)} mL.`,
      };
    },
  },
  {
    id: 'balanco-hidrico',
    tema: 'calculo',
    dif: 2,
    nivelMin: 1,
    gerar: (r) => {
      const soro = pick(r, [500, 1000, 1500, 2000]);
      const dieta = pick(r, [0, 300, 600, 900]);
      const med = pick(r, [100, 150, 200, 300]);
      const diurese = pick(r, [800, 1200, 1500, 1800, 2200]);
      const dreno = pick(r, [0, 100, 200, 350]);
      const ent = soro + dieta + med;
      const sai = diurese + dreno;
      const bh = ent - sai;
      const fmt = (x: number) => (x > 0 ? `+${f(x)} mL (positivo)` : x < 0 ? `${f(x)} mL (negativo)` : '0 mL (zerado)');
      const erradas = [fmt(-bh || 100), fmt(ent + sai), fmt(bh + (dreno || 200)), fmt(bh - med)];
      return mc(
        {
          id: 'gen:balanco-hidrico',
          tema: 'calculo',
          dif: 2,
          fonte: 'Balanço hídrico = total de entradas − total de saídas.',
          enunciado: `Em 24 h: soro ${f(soro)} mL, dieta ${f(dieta)} mL, medicações ${med} mL. Diurese ${f(diurese)} mL, dreno ${dreno} mL. Qual o balanço hídrico?`,
          explica: `Entradas: ${f(soro)} + ${f(dieta)} + ${med} = ${f(ent)} mL. Saídas: ${f(diurese)} + ${dreno} = ${f(sai)} mL. Balanço: ${f(ent)} − ${f(sai)} = ${f(bh)} mL.`,
        },
        fmt(bh),
        Array.from(new Set(erradas)),
        r,
      );
    },
  },
  {
    id: 'pam',
    tema: 'sinais-vitais',
    dif: 2,
    nivelMin: 0,
    gerar: (r) => {
      let pas = 0;
      let pad = 0;
      do {
        pas = 2 * int(r, 45, 90);
        pad = 2 * int(r, 25, 55);
      } while (pas - pad < 25);
      return inteiroArredondado(
        {
          id: 'gen:pam',
          tema: 'sinais-vitais',
          dif: 2,
          fonte: 'Pressão arterial média: PAM = (PAS + 2 × PAD) ÷ 3.',
          enunciado: `PA de ${pas}/${pad} mmHg. Qual a pressão arterial média (PAM)?`,
          unidade: 'mmHg',
        },
        (pas + 2 * pad) / 3,
        `PAM = (${pas} + 2 × ${pad}) ÷ 3 = ${pas + 2 * pad} ÷ 3`,
      );
    },
  },
  {
    id: 'imc',
    tema: 'sinais-vitais',
    dif: 1,
    nivelMin: 0,
    gerar: (r) => {
      const peso = int(r, 45, 120);
      const alt = int(r, 150, 190) / 100;
      const imc = peso / (alt * alt);
      const um = Math.round(imc * 10) / 10;
      const classe =
        imc < 18.5 ? 'baixo peso' : imc < 25 ? 'eutrofia (peso adequado)' : imc < 30 ? 'sobrepeso' : imc < 35 ? 'obesidade grau I' : imc < 40 ? 'obesidade grau II' : 'obesidade grau III';
      return {
        id: 'gen:imc',
        tema: 'sinais-vitais',
        dif: 1,
        tipo: 'calc',
        fonte: 'IMC = peso (kg) ÷ altura² (m); classificação da OMS para adultos.',
        enunciado: `Adulto com ${peso} kg e ${f(alt)} m. Qual o IMC (com uma casa decimal)?`,
        unidade: 'kg/m²',
        resposta: imc,
        tolerancia: 0.15,
        mostrar: `${f(um)} kg/m²`,
        explica: `IMC = ${peso} ÷ (${f(alt)} × ${f(alt)}) = ${peso} ÷ ${f(Math.round(alt * alt * 10000) / 10000)} ≈ ${f(um)} kg/m², faixa de ${classe}.`,
      };
    },
  },
  {
    id: 'glasgow',
    tema: 'sinais-vitais',
    dif: 2,
    nivelMin: 0,
    gerar: (r) => {
      const ao = int(r, 1, 4);
      const rv = int(r, 1, 5);
      const rm = int(r, 1, 6);
      const AO = ['', 'não abre os olhos', 'abre os olhos só à pressão', 'abre os olhos ao ser chamado', 'abre os olhos espontaneamente'];
      const RV = ['', 'não tem resposta verbal', 'emite apenas sons (gemidos)', 'fala palavras soltas e inapropriadas', 'está confuso', 'está orientado'];
      const RM = ['', 'não tem resposta motora', 'faz extensão anormal', 'faz flexão anormal', 'faz flexão normal (retirada)', 'localiza o estímulo', 'obedece a comandos'];
      return {
        id: 'gen:glasgow',
        tema: 'sinais-vitais',
        dif: 2,
        tipo: 'calc',
        fonte: 'Escala de Coma de Glasgow, atualização de 2014 (Teasdale et al.).',
        enunciado: `Paciente ${AO[ao]}, ${RV[rv]} e ${RM[rm]}. Qual a pontuação na Escala de Coma de Glasgow?`,
        unidade: 'pontos',
        resposta: ao + rv + rm,
        explica: `Abertura ocular ${ao} + resposta verbal ${rv} + resposta motora ${rm} = ${ao + rv + rm}. A escala vai de 3 a 15.`,
      };
    },
  },
  {
    id: 'glasgow-p',
    tema: 'sinais-vitais',
    dif: 3,
    nivelMin: 1,
    gerar: (r) => {
      const ao = int(r, 1, 4);
      const rv = int(r, 1, 5);
      const rm = int(r, 1, 6);
      const pup = int(r, 0, 2);
      const AO = ['', 'não abre os olhos', 'abre os olhos só à pressão', 'abre os olhos ao ser chamado', 'abre os olhos espontaneamente'];
      const RV = ['', 'sem resposta verbal', 'apenas sons', 'palavras inapropriadas', 'confuso', 'orientado'];
      const RM = ['', 'sem resposta motora', 'extensão anormal', 'flexão anormal', 'flexão normal', 'localiza o estímulo', 'obedece a comandos'];
      const PUP = ['as duas pupilas reagem à luz', 'uma pupila não reage à luz', 'nenhuma pupila reage à luz'];
      const ecg = ao + rv + rm;
      return {
        id: 'gen:glasgow-p',
        tema: 'sinais-vitais',
        dif: 3,
        tipo: 'calc',
        fonte: 'Escala de Coma de Glasgow com resposta pupilar (ECG-P), Brennan et al., 2018.',
        enunciado: `Paciente ${AO[ao]}, ${RV[rv]}, ${RM[rm]}; ${PUP[pup]}. Qual a pontuação ECG-P (Glasgow com resposta pupilar)?`,
        unidade: 'pontos',
        resposta: ecg - pup,
        explica: `Glasgow ${ao} + ${rv} + ${rm} = ${ecg}. Pupilas: ${pup} ponto(s) a subtrair (0 = ambas reagem, 1 = uma não reage, 2 = nenhuma reage). ECG-P = ${ecg} − ${pup} = ${ecg - pup}.`,
      };
    },
  },
  {
    id: 'morse',
    tema: 'seguranca-paciente',
    dif: 2,
    nivelMin: 0,
    gerar: (r) => {
      const hist = pick(r, [0, 25]);
      const diag = pick(r, [0, 15]);
      const aux = pick(r, [0, 15, 30]);
      const ev = pick(r, [0, 20]);
      const marcha = pick(r, [0, 10, 20]);
      const mental = pick(r, [0, 15]);
      const t = hist + diag + aux + ev + marcha + mental;
      const txt = [
        hist ? 'caiu há 2 meses' : 'nunca caiu',
        diag ? 'tem mais de um diagnóstico médico' : 'tem um único diagnóstico',
        aux === 0 ? 'não usa apoio para andar' : aux === 15 ? 'anda com andador' : 'se apoia nos móveis para andar',
        ev ? 'está com acesso venoso salinizado' : 'não tem acesso venoso',
        marcha === 0 ? 'tem marcha normal' : marcha === 10 ? 'tem marcha fraca' : 'tem marcha comprometida, cambaleante',
        mental ? 'superestima a própria capacidade' : 'reconhece as próprias limitações',
      ];
      return {
        id: 'gen:morse',
        tema: 'seguranca-paciente',
        dif: 2,
        tipo: 'calc',
        fonte: 'Escala de Quedas de Morse, adaptação brasileira (Urbanetto et al., 2013).',
        enunciado: `Paciente ${txt.join('; ')}. Qual a pontuação na Escala de Morse?`,
        unidade: 'pontos',
        resposta: t,
        explica: `Histórico de quedas ${hist} + diagnóstico secundário ${diag} + auxílio na deambulação ${aux} + terapia endovenosa ${ev} + marcha ${marcha} + estado mental ${mental} = ${t}.`,
      };
    },
  },
  {
    id: 'braden',
    tema: 'feridas-lpp',
    dif: 2,
    nivelMin: 1,
    gerar: (r) => {
      const ps = int(r, 1, 4);
      const um = int(r, 1, 4);
      const at = int(r, 1, 4);
      const mo = int(r, 1, 4);
      const nu = int(r, 1, 4);
      const fr = int(r, 1, 3);
      const PS = ['', 'totalmente limitada', 'muito limitada', 'levemente limitada', 'sem limitação'];
      const UM = ['', 'pele completamente molhada', 'pele muito molhada', 'pele ocasionalmente molhada', 'pele raramente molhada'];
      const AT = ['', 'acamado', 'confinado à cadeira', 'anda ocasionalmente', 'anda frequentemente'];
      const MO = ['', 'totalmente imóvel', 'mobilidade bastante limitada', 'mobilidade levemente limitada', 'sem limitação de mobilidade'];
      const NU = ['', 'nutrição muito pobre', 'nutrição provavelmente inadequada', 'nutrição adequada', 'nutrição excelente'];
      const FR = ['', 'fricção e cisalhamento são um problema', 'problema em potencial de fricção', 'nenhum problema aparente de fricção'];
      const t = ps + um + at + mo + nu + fr;
      return {
        id: 'gen:braden',
        tema: 'feridas-lpp',
        dif: 2,
        tipo: 'calc',
        fonte: 'Escala de Braden, adaptação brasileira (Paranhos e Santos, 1999).',
        enunciado: `Percepção sensorial ${PS[ps]}; ${UM[um]}; ${AT[at]}; ${MO[mo]}; ${NU[nu]}; ${FR[fr]}. Qual o escore de Braden?`,
        unidade: 'pontos',
        resposta: t,
        explica: `${ps} + ${um} + ${at} + ${mo} + ${nu} + ${fr} = ${t}. A escala vai de 6 a 23: quanto menor, maior o risco de lesão por pressão.`,
      };
    },
  },
  {
    id: 'apgar',
    tema: 'neo-pediatria',
    dif: 2,
    nivelMin: 3,
    gerar: (r) => {
      const fc = int(r, 0, 2);
      const re = int(r, 0, 2);
      const to = int(r, 0, 2);
      const ir = int(r, 0, 2);
      const co = int(r, 0, 2);
      const FC = ['frequência cardíaca ausente', 'FC abaixo de 100 bpm', 'FC de 100 bpm ou mais'];
      const RE = ['sem respiração', 'respiração fraca e irregular', 'choro forte'];
      const TO = ['flácido', 'alguma flexão dos membros', 'movimentos ativos'];
      const IR = ['sem resposta a estímulo', 'careta', 'choro ou espirro ao estímulo'];
      const CO = ['cianose ou palidez generalizada', 'corpo rosado e extremidades cianóticas', 'completamente rosado'];
      const t = fc + re + to + ir + co;
      return {
        id: 'gen:apgar',
        tema: 'neo-pediatria',
        dif: 2,
        tipo: 'calc',
        fonte: 'Escala de Apgar (Virginia Apgar, 1953).',
        enunciado: `Recém-nascido no 1º minuto: ${FC[fc]}, ${RE[re]}, ${TO[to]}, ${IR[ir]}, ${CO[co]}. Qual o Apgar?`,
        unidade: 'pontos',
        resposta: t,
        explica: `FC ${fc} + respiração ${re} + tônus ${to} + irritabilidade reflexa ${ir} + cor ${co} = ${t}.`,
      };
    },
  },
  {
    id: 'regra-dos-9',
    tema: 'trauma-queimados',
    dif: 2,
    nivelMin: 2,
    gerar: (r) => {
      const areas: [string, number][] = [
        ['cabeça e pescoço', 9],
        ['membro superior direito inteiro', 9],
        ['membro superior esquerdo inteiro', 9],
        ['tronco anterior', 18],
        ['tronco posterior', 18],
        ['membro inferior direito inteiro', 18],
        ['membro inferior esquerdo inteiro', 18],
        ['períneo', 1],
      ];
      const n = int(r, 2, 3);
      const sel = embaralhar(r, areas).slice(0, n);
      const t = sel.reduce((a, [, v]) => a + v, 0);
      return {
        id: 'gen:regra-dos-9',
        tema: 'trauma-queimados',
        dif: 2,
        tipo: 'calc',
        fonte: 'Regra dos Nove de Wallace para adultos.',
        enunciado: `Adulto com queimadura de 2º grau em: ${sel.map(([a]) => a).join(', ')}. Qual a superfície corporal queimada?`,
        unidade: '%',
        resposta: t,
        explica: `${sel.map(([a, v]) => `${a} ${v}%`).join(' + ')} = ${t}%.`,
      };
    },
  },
  {
    id: 'naegele',
    tema: 'saude-mulher',
    dif: 2,
    nivelMin: 2,
    gerar: (r) => {
      const ano = 2026;
      const mes = int(r, 1, 12);
      const dia = int(r, 1, 21);
      const dum = new Date(ano, mes - 1, dia);
      const dpp = new Date(ano, mes - 1, dia + 7);
      dpp.setMonth(dpp.getMonth() + 9);
      const d = (x: Date) => x.toLocaleDateString('pt-BR');
      const errada1 = new Date(ano, mes - 1, dia - 7);
      errada1.setMonth(errada1.getMonth() + 9);
      const errada2 = new Date(ano, mes - 1, dia + 7);
      errada2.setMonth(errada2.getMonth() + 10);
      const errada3 = new Date(ano, mes - 1, dia + 14);
      errada3.setMonth(errada3.getMonth() + 9);
      return mc(
        {
          id: 'gen:naegele',
          tema: 'saude-mulher',
          dif: 2,
          fonte: 'Regra de Naegele (Ministério da Saúde, Cadernos de Atenção Básica nº 32, pré-natal de baixo risco).',
          enunciado: `A data da última menstruação (DUM) foi ${d(dum)}. Qual a data provável do parto pela regra de Naegele?`,
          explica: `Soma 7 dias ao dia da DUM e 9 meses ao mês (ou subtrai 3 meses e soma 1 ano): ${d(dpp)}.`,
        },
        d(dpp),
        [d(errada1), d(errada2), d(errada3)],
        r,
      );
    },
  },
  {
    id: 'noradrenalina-dose',
    tema: 'uti',
    dif: 3,
    nivelMin: 4,
    gerar: (r) => {
      for (;;) {
        const [mg, ml] = pick(r, [[4, 250], [8, 250], [16, 250]] as const);
        const conc = (mg * 1000) / ml;
        const peso = 5 * int(r, 10, 20);
        const vazao = int(r, 4, 40);
        const dose = (vazao * conc) / 60 / peso;
        if (dose < 0.02 || dose > 1.5) continue;
        const arred = Math.round(dose * 100) / 100;
        return {
          id: 'gen:noradrenalina-dose',
          tema: 'uti',
          dif: 3,
          tipo: 'calc',
          fonte: 'Cálculo de drogas vasoativas: mcg/kg/min = (mL/h × mcg/mL) ÷ 60 ÷ peso.',
          enunciado: `Norepinefrina ${mg} mg em ${ml} mL (${f(conc)} mcg/mL), correndo a ${vazao} mL/h, em paciente de ${peso} kg. Qual a dose em mcg/kg/min? (2 casas decimais)`,
          unidade: 'mcg/kg/min',
          resposta: dose,
          tolerancia: 0.006,
          mostrar: `≈ ${f(arred)} mcg/kg/min`,
          explica: `${vazao} × ${f(conc)} = ${f(vazao * conc)} mcg/h; ÷ 60 = ${f(Math.round((vazao * conc) / 6) / 10)} mcg/min; ÷ ${peso} kg ≈ ${f(arred)} mcg/kg/min.`,
        };
      }
    },
  },
  {
    id: 'noradrenalina-vazao',
    tema: 'uti',
    dif: 3,
    nivelMin: 4,
    gerar: (r) => {
      for (;;) {
        const [mg, ml] = pick(r, [[4, 250], [8, 250]] as const);
        const conc = (mg * 1000) / ml;
        const peso = 5 * int(r, 10, 20);
        const dose = pick(r, [0.05, 0.1, 0.15, 0.2, 0.3]);
        const vazao = (dose * peso * 60) / conc;
        if (!Number.isInteger(vazao * 10)) continue;
        return {
          id: 'gen:noradrenalina-vazao',
          tema: 'uti',
          dif: 3,
          tipo: 'calc',
          fonte: 'Cálculo de drogas vasoativas: mL/h = mcg/kg/min × peso × 60 ÷ concentração (mcg/mL).',
          enunciado: `Prescrição de norepinefrina ${f(dose)} mcg/kg/min para paciente de ${peso} kg. Solução: ${mg} mg em ${ml} mL (${f(conc)} mcg/mL). Qual a vazão na bomba?`,
          unidade: 'mL/h',
          resposta: vazao,
          tolerancia: 0.1,
          explica: `${f(dose)} × ${peso} = ${f(dose * peso)} mcg/min; × 60 = ${f(dose * peso * 60)} mcg/h; ÷ ${f(conc)} = ${f(vazao)} mL/h.`,
        };
      }
    },
  },
  {
    id: 'alteplase-avc',
    tema: 'avc-iam',
    dif: 3,
    nivelMin: 3,
    gerar: (r) => {
      const peso = int(r, 50, 115);
      const teto = peso * 0.9 > 90;
      const total = teto ? 90 : Math.round(peso * 9) / 10;
      const base = {
        id: 'gen:alteplase-avc',
        tema: 'avc-iam',
        dif: 3 as Dif,
        tipo: 'calc' as const,
        unidade: 'mg',
        fonte: 'AHA/ASA, Diretriz para o manejo inicial do AVC isquêmico agudo (2019): alteplase 0,9 mg/kg, máximo 90 mg, 10% em bolus.',
      };
      const conta = teto ? `0,9 × ${peso} = ${f(Math.round(peso * 9) / 10)} mg passaria do teto, então a dose total é 90 mg` : `0,9 × ${peso} = ${f(total)} mg`;
      if (r() < 0.4) {
        const bolus = Math.round(total * 10) / 100;
        return {
          ...base,
          enunciado: `AVC isquêmico, paciente de ${peso} kg. Alteplase 0,9 mg/kg (máximo 90 mg), com 10% em bolus. Quantos mg vão no bolus?`,
          resposta: total / 10,
          tolerancia: 0.06,
          mostrar: `${f(bolus)} mg`,
          explica: `${conta}. Bolus: 10% = ${f(bolus)} mg em 1 minuto; o resto corre em 60 minutos.`,
        };
      }
      return {
        ...base,
        enunciado: `AVC isquêmico, paciente de ${peso} kg. Alteplase 0,9 mg/kg, no máximo 90 mg. Qual a dose total?`,
        resposta: total,
        tolerancia: 0.1,
        explica: `${conta}. 10% vai em bolus e o restante em 60 minutos.`,
      };
    },
  },
];
