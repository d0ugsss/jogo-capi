export type Dif = 1 | 2 | 3;
export type CorTriagem = 'vermelho' | 'laranja' | 'amarelo' | 'verde' | 'azul';

interface Base {
  id: string;
  tema: string;
  dif: Dif;
  /** Explicação curta mostrada depois da resposta (2 a 3 linhas). */
  explica: string;
  /** Referência oficial usada para a resposta. */
  fonte: string;
}

export type QMultipla = Base & { tipo: 'mc'; enunciado: string; opcoes: string[]; correta: number };
export type QCertoErrado = Base & { tipo: 'tf'; enunciado: string; correta: boolean };
export type QTriagem = Base & { tipo: 'triage'; enunciado: string; correta: CorTriagem };
export type QCalculo = Base & {
  tipo: 'calc';
  enunciado: string;
  resposta: number;
  unidade: string;
  /** Diferença máxima aceita (padrão 0). */
  tolerancia?: number;
  /** Como mostrar a resposta certa (ex.: "≈ 21 gotas/min"). */
  mostrar?: string;
};
export type QOrdenar = Base & { tipo: 'order'; enunciado: string; itens: string[] };
export type QAssociar = Base & { tipo: 'match'; enunciado: string; pares: [string, string][] };
export type QLacuna = Base & { tipo: 'cloze'; enunciado: string; opcoes: string[]; correta: number };

export type Questao = QMultipla | QCertoErrado | QTriagem | QCalculo | QOrdenar | QAssociar | QLacuna;

export interface CasoClinico {
  id: string;
  tema: string;
  titulo: string;
  contexto: string;
  etapas: Questao[];
}

export interface Gerador {
  id: string;
  tema: string;
  dif: Dif;
  /** Índice do nível mínimo em que o gerador aparece (0 = A). */
  nivelMin: number;
  gerar: (rnd: () => number) => Questao;
}

/** Item que entra na sessão: questão comum, etapa de caso ou questão gerada. */
export interface ItemSessao {
  q: Questao;
  /** Chave usada para revisão e histórico (id da questão, do gerador ou da etapa). */
  chave: string;
  caso?: { id: string; titulo: string; contexto: string; etapa: number; total: number };
  revisao?: boolean;
}

export interface Resposta {
  correta: boolean;
  /** Texto da resposta certa, para mostrar no feedback quando ela errar. */
  certaTexto: string;
}
