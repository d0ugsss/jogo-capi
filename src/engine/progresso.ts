import { BONUS, OFENSIVA, PONTOS, SESSAO, nivelInfo } from '../config';
import type { ItemSessao } from '../types';
import { diasEntre, hoje, semana, somarDias } from './datas';

export interface EntradaRevisao {
  /** Posição em SESSAO.intervalosRevisao. */
  etapa: number;
  /** Data (AAAA-MM-DD) em que a questão volta. */
  proxima: string;
  seguidos: number;
  /** Conta na aba Revisar. Depois de 2 acertos seguidos vira só manutenção (7 e 14 dias). */
  ativa: boolean;
  tema: string;
}

export interface Reporte {
  chave: string;
  texto: string;
  quando: string;
}

export interface Progresso {
  app: 'plantao';
  versao: 1;
  criadoEm: string;
  nome: string;
  nivelIdx: number;
  pontosNivel: number;
  xpTotal: number;
  respondidas: number;
  acertos: number;
  sessoes: number;
  melhorCombo: number;
  ofensiva: { atual: number; recorde: number; ultimoDia: string | null; folgas: { semana: string; usadas: number } };
  metaDiaria: number;
  porTema: Record<string, { r: number; a: number }>;
  /** chave da questão → momento (ms) em que foi vista. */
  vistas: Record<string, number>;
  revisao: Record<string, EntradaRevisao>;
  historico: Record<string, { s: number; r: number; a: number }>;
  reportes: Reporte[];
  config: { som: boolean; vibrar: boolean; musica: boolean };
  /** Melhores marcas dos modos especiais. */
  recordes: { relampago: number; critico: number; simulado: number };
}

const CHAVE = 'plantao:progresso:v1';

export function novoProgresso(nome: string): Progresso {
  return {
    app: 'plantao',
    versao: 1,
    criadoEm: new Date().toISOString(),
    nome: nome.trim(),
    nivelIdx: 0,
    pontosNivel: 0,
    xpTotal: 0,
    respondidas: 0,
    acertos: 0,
    sessoes: 0,
    melhorCombo: 0,
    ofensiva: { atual: 0, recorde: 0, ultimoDia: null, folgas: { semana: '', usadas: 0 } },
    metaDiaria: 1,
    porTema: {},
    vistas: {},
    revisao: {},
    historico: {},
    reportes: [],
    config: { som: true, vibrar: true, musica: true },
    recordes: { relampago: 0, critico: 0, simulado: 0 },
  };
}

function valido(x: unknown): x is Progresso {
  const p = x as Progresso;
  return !!p && p.app === 'plantao' && p.versao === 1 && typeof p.nivelIdx === 'number' && typeof p.pontosNivel === 'number';
}

export function carregar(): Progresso | null {
  try {
    const raw = localStorage.getItem(CHAVE);
    if (!raw) return null;
    const p = JSON.parse(raw);
    return valido(p) ? completar(p) : null;
  } catch {
    return null;
  }
}

export function salvar(p: Progresso): void {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(p));
  } catch {
    /* armazenamento cheio ou bloqueado: o jogo continua na memória */
  }
}

export function apagar(): void {
  try {
    localStorage.removeItem(CHAVE);
  } catch {
    /* sem armazenamento */
  }
}

export function exportar(p: Progresso): string {
  return JSON.stringify({ ...p, exportadoEm: new Date().toISOString() });
}

export function importar(texto: string): Progresso {
  const p = JSON.parse(texto);
  if (!valido(p)) throw new Error('Arquivo não é um progresso do Capi Enfermagem.');
  return completar(p);
}

/** Preenche campos que versões antigas do progresso não tinham. */
function completar(p: Progresso): Progresso {
  const base = novoProgresso(p.nome);
  return { ...base, ...p, config: { ...base.config, ...p.config }, recordes: { ...base.recordes, ...p.recordes } };
}

/** Pede ao navegador para não apagar os dados sozinho. */
export async function pedirPersistencia(): Promise<void> {
  try {
    if (navigator.storage?.persist && !(await navigator.storage.persisted())) await navigator.storage.persist();
  } catch {
    /* sem suporte */
  }
}

export interface ResultadoResposta {
  correta: boolean;
  /** Pontos ganhos (positivo) ou perdidos (negativo) nesta resposta, sem bônus. */
  delta: number;
  bonus: number;
  bonusMotivo?: string;
  /** Índices de níveis alcançados nesta resposta. */
  niveis: number[];
}

/** Soma pontos e sobe de nível na hora, sem carregar sobra (o novo nível começa em 0). */
function ganhar(p: Progresso, pts: number, niveis: number[]): void {
  p.pontosNivel += pts;
  p.xpTotal += pts;
  while (p.pontosNivel >= nivelInfo(p.nivelIdx).meta) {
    p.nivelIdx += 1;
    p.pontosNivel = 0;
    niveis.push(p.nivelIdx);
  }
}

export function ganharBonus(p: Progresso, pts: number): number[] {
  const niveis: number[] = [];
  ganhar(p, pts, niveis);
  return niveis;
}

