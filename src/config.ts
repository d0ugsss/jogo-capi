// Tudo o que é ajustável no jogo fica aqui.

export const APP = {
  nome: 'Capi Enfermagem',
  /** Como a Capi chama a jogadora. */
  tratamento: 'Enfermeira',
  nomePadrao: 'Tata',
  /** Mensagem pessoal opcional exibida ao subir de nível, por id do nível (A, B, C...). */
  mensagensNivel: {} as Record<string, string>,
};

/** Pontos por acerto e perda por erro, por dificuldade (perde o mesmo que ganharia). */
export const PONTOS = {
  1: { acerto: 10, erro: 10 },
  2: { acerto: 15, erro: 15 },
  3: { acerto: 20, erro: 20 },
  caso: { acerto: 20, erro: 20 },
} as const;

export const BONUS = {
  /** A cada N acertos seguidos ganha `comboPontos`. */
  comboCada: 5,
  comboPontos: 10,
  sessaoPerfeita: 20,
  casoPerfeito: 20,
};

export interface Nivel {
  id: string;
  nome: string;
  meta: number;
  /** Porcentagem de questões ★, ★★ e ★★★. */
  mix: [number, number, number];
}

export const NIVEIS: Nivel[] = [
  { id: 'A', nome: 'Primeiro plantão', meta: 150, mix: [45, 45, 10] },
  { id: 'B', nome: 'Plantonista', meta: 250, mix: [30, 50, 20] },
  { id: 'C', nome: 'Assistencial', meta: 350, mix: [20, 50, 30] },
  { id: 'D', nome: 'Referência', meta: 500, mix: [15, 45, 40] },
  { id: 'E', nome: 'Preceptora', meta: 650, mix: [10, 40, 50] },
  { id: 'F', nome: 'Supervisora', meta: 800, mix: [5, 40, 55] },
  { id: 'G', nome: 'Especialista', meta: 1000, mix: [0, 35, 65] },
  { id: 'H', nome: 'Mestre', meta: 1000, mix: [0, 30, 70] },
];

/** Níveis depois do H: Mestre 1, Mestre 2... */
export const NIVEL_MESTRE = { meta: 1000, mix: [0, 30, 70] as [number, number, number] };

export function nivelInfo(idx: number): Nivel & { idx: number; rotulo: string } {
  if (idx < NIVEIS.length) {
    const n = NIVEIS[idx];
    return { ...n, idx, rotulo: `Nível ${n.id}` };
  }
  const k = idx - NIVEIS.length + 1;
  return { id: `M${k}`, nome: `Mestre ${k}`, meta: NIVEL_MESTRE.meta, mix: NIVEL_MESTRE.mix, idx, rotulo: `Mestre ${k}` };
}

export const SESSAO = {
  tamanho: 10,
  revisoesPorSessao: 2,
  /** Dias até a questão errada voltar, por etapa da revisão. */
  intervalosRevisao: [1, 3, 7, 14],
  /** Acertos seguidos para sair da fila de revisão. */
  acertosParaSair: 2,
  /** Dias sem repetir a mesma questão (fora da revisão). */
  semRepetirDias: 7,
  /** Chance de entrar um caso clínico numa sessão mista, quando disponível. */
  chanceCaso: 0.25,
};

export const OFENSIVA = { folgasPorSemana: 1 };

export type IdModo = 'relampago' | 'critico' | 'simulado';

export interface ModoJogo {
  id: IdModo;
  nome: string;
  descricao: string;
  /** Índice do nível que libera o modo (0 = A). */
  nivel: number;
}

export const MODOS: ModoJogo[] = [
  { id: 'relampago', nome: 'Relâmpago', descricao: '60 segundos para acertar o máximo', nivel: 1 },
  { id: 'critico', nome: 'Plantão Crítico', descricao: 'Questões difíceis contra o relógio', nivel: 2 },
  { id: 'simulado', nome: 'Simulado', descricao: '20 questões, correção no final', nivel: 4 },
];

export const RELAMPAGO = {
  /** Tempo total do modo, em segundos. */
  segundos: 60,
  /** Quantas questões são sorteadas (ela dificilmente passa disso em 60 s). */
  questoes: 40,
};

export const CRITICO = {
  questoes: 10,
  mix: [0, 35, 65] as [number, number, number],
  /** Segundos por questão, pelo formato. */
  tempo: { mc: 25, tf: 15, cloze: 20, triage: 20, calc: 60, order: 45, match: 45 } as Record<string, number>,
  /** Bônus por terminar com 8 ou mais acertos. */
  bonusSobreviveu: 30,
};

export const SIMULADO = { questoes: 20 };
