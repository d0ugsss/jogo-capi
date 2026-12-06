import { CRITICO, RELAMPAGO, SESSAO, SIMULADO, nivelInfo } from '../config';
import { TEMAS } from '../data/catalogo';
import type { CasoClinico, Gerador, ItemSessao, Questao } from '../types';
import { revisoesPendentes, type Progresso } from './progresso';

export interface Banco {
  questoes: Questao[];
  casos: CasoClinico[];
  geradores: Gerador[];
}

export interface OpcoesSessao {
  /** Temas escolhidos; vazio = todos os temas abertos (botão Continuar). */
  temas?: string[];
  modo: 'normal' | 'revisao' | 'relampago' | 'critico' | 'simulado';
}

/** Formatos que dá para responder com um toque (usados no Relâmpago). */
const TIPOS_RAPIDOS = new Set(['mc', 'tf', 'cloze', 'triage']);

interface Regras {
  tamanho: number;
  mix: [number, number, number];
  revisoes: number;
  casos: boolean;
  tipos?: Set<string>;
  geradores: boolean;
}

function regras(p: Progresso, op: OpcoesSessao): Regras {
  const mix = nivelInfo(p.nivelIdx).mix;
  switch (op.modo) {
    case 'relampago':
      return { tamanho: RELAMPAGO.questoes, mix: [55, 40, 5], revisoes: 0, casos: false, tipos: TIPOS_RAPIDOS, geradores: false };
    case 'critico':
      return { tamanho: CRITICO.questoes, mix: CRITICO.mix, revisoes: 0, casos: false, geradores: true };
    case 'simulado':
      return { tamanho: SIMULADO.questoes, mix, revisoes: 0, casos: false, geradores: true };
    default:
      return { tamanho: SESSAO.tamanho, mix, revisoes: SESSAO.revisoesPorSessao, casos: true, geradores: true };
  }
}

export function temasAbertos(p: Progresso): string[] {
  return TEMAS.filter((t) => t.nivel <= p.nivelIdx).map((t) => t.id);
}

export function contarConteudo(banco: Banco, tema: string): number {
  return (
    banco.questoes.filter((q) => q.tema === tema).length +
    banco.casos.filter((c) => c.tema === tema).length +
    banco.geradores.filter((g) => g.tema === tema).length
  );
}

/** Recria um item a partir da chave guardada na revisão. */
export function itemDaChave(banco: Banco, chave: string, rnd: () => number): ItemSessao | null {
  if (chave.startsWith('gen:')) {
    const g = banco.geradores.find((x) => 'gen:' + x.id === chave);
    return g ? { q: g.gerar(rnd), chave } : null;
  }
  if (chave.startsWith('caso:')) {
    const [, id, etapa] = chave.split(':');
    const c = banco.casos.find((x) => x.id === id);
    const i = Number(etapa);
    if (!c || !c.etapas[i]) return null;
    return { q: c.etapas[i], chave, caso: { id: c.id, titulo: c.titulo, contexto: c.contexto, etapa: i, total: c.etapas.length } };
  }
  const q = banco.questoes.find((x) => x.id === chave);
  return q ? { q, chave } : null;
}

function itensDoCaso(c: CasoClinico): ItemSessao[] {
  return c.etapas.map((q, i) => ({
    q,
    chave: `caso:${c.id}:${i}`,
    caso: { id: c.id, titulo: c.titulo, contexto: c.contexto, etapa: i, total: c.etapas.length },
  }));
}

function sortearPeso<T>(itens: T[], peso: (x: T) => number, rnd: () => number): T | undefined {
  const pesos = itens.map(peso);
  const total = pesos.reduce((a, b) => a + b, 0);
  if (total <= 0) return undefined;
  let r = rnd() * total;
  for (let i = 0; i < itens.length; i++) {
    r -= pesos[i];
    if (r <= 0) return itens[i];
  }
  return itens[itens.length - 1];
}