/** Aplica uma resposta ao progresso (muta `p`). `combo` = acertos seguidos já contando esta resposta. */
export function registrarResposta(p: Progresso, item: ItemSessao, correta: boolean, combo: number): ResultadoResposta {
  const tabela = item.caso ? PONTOS.caso : PONTOS[item.q.dif];
  const niveis: number[] = [];
  let delta: number;
  let bonus = 0;
  let bonusMotivo: string | undefined;

  if (correta) {
    delta = tabela.acerto;
    ganhar(p, delta, niveis);
    if (combo > 0 && combo % BONUS.comboCada === 0) {
      bonus = BONUS.comboPontos;
      bonusMotivo = `Combo x${combo}`;
      ganhar(p, bonus, niveis);
    }
    p.melhorCombo = Math.max(p.melhorCombo, combo);
  } else {
    const antes = p.pontosNivel;
    p.pontosNivel = Math.max(0, p.pontosNivel - tabela.erro);
    delta = p.pontosNivel - antes;
  }

  p.respondidas += 1;
  if (correta) p.acertos += 1;
  const t = (p.porTema[item.q.tema] ??= { r: 0, a: 0 });
  t.r += 1;
  if (correta) t.a += 1;
  p.vistas[item.chave] = Date.now();

  const dia = hoje();
  const h = (p.historico[dia] ??= { s: 0, r: 0, a: 0 });
  h.r += 1;
  if (correta) h.a += 1;

  atualizarRevisao(p, item, correta, dia);
  return { correta, delta, bonus, bonusMotivo, niveis };
}

function atualizarRevisao(p: Progresso, item: ItemSessao, correta: boolean, dia: string): void {
  const r = p.revisao[item.chave];
  const iv = SESSAO.intervalosRevisao;
  if (!correta) {
    p.revisao[item.chave] = { etapa: 0, proxima: somarDias(dia, iv[0]), seguidos: 0, ativa: true, tema: item.q.tema };
    return;
  }
  if (!r) return;
  r.seguidos += 1;
  r.etapa += 1;
  if (r.seguidos >= SESSAO.acertosParaSair) r.ativa = false;
  if (r.etapa >= iv.length) {
    delete p.revisao[item.chave];
  } else {
    r.proxima = somarDias(dia, iv[r.etapa]);
  }
}

/** Fecha uma sessão: ofensiva, meta diária, contagem. Retorna níveis alcançados pelo bônus. */
export function registrarSessao(p: Progresso, perfeita: boolean): { bonus: number; niveis: number[] } {
  const dia = hoje();
  p.sessoes += 1;
  const h = (p.historico[dia] ??= { s: 0, r: 0, a: 0 });
  h.s += 1;

  const o = p.ofensiva;
  if (o.ultimoDia !== dia) {
    if (!o.ultimoDia) {
      o.atual = 1;
    } else {
      const faltas = diasEntre(o.ultimoDia, dia) - 1;
      const sem = semana(dia);
      if (o.folgas.semana !== sem) o.folgas = { semana: sem, usadas: 0 };
      const livres = OFENSIVA.folgasPorSemana - o.folgas.usadas;
      if (faltas <= 0) o.atual += 1;
      else if (faltas <= livres) {
        o.folgas.usadas += faltas;
        o.atual += 1;
      } else o.atual = 1;
    }
    o.ultimoDia = dia;
    o.recorde = Math.max(o.recorde, o.atual);
  }

  // Mantém só os últimos 120 dias de histórico.
  const dias = Object.keys(p.historico).sort();
  for (const d of dias.slice(0, Math.max(0, dias.length - 120))) delete p.historico[d];

  let bonus = 0;
  const niveis: number[] = [];
  if (perfeita) {
    bonus = BONUS.sessaoPerfeita;
    ganhar(p, bonus, niveis);
  }
  return { bonus, niveis };
}

export function sessoesHoje(p: Progresso): number {
  return p.historico[hoje()]?.s ?? 0;
}

/** Ofensiva que aparece na tela: zera se ela já perdeu o prazo (mais faltas do que folgas). */
export function ofensivaVisivel(p: Progresso): { dias: number; feitaHoje: boolean } {
  const o = p.ofensiva;
  if (!o.ultimoDia) return { dias: 0, feitaHoje: false };
  const dia = hoje();
  if (o.ultimoDia === dia) return { dias: o.atual, feitaHoje: true };
  const faltas = diasEntre(o.ultimoDia, dia) - 1;
  const usadas = o.folgas.semana === semana(dia) ? o.folgas.usadas : 0;
  const livres = OFENSIVA.folgasPorSemana - usadas;
  return { dias: faltas <= livres ? o.atual : 0, feitaHoje: false };
}

export function revisoesPendentes(p: Progresso, temas?: Set<string>): string[] {
  const dia = hoje();
  return Object.entries(p.revisao)
    .filter(([, r]) => r.proxima <= dia && (!temas || temas.has(r.tema)))
    .sort((a, b) => Number(b[1].ativa) - Number(a[1].ativa) || a[1].proxima.localeCompare(b[1].proxima))
    .map(([k]) => k);
}

export function revisoesAtivas(p: Progresso): number {
  return Object.values(p.revisao).filter((r) => r.ativa).length;
}
