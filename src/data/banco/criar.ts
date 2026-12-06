import type { CorTriagem, Dif, QAssociar, QCalculo, QCertoErrado, QLacuna, QMultipla, QOrdenar, QTriagem } from '../../types';

/**
 * Atalhos para escrever questões de um tema.
 * Convenção: em múltipla escolha e lacuna, a PRIMEIRA opção é a correta (o app embaralha na tela).
 */
export function criar(tema: string) {
  return {
    mc: (id: string, dif: Dif, enunciado: string, opcoes: string[], explica: string, fonte: string): QMultipla => ({
      id, tema, dif, tipo: 'mc', enunciado, opcoes, correta: 0, explica, fonte,
    }),
    lac: (id: string, dif: Dif, enunciado: string, opcoes: string[], explica: string, fonte: string): QLacuna => ({
      id, tema, dif, tipo: 'cloze', enunciado, opcoes, correta: 0, explica, fonte,
    }),
    tf: (id: string, dif: Dif, enunciado: string, correta: boolean, explica: string, fonte: string): QCertoErrado => ({
      id, tema, dif, tipo: 'tf', enunciado, correta, explica, fonte,
    }),
    tri: (id: string, dif: Dif, enunciado: string, correta: CorTriagem, explica: string, fonte: string): QTriagem => ({
      id, tema, dif, tipo: 'triage', enunciado, correta, explica, fonte,
    }),
    ord: (id: string, dif: Dif, enunciado: string, itens: string[], explica: string, fonte: string): QOrdenar => ({
      id, tema, dif, tipo: 'order', enunciado, itens, explica, fonte,
    }),
    par: (id: string, dif: Dif, enunciado: string, pares: [string, string][], explica: string, fonte: string): QAssociar => ({
      id, tema, dif, tipo: 'match', enunciado, pares, explica, fonte,
    }),
    calc: (id: string, dif: Dif, enunciado: string, resposta: number, unidade: string, explica: string, fonte: string, tolerancia = 0): QCalculo => ({
      id, tema, dif, tipo: 'calc', enunciado, resposta, unidade, explica, fonte, tolerancia,
    }),
  };
}
