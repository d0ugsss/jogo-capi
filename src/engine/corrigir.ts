import type { CorTriagem, Questao, Resposta } from '../types';

export type Entrada =
  | { tipo: 'indice'; valor: number }
  | { tipo: 'bool'; valor: boolean }
  | { tipo: 'cor'; valor: CorTriagem }
  | { tipo: 'numero'; valor: number }
  | { tipo: 'ordem'; valor: string[] }
  | { tipo: 'pares'; valor: Record<string, string> };

export const NOME_COR: Record<CorTriagem, string> = {
  vermelho: 'Vermelho',
  laranja: 'Laranja',
  amarelo: 'Amarelo',
  verde: 'Verde',
  azul: 'Azul',
};

export function formatarNumero(n: number): string {
  return n.toLocaleString('pt-BR', { maximumFractionDigits: 2 });
}

/** Lê número digitado com vírgula ou ponto ("1.500,5", "1500.5", "21"). */
export function lerNumero(texto: string): number | null {
  let t = texto.trim().replace(/\s/g, '');
  if (!t) return null;
  if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');
  else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

export function textoCerto(q: Questao): string {
  switch (q.tipo) {
    case 'mc':
    case 'cloze':
      return q.opcoes[q.correta];
    case 'tf':
      return q.correta ? 'Certo' : 'Errado';
    case 'triage':
      return NOME_COR[q.correta];
    case 'calc':
      return q.mostrar ?? `${formatarNumero(q.resposta)} ${q.unidade}`.trim();
    case 'order':
      return q.itens.join(' → ');
    case 'match':
      return q.pares.map(([a, b]) => `${a}: ${b}`).join(' · ');
  }
}

export function corrigir(q: Questao, e: Entrada): Resposta {
  const certaTexto = textoCerto(q);
  let correta = false;
  switch (q.tipo) {
    case 'mc':
    case 'cloze':
      correta = e.tipo === 'indice' && e.valor === q.correta;
      break;
    case 'tf':
      correta = e.tipo === 'bool' && e.valor === q.correta;
      break;
    case 'triage':
      correta = e.tipo === 'cor' && e.valor === q.correta;
      break;
    case 'calc':
      correta = e.tipo === 'numero' && Math.abs(e.valor - q.resposta) <= (q.tolerancia ?? 0) + 1e-9;
      break;
    case 'order':
      correta = e.tipo === 'ordem' && e.valor.length === q.itens.length && e.valor.every((x, i) => x === q.itens[i]);
      break;
    case 'match':
      correta = e.tipo === 'pares' && q.pares.every(([a, b]) => e.valor[a] === b);
      break;
  }
  return { correta, certaTexto };
}