function embaralhar<T>(a: T[], rnd: () => number): T[] {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

export function montarSessao(p: Progresso, banco: Banco, op: OpcoesSessao, rnd: () => number = Math.random): ItemSessao[] {
  const abertos = new Set(temasAbertos(p));
  const temas = new Set(op.temas?.length ? op.temas.filter((t) => abertos.has(t)) : abertos);
  const rg = regras(p, op);
  const tamanho = rg.tamanho;
  const usados = new Set<string>();

  // 1. Revisões que venceram.
  const devidas = revisoesPendentes(p, temas);
  const limiteRev = op.modo === 'revisao' ? tamanho : rg.revisoes;
  const revisoes: ItemSessao[] = [];
  for (const chave of devidas) {
    if (revisoes.length >= limiteRev) break;
    const it = itemDaChave(banco, chave, rnd);
    if (it) {
      revisoes.push({ ...it, revisao: true });
      usados.add(chave);
    }
  }
  if (op.modo === 'revisao') return embaralhar(revisoes, rnd);

  // 2. Peso por tema: no modo misto, temas com mais erro aparecem mais.
  const pesoTema = (tema: string) => {
    if (op.temas?.length) return 1;
    const s = p.porTema[tema];
    const erro = s && s.r >= 5 ? (s.r - s.a) / s.r : 0.3;
    return 1 + 2 * erro;
  };
  const agora = Date.now();
  const janela = SESSAO.semRepetirDias * 864e5;
  const recente = (chave: string) => agora - (p.vistas[chave] ?? 0) < janela;

  const questoes = banco.questoes.filter((q) => temas.has(q.tema) && (!rg.tipos || rg.tipos.has(q.tipo)));
  const geradores = rg.geradores ? banco.geradores.filter((g) => temas.has(g.tema) && g.nivelMin <= p.nivelIdx) : [];
  const casos = rg.casos ? banco.casos.filter((c) => temas.has(c.tema)) : [];
  const usosGerador: Record<string, number> = {};

  const novos: ItemSessao[] = [];
  let blocoCaso: ItemSessao[] = [];
  const vagas = () => tamanho - revisoes.length - novos.length - blocoCaso.length;

  // 3. Caso clínico: sempre que o tema escolhido for de casos; às vezes no modo misto.
  const soCasos = casos.length > 0 && questoes.length === 0 && geradores.length === 0;
  if (casos.length && (soCasos || rnd() < SESSAO.chanceCaso)) {
    const frescos = casos.filter((c) => !recente(`caso:${c.id}:0`));
    const c = sortearPeso(frescos.length ? frescos : casos, () => 1, rnd);
    if (c && c.etapas.length <= vagas()) {
      blocoCaso = itensDoCaso(c);
      blocoCaso.forEach((it) => usados.add(it.chave));
    }
  }

  // 4. Preenche as vagas sorteando a dificuldade pela mistura do nível.
  let tentativas = 0;
  while (vagas() > 0 && tentativas++ < 200) {
    if (soCasos) {
      const resto = casos.filter((c) => !usados.has(`caso:${c.id}:0`) && c.etapas.length <= vagas());
      const c = sortearPeso(resto, () => 1, rnd);
      if (!c) break;
      const its = itensDoCaso(c);
      its.forEach((it) => usados.add(it.chave));
      blocoCaso = blocoCaso.concat(its);
      continue;
    }
    const difsDisponiveis = ([1, 2, 3] as const).filter(
      (d) => questoes.some((q) => q.dif === d && !usados.has(q.id)) || geradores.some((g) => g.dif === d && (usosGerador[g.id] ?? 0) < 2),
    );
    if (!difsDisponiveis.length) break;
    const pesoDif = (d: 1 | 2 | 3) => rg.mix[d - 1] || 0.5;
    const d = sortearPeso(difsDisponiveis, pesoDif, rnd)!;

    type Cand = { tipo: 'q'; q: Questao } | { tipo: 'g'; g: Gerador };
    const cands: Cand[] = [
      ...questoes.filter((q) => q.dif === d && !usados.has(q.id)).map((q) => ({ tipo: 'q' as const, q })),
      ...geradores.filter((g) => g.dif === d && (usosGerador[g.id] ?? 0) < 2).map((g) => ({ tipo: 'g' as const, g })),
    ];
    const escolhido = sortearPeso(
      cands,
      (c) => (c.tipo === 'q' ? (recente(c.q.id) ? 0.03 : 1) * pesoTema(c.q.tema) : 0.8 * pesoTema(c.g.tema)),
      rnd,
    );
    if (!escolhido) break;
    if (escolhido.tipo === 'q') {
      usados.add(escolhido.q.id);
      novos.push({ q: escolhido.q, chave: escolhido.q.id });
    } else {
      usosGerador[escolhido.g.id] = (usosGerador[escolhido.g.id] ?? 0) + 1;
      novos.push({ q: escolhido.g.gerar(rnd), chave: 'gen:' + escolhido.g.id });
    }
  }

  // 5. Ordem: mistura revisões e novas; o caso entra inteiro numa posição sorteada.
  const soltos = embaralhar([...novos, ...revisoes], rnd);
  const pos = Math.floor(rnd() * (soltos.length + 1));
  return [...soltos.slice(0, pos), ...blocoCaso, ...soltos.slice(pos)];
}
