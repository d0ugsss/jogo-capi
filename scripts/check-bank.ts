/* Valida o banco: ids únicos, temas válidos, opções coerentes, geradores rodando. */
import { BANCO } from '../src/data/banco';
import { TEMAS, TEMA_POR_ID } from '../src/data/catalogo';
import { corrigir, textoCerto } from '../src/engine/corrigir';
import { contarConteudo, montarSessao } from '../src/engine/sessao';
import { novoProgresso } from '../src/engine/progresso';
import type { Questao } from '../src/types';

const erros: string[] = [];
const ids = new Set<string>();
const err = (m: string) => erros.push(m);

function validar(q: Questao, onde: string) {
  if (!TEMA_POR_ID[q.tema]) err(`${onde}: tema inválido ${q.tema}`);
  if (!q.explica?.trim()) err(`${onde}: sem explicação`);
  if (!q.fonte?.trim()) err(`${onde}: sem fonte`);
  if (!('enunciado' in q) || !q.enunciado.trim()) err(`${onde}: sem enunciado`);
  switch (q.tipo) {
    case 'mc':
    case 'cloze':
      if (q.opcoes.length < 2 || q.opcoes.length > 5) err(`${onde}: nº de opções ${q.opcoes.length}`);
      if (q.correta < 0 || q.correta >= q.opcoes.length) err(`${onde}: correta fora do intervalo`);
      if (new Set(q.opcoes).size !== q.opcoes.length) err(`${onde}: opções repetidas`);
      if (q.tipo === 'cloze' && !q.enunciado.includes('____')) err(`${onde}: lacuna sem ____`);
      if (!corrigir(q, { tipo: 'indice', valor: q.correta }).correta) err(`${onde}: correção falhou`);
      break;
    case 'order':
      if (q.itens.length < 3) err(`${onde}: poucos itens para ordenar`);
      if (!corrigir(q, { tipo: 'ordem', valor: q.itens.slice() }).correta) err(`${onde}: correção falhou`);
      break;
    case 'match':
      if (q.pares.length < 3) err(`${onde}: poucos pares`);
      if (new Set(q.pares.map((p) => p[1])).size !== q.pares.length) err(`${onde}: lado direito repetido`);
      if (!corrigir(q, { tipo: 'pares', valor: Object.fromEntries(q.pares) }).correta) err(`${onde}: correção falhou`);
      break;
    case 'calc':
      if (!Number.isFinite(q.resposta)) err(`${onde}: resposta não numérica`);
      if (!corrigir(q, { tipo: 'numero', valor: q.resposta }).correta) err(`${onde}: correção falhou`);
      break;
    case 'tf':
      if (!corrigir(q, { tipo: 'bool', valor: q.correta }).correta) err(`${onde}: correção falhou`);
      break;
    case 'triage':
      if (!corrigir(q, { tipo: 'cor', valor: q.correta }).correta) err(`${onde}: correção falhou`);
      break;
  }
  if (!textoCerto(q)) err(`${onde}: textoCerto vazio`);
}

for (const q of BANCO.questoes) {
  if (ids.has(q.id)) err(`id repetido ${q.id}`);
  ids.add(q.id);
  validar(q, q.id);
}
for (const c of BANCO.casos) {
  if (!TEMA_POR_ID[c.tema]) err(`caso ${c.id}: tema inválido`);
  if (c.etapas.length > 8) err(`caso ${c.id}: etapas demais`);
  c.etapas.forEach((q, i) => {
    if (ids.has(q.id)) err(`id repetido ${q.id}`);
    ids.add(q.id);
    validar(q, `caso ${c.id}[${i}]`);
  });
}
let seed = 1;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
for (const g of BANCO.geradores) {
  if (!TEMA_POR_ID[g.tema]) err(`gerador ${g.id}: tema inválido`);
  for (let i = 0; i < 300; i++) {
    const q = g.gerar(rnd);
    validar(q, `gerador ${g.id}#${i}`);
    if (q.tipo === 'calc' && (q.resposta < 0 || !Number.isFinite(q.resposta))) err(`gerador ${g.id}: resposta ${q.resposta}`);
  }
}

// Sessões em todos os níveis e todos os temas.
for (let nivel = 0; nivel <= 9; nivel++) {
  const p = novoProgresso('Teste');
  p.nivelIdx = nivel;
  for (let k = 0; k < 30; k++) {
    const s = montarSessao(p, BANCO, { modo: 'normal' }, rnd);
    if (s.length === 0) err(`nível ${nivel}: sessão vazia`);
    if (new Set(s.map((x) => x.chave)).size !== s.length && !s.some((x) => x.chave.startsWith('gen:'))) err(`nível ${nivel}: item repetido`);
  }
  for (const t of TEMAS.filter((t) => t.nivel <= nivel)) {
    if (!contarConteudo(BANCO, t.id)) continue;
    const s = montarSessao(p, BANCO, { modo: 'normal', temas: [t.id] }, rnd);
    if (s.length === 0) err(`nível ${nivel}, tema ${t.id}: sessão vazia`);
    if (s.some((x) => x.q.tema !== t.id)) err(`tema ${t.id}: item de outro tema`);
  }
}

const porTema = TEMAS.map((t) => `${t.id.padEnd(20)} ${String(contarConteudo(BANCO, t.id)).padStart(3)}`);
console.log(porTema.join('\n'));
console.log(`\nQuestões fixas: ${BANCO.questoes.length} · casos: ${BANCO.casos.length} (${BANCO.casos.reduce((a, c) => a + c.etapas.length, 0)} etapas) · geradores: ${BANCO.geradores.length}`);
if (erros.length) {
  console.error('\nERROS:\n' + erros.join('\n'));
  process.exit(1);
}
console.log('OK');
