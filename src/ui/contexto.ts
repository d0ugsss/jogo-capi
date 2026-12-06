import { createContext } from 'preact';
import { useContext } from 'preact/hooks';
import type { OpcoesSessao } from '../engine/sessao';
import type { Progresso } from '../engine/progresso';

export interface ResumoSessao {
  op: OpcoesSessao;
  titulo: string;
  total: number;
  acertos: number;
  pontos: number;
  comboMax: number;
  bonus: { motivo: string; pts: number }[];
  perfeita: boolean;
  /** Bateu o recorde do modo especial. */
  recorde?: boolean;
  /** Simulado: lista para a correção no final. */
  correcao?: ItemCorrecao[];
}

export interface ItemCorrecao {
  enunciado: string;
  correta: boolean;
  certaTexto: string;
  explica: string;
  fonte: string;
}

export interface Ctx {
  p: Progresso;
  /** Altera o progresso, salva e redesenha. Devolve o que `fn` devolver. */
  mutar: <R>(fn: (p: Progresso) => R) => R;
  iniciar: (op: OpcoesSessao, titulo: string) => void;
  fimSessao: (r: ResumoSessao) => void;
  sairSessao: () => void;
  celebrar: (niveis: number[]) => void;
  toast: (msg: string) => void;
  /** Tela atual registra o que o botão Voltar do celular faz; devolve true se tratou. */
  aoVoltar: (fn: (() => boolean) | null) => void;
  irAba: (aba: Aba) => void;
}

export type Aba = 'inicio' | 'temas' | 'revisar' | 'perfil';

export const Contexto = createContext<Ctx | null>(null);

export function useApp(): Ctx {
  const c = useContext(Contexto);
  if (!c) throw new Error('Contexto ausente');
  return c;
}
