/** Data local no formato AAAA-MM-DD. */
export function hoje(d = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function parse(s: string): Date {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function somarDias(s: string, n: number): string {
  const d = parse(s);
  d.setDate(d.getDate() + n);
  return hoje(d);
}

/** Dias inteiros de `a` até `b` (b − a). */
export function diasEntre(a: string, b: string): number {
  return Math.round((parse(b).getTime() - parse(a).getTime()) / 864e5);
}

/** Identificador da semana (segunda-feira da semana). */
export function semana(s: string): string {
  const d = parse(s);
  const dow = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - dow);
  return hoje(d);
}
