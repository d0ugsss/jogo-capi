import { useState } from 'preact/hooks';
import { NOME_COR, lerNumero, type Entrada } from '../engine/corrigir';
import type { CorTriagem, QAssociar, QCalculo, QLacuna, QMultipla, QOrdenar, Questao } from '../types';

export type Fase = 'responder' | 'feedback';

export interface Layout {
  /** Ordem em que as opções/itens/pares da direita aparecem. */
  perm: number[];
}

interface Props<Q extends Questao = Questao> {
  q: Q;
  layout: Layout;
  entrada: Entrada | null;
  setEntrada: (e: Entrada | null) => void;
  fase: Fase;
}

function embaralhar(n: number, evitarIdentidade: boolean): number[] {
  const idx = Array.from({ length: n }, (_, i) => i);
  for (let tent = 0; tent < 6; tent++) {
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [idx[i], idx[j]] = [idx[j], idx[i]];
    }
    if (!evitarIdentidade || n < 2 || idx.some((v, i) => v !== i)) break;
  }
  return idx;
}

export function criarLayout(q: Questao): Layout {
  switch (q.tipo) {
    case 'mc':
    case 'cloze':
      return { perm: embaralhar(q.opcoes.length, false) };
    case 'order':
      return { perm: embaralhar(q.itens.length, true) };
    case 'match':
      return { perm: embaralhar(q.pares.length, true) };
    default:
      return { perm: [] };
  }
}

export function pergunta(q: Questao): string {
  switch (q.tipo) {
    case 'tf':
      return 'Certo ou errado?';
    case 'triage':
      return 'Que cor esse paciente recebe no Protocolo de Manchester?';
    case 'cloze':
      return 'Complete a frase';
    default:
      return '';
  }
}

/** Entrada pronta para Verificar? */
export function completa(q: Questao, e: Entrada | null): boolean {
  if (!e) return false;
  if (q.tipo === 'order') return e.tipo === 'ordem' && e.valor.length === q.itens.length;
  if (q.tipo === 'match') return e.tipo === 'pares' && Object.keys(e.valor).length === q.pares.length;
  return true;
}

export function Questao(props: Props) {
  const { q } = props;
  switch (q.tipo) {
    case 'mc':
      return <Multipla {...(props as Props<QMultipla>)} />;
    case 'cloze':
      return <Lacuna {...(props as Props<QLacuna>)} />;
    case 'tf':
      return <CertoErrado {...props} />;
    case 'triage':
      return <Triagem {...props} />;
    case 'calc':
      return <Calculo {...(props as Props<QCalculo>)} />;
    case 'order':
      return <Ordenar {...(props as Props<QOrdenar>)} />;
    case 'match':
      return <Associar {...(props as Props<QAssociar>)} />;
  }
}

const LETRAS = 'ABCDEF';

function Multipla({ q, layout, entrada, setEntrada, fase }: Props<QMultipla>) {
  return (
    <>
      <p class="enunciado">{q.enunciado}</p>
      <div class="opcoes" role="radiogroup">
        {layout.perm.map((i, k) => {
          const marcada = entrada?.tipo === 'indice' && entrada.valor === i;
          let cls = 'opcao';
          if (fase === 'feedback') cls += i === q.correta ? ' certa' : marcada ? ' errada' : ' apagada';
          else if (marcada) cls += ' marcada';
          return (
            <button key={i} class={cls} role="radio" aria-checked={marcada} disabled={fase === 'feedback'} onClick={() => setEntrada({ tipo: 'indice', valor: i })}>
              <span class="letra">{LETRAS[k]}</span>
              <span>{q.opcoes[i]}</span>
            </button>
          );
        })}
      </div>
    </>
  );
}

function Lacuna({ q, layout, entrada, setEntrada, fase }: Props<QLacuna>) {
  const [antes, depois = ''] = q.enunciado.split('____');
  const escolhida = entrada?.tipo === 'indice' ? entrada.valor : null;
  const mostrar = fase === 'feedback' ? q.correta : escolhida;
  return (
    <>
      <p class="enunciado">
        {antes}
        <span class={'lacuna' + (mostrar === null ? ' vazia' : '')}>{mostrar === null ? '______' : q.opcoes[mostrar]}</span>
        {depois}
      </p>
      <div class="fichas">
        {layout.perm.map((i) => {
          let cls = 'ficha';
          if (fase === 'feedback') cls += i === q.correta ? ' certa' : i === escolhida ? ' errada' : '';
          else if (i === escolhida) cls += ' marcada';
          return (
            <button key={i} class={cls} disabled={fase === 'feedback'} onClick={() => setEntrada({ tipo: 'indice', valor: i })}>
              {q.opcoes[i]}
            </button>
          );
        })}
      </div>
    </>
  );
}

function CertoErrado({ q, entrada, setEntrada, fase }: Props) {
  if (q.tipo !== 'tf') return null;
  const valor = entrada?.tipo === 'bool' ? entrada.valor : null;
  const botao = (v: boolean, rotulo: string) => {
    let cls = 'opcao';
    if (fase === 'feedback') cls += v === q.correta ? ' certa' : v === valor ? ' errada' : ' apagada';
    else if (v === valor) cls += ' marcada';
    return (
      <button class={cls} disabled={fase === 'feedback'} onClick={() => setEntrada({ tipo: 'bool', valor: v })}>
        {rotulo}
      </button>
    );
  };
  return (
    <>
      <p class="enunciado">{q.enunciado}</p>
      <div class="dupla">
        {botao(true, 'Certo')}
        {botao(false, 'Errado')}
      </div>
    </>
  );
}

const CORES: { cor: CorTriagem; categoria: string }[] = [
  { cor: 'vermelho', categoria: 'Emergente' },
  { cor: 'laranja', categoria: 'Muito urgente' },
  { cor: 'amarelo', categoria: 'Urgente' },
  { cor: 'verde', categoria: 'Pouco urgente' },
  { cor: 'azul', categoria: 'Não urgente' },
];

function Triagem({ q, entrada, setEntrada, fase }: Props) {
  if (q.tipo !== 'triage') return null;
  const valor = entrada?.tipo === 'cor' ? entrada.valor : null;
  return (
    <>
      <div class="cartao enunciado" style={{ fontSize: '18px' }}>
        {q.enunciado}
      </div>
      <div class="cores" role="radiogroup">
        {CORES.map(({ cor, categoria }) => {
          let cls = `cor cor-${cor}`;
          if (fase === 'feedback') cls += cor === q.correta ? ' marcada' : ' apagada';
          else if (cor === valor) cls += ' marcada';
          return (
            <button key={cor} class={cls} role="radio" aria-checked={cor === valor} disabled={fase === 'feedback'} onClick={() => setEntrada({ tipo: 'cor', valor: cor })}>
              {NOME_COR[cor]}
              <small>{categoria}</small>
            </button>
          );
        })}
      </div>
    </>
  );
}

function Calculo({ q, entrada, setEntrada, fase }: Props<QCalculo>) {
  const [texto, setTexto] = useState('');
  const certo = fase === 'feedback' && entrada?.tipo === 'numero' && Math.abs(entrada.valor - q.resposta) <= (q.tolerancia ?? 0) + 1e-9;
  return (
    <>
      <p class="enunciado">{q.enunciado}</p>
      <label class={'calc-campo' + (fase === 'feedback' ? (certo ? ' certa' : ' errada') : '')}>
        <input
          type="text"
          inputMode="decimal"
          autoComplete="off"
          enterKeyHint="done"
          placeholder="?"
          aria-label="Sua resposta"
          value={texto}
          disabled={fase === 'feedback'}
          onInput={(ev) => {
            const t = (ev.currentTarget as HTMLInputElement).value.replace(/[^\d.,-]/g, '');
            setTexto(t);
            const n = lerNumero(t);
            setEntrada(n === null ? null : { tipo: 'numero', valor: n });
          }}
          onKeyDown={(ev) => {
            if (ev.key === 'Enter') (ev.currentTarget as HTMLInputElement).blur();
          }}
        />
        {q.unidade && <span class="unidade">{q.unidade}</span>}
      </label>
      {fase === 'responder' && <p class="dica">{/gota/.test(q.unidade) ? 'Deu número quebrado? Arredonde para o inteiro mais próximo.' : 'Pode usar vírgula.'}</p>}
    </>
  );
}

function Ordenar({ q, layout, entrada, setEntrada, fase }: Props<QOrdenar>) {
  const escolhidos = entrada?.tipo === 'ordem' ? entrada.valor : [];
  const restantes = layout.perm.map((i) => q.itens[i]).filter((x) => !escolhidos.includes(x));
  const tirar = (item: string) => {
    const v = escolhidos.filter((x) => x !== item);
    setEntrada(v.length ? { tipo: 'ordem', valor: v } : null);
  };
  return (
    <>
      <p class="enunciado">{q.enunciado}</p>
      <div class="ordem-slots">
        {q.itens.map((_, i) => {
          const item = escolhidos[i];
          let cls = 'slot' + (item ? ' cheio' : '');
          if (fase === 'feedback') cls += item === q.itens[i] ? ' certa' : ' errada';
          return (
            <button key={i} class={cls} disabled={fase === 'feedback' || !item} onClick={() => item && tirar(item)}>
              <span class="num">{i + 1}</span>
              <span>{item ?? ''}</span>
            </button>
          );
        })}
      </div>
      {fase === 'responder' && restantes.length > 0 && (
        <>
          <p class="dica">Toque na ordem certa. Para desfazer, toque no item já colocado.</p>
          <div class="fichas">
            {restantes.map((item) => (
              <button key={item} class="ficha" onClick={() => setEntrada({ tipo: 'ordem', valor: [...escolhidos, item] })}>
                {item}
              </button>
            ))}
          </div>
        </>
      )}
    </>
  );
}

const CORES_PAR = ['#14B8A6', '#FF6B6B', '#F59E0B', '#6366F1', '#EC4899', '#0EA5E9'];

function Associar({ q, layout, entrada, setEntrada, fase }: Props<QAssociar>) {
  const [sel, setSel] = useState<{ lado: 'e' | 'd'; i: number } | null>(null);
  const pares: Record<string, string> = entrada?.tipo === 'pares' ? entrada.valor : {};
  const esquerda = q.pares.map((p) => p[0]);
  const direita = layout.perm.map((i) => q.pares[i][1]);

  const salvar = (novo: Record<string, string>) => setEntrada(Object.keys(novo).length ? { tipo: 'pares', valor: novo } : null);
  const ligar = (e: string, d: string) => {
    const novo = Object.fromEntries(Object.entries(pares).filter(([k, v]) => k !== e && v !== d));
    novo[e] = d;
    salvar(novo);
    setSel(null);
  };
  const tocarEsq = (i: number) => {
    const e = esquerda[i];
    if (pares[e]) {
      const { [e]: _, ...resto } = pares;
      salvar(resto);
      setSel(null);
    } else if (sel?.lado === 'd') ligar(e, direita[sel.i]);
    else setSel(sel?.lado === 'e' && sel.i === i ? null : { lado: 'e', i });
  };
  const tocarDir = (i: number) => {
    const d = direita[i];
    const dono = Object.keys(pares).find((k) => pares[k] === d);
    if (dono) {
      const { [dono]: _, ...resto } = pares;
      salvar(resto);
      setSel(null);
    } else if (sel?.lado === 'e') ligar(esquerda[sel.i], d);
    else setSel(sel?.lado === 'd' && sel.i === i ? null : { lado: 'd', i });
  };
  const certoDe = (e: string) => q.pares.find((p) => p[0] === e)![1];

  return (
    <>
      <p class="enunciado">{q.enunciado}</p>
      <div class="pares">
        <div class="coluna">
          {esquerda.map((e, i) => {
            const ligado = !!pares[e];
            let cls = 'par-item';
            if (fase === 'feedback') cls += pares[e] === certoDe(e) ? ' certa' : ' errada';
            else if (sel?.lado === 'e' && sel.i === i) cls += ' marcada';
            return (
              <button key={e} class={cls} disabled={fase === 'feedback'} onClick={() => tocarEsq(i)}>
                {ligado && (
                  <span class="tag" style={{ background: CORES_PAR[i % CORES_PAR.length] }}>
                    {i + 1}
                  </span>
                )}
                {e}
              </button>
            );
          })}
        </div>
        <div class="coluna">
          {direita.map((d, i) => {
            const dono = Object.keys(pares).find((k) => pares[k] === d);
            const n = dono ? esquerda.indexOf(dono) : -1;
            let cls = 'par-item';
            if (fase === 'responder' && sel?.lado === 'd' && sel.i === i) cls += ' marcada';
            return (
              <button key={d} class={cls} disabled={fase === 'feedback'} onClick={() => tocarDir(i)}>
                {n >= 0 && (
                  <span class="tag" style={{ background: CORES_PAR[n % CORES_PAR.length] }}>
                    {n + 1}
                  </span>
                )}
                {d}
              </button>
            );
          })}
        </div>
      </div>
      {fase === 'responder' && <p class="dica">Toque em um item da esquerda e depois no par dele à direita.</p>}
    </>
  );
}
