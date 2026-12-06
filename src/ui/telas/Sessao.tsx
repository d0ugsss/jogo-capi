import { Check, Flag, Flame, Timer, X } from 'lucide-preact';
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { BONUS, CRITICO, RELAMPAGO, SESSAO } from '../../config';
import { BANCO } from '../../data/banco';
import { TEMA_POR_ID } from '../../data/catalogo';
import { corrigir, textoCerto, type Entrada } from '../../engine/corrigir';
import { ganharBonus, registrarResposta, registrarSessao } from '../../engine/progresso';
import { montarSessao, type OpcoesSessao } from '../../engine/sessao';
import type { ItemSessao, Questao as TQuestao } from '../../types';
import { Capi } from '../Capi';
import { useApp, type ItemCorrecao } from '../contexto';
import { trilha } from '../musica';
import { Questao, completa, criarLayout, pergunta, type Fase } from '../Questoes';
import { tocar, vibrar } from '../som';

interface Retorno {
  correta: boolean;
  certaTexto: string;
  delta: number;
  bonus: { motivo: string; pts: number }[];
  esgotou: boolean;
}

const RAPIDOS = new Set(['mc', 'tf', 'cloze', 'triage']);

function tempoDaQuestao(q: TQuestao): number {
  return (CRITICO.tempo[q.tipo] ?? 30) * 1000;
}

function enunciadoDe(item: ItemSessao): string {
  return 'enunciado' in item.q ? item.q.enunciado : '';
}

export function Sessao({ op, titulo }: { op: OpcoesSessao; titulo: string }) {
  const app = useApp();
  const { p } = app;
  const modo = op.modo;
  const relampago = modo === 'relampago';
  const critico = modo === 'critico';
  const simulado = modo === 'simulado';
  const [itens] = useState<ItemSessao[]>(() => montarSessao(p, BANCO, op));
  const [idx, setIdx] = useState(0);
  const [entrada, setEntrada] = useState<Entrada | null>(null);
  const [fase, setFase] = useState<Fase>('responder');
  const [ret, setRet] = useState<Retorno | null>(null);
  const [resultados, setResultados] = useState<boolean[]>([]);
  const [combo, setCombo] = useState(0);
  const [sair, setSair] = useState(false);
  const [reportar, setReportar] = useState(false);
  const [restante, setRestante] = useState(() => (relampago ? RELAMPAGO.segundos * 1000 : critico && itens[0] ? tempoDaQuestao(itens[0].q) : 0));
  const acum = useRef({ pontos: 0, comboMax: 0, bonus: [] as { motivo: string; pts: number }[], niveis: [] as number[] });
  const casos = useRef<Record<string, { feitas: number; erros: number }>>({});
  const correcao = useRef<ItemCorrecao[]>([]);
  const terminou = useRef(false);

  const item = itens[idx];
  const layout = useMemo(() => (item ? criarLayout(item.q) : { perm: [] }), [item]);
  const comRelogio = relampago || critico;

  useEffect(() => {
    app.aoVoltar(() => {
      setSair(true);
      return true;
    });
    if (critico) trilha('tensa');
    return () => {
      app.aoVoltar(null);
      trilha('calma');
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [idx]);

  // Relógio: conta só enquanto ela responde e o app está aberto na tela.
  const pausado = !comRelogio || fase !== 'responder' || sair || reportar || !item;
  useEffect(() => {
    if (pausado) return;
    let ultimo = performance.now();
    const id = setInterval(() => {
      const agora = performance.now();
      const dt = document.hidden ? 0 : agora - ultimo;
      ultimo = agora;
      setRestante((r) => {
        const novo = Math.max(0, r - dt);
        if (critico && novo > 0 && novo <= 5000 && Math.ceil(novo / 1000) !== Math.ceil(r / 1000)) tocar('tique', p.config.som);
        return novo;
      });
    }, 100);
    return () => clearInterval(id);
  }, [pausado, idx]);

  useEffect(() => {
    if (!comRelogio || restante > 0 || fase !== 'responder' || !item) return;
    if (relampago) finalizar(resultados);
    else verificar(true);
  }, [restante]);

  // Relâmpago: um toque já responde.
  useEffect(() => {
    if (relampago && fase === 'responder' && entrada && item && RAPIDOS.has(item.q.tipo)) verificar();
  }, [entrada]);

  // Relâmpago: o retorno some sozinho.
  useEffect(() => {
    if (!relampago || fase !== 'feedback' || !ret) return;
    const t = setTimeout(continuar, ret.correta ? 650 : 1600);
    return () => clearTimeout(t);
  }, [fase, idx]);

  if (!item) {
    return (
      <div class="tela sem-abas resultado">
        <Capi humor="pensando" />
        <h2>Nada para estudar aqui ainda</h2>
        <p class="subtitulo">Este tema está sendo preparado. Escolha outro ou toque em Continuar no início.</p>
        <button class="btn btn-primario" onClick={app.sairSessao}>
          Voltar
        </button>
      </div>
    );
  }

  function verificar(esgotou = false) {
    if (fase !== 'responder' || terminou.current) return;
    if (!esgotou && !entrada) return;
    const r = esgotou || !entrada ? { correta: false, certaTexto: textoCerto(item.q) } : corrigir(item.q, entrada);
    const novoCombo = r.correta ? combo + 1 : 0;
    const bonus: { motivo: string; pts: number }[] = [];
    const niveis: number[] = [];
    const rr = app.mutar((pp) => registrarResposta(pp, item, r.correta, novoCombo));
    niveis.push(...rr.niveis);
    if (rr.bonus) bonus.push({ motivo: rr.bonusMotivo ?? 'Bônus', pts: rr.bonus });

    if (item.caso && !item.revisao) {
      const c = (casos.current[item.caso.id] ??= { feitas: 0, erros: 0 });
      c.feitas += 1;
      if (!r.correta) c.erros += 1;
      if (item.caso.etapa === item.caso.total - 1 && c.feitas === item.caso.total && c.erros === 0) {
        niveis.push(...app.mutar((pp) => ganharBonus(pp, BONUS.casoPerfeito)));
        bonus.push({ motivo: 'Caso perfeito', pts: BONUS.casoPerfeito });
      }
    }

    acum.current.pontos += rr.delta + bonus.reduce((a, b) => a + b.pts, 0);
    acum.current.comboMax = Math.max(acum.current.comboMax, novoCombo);
    acum.current.bonus.push(...bonus);
    acum.current.niveis.push(...niveis);
    const novos = [...resultados, r.correta];
    setCombo(novoCombo);
    setResultados(novos);

    if (simulado) {
      correcao.current.push({ enunciado: enunciadoDe(item), correta: r.correta, certaTexto: r.certaTexto, explica: item.q.explica, fonte: item.q.fonte });
      tocar('toque', p.config.som);
      avancar(novos);
      return;
    }

    setRet({ correta: r.correta, certaTexto: r.certaTexto, delta: rr.delta, bonus, esgotou });
    setFase('feedback');
    tocar(esgotou ? 'tempo' : r.correta ? 'acerto' : 'erro', p.config.som);
    vibrar(r.correta ? 15 : [60, 40, 60], p.config.vibrar && !r.correta);
  }

  function avancar(res: boolean[]) {
    const niveis = acum.current.niveis.splice(0);
    if (niveis.length) app.celebrar(niveis);
    if (idx + 1 < itens.length) {
      setIdx(idx + 1);
      setEntrada(null);
      setRet(null);
      setFase('responder');
      if (critico) setRestante(tempoDaQuestao(itens[idx + 1].q));
      return;
    }
    finalizar(res);
  }

  function continuar() {
    avancar(resultados);
  }

  function finalizar(res: boolean[]) {
    if (terminou.current) return;
    terminou.current = true;
    const niveis = acum.current.niveis.splice(0);
    if (niveis.length) app.celebrar(niveis);
    const acertos = res.filter(Boolean).length;
    const total = res.length;
    const perfeita = !relampago && total >= SESSAO.tamanho && acertos === total;
    const fim = app.mutar((pp) => registrarSessao(pp, perfeita));
    if (fim.bonus) {
      acum.current.pontos += fim.bonus;
      acum.current.bonus.push({ motivo: 'Sessão perfeita', pts: fim.bonus });
    }
    const todos = [...fim.niveis];
    if (critico && acertos >= 8) {
      todos.push(...app.mutar((pp) => ganharBonus(pp, CRITICO.bonusSobreviveu)));
      acum.current.pontos += CRITICO.bonusSobreviveu;
      acum.current.bonus.push({ motivo: 'Plantão sobrevivido', pts: CRITICO.bonusSobreviveu });
    }
    if (todos.length) app.celebrar(todos);
    let recorde = false;
    if (modo === 'relampago' || modo === 'critico' || modo === 'simulado') {
      const m = modo;
      recorde = acertos > 0 && acertos > p.recordes[m];
      if (recorde) app.mutar((pp) => void (pp.recordes[m] = acertos));
    }
    tocar('fim', p.config.som);
    app.fimSessao({
      op,
      titulo,
      total,
      acertos,
      pontos: acum.current.pontos,
      comboMax: acum.current.comboMax,
      bonus: acum.current.bonus,
      perfeita,
      recorde,
      correcao: simulado ? correcao.current : undefined,
    });
  }

  const q = item.q;
  const tema = TEMA_POR_ID[q.tema];
  const estrelas = '★'.repeat(q.dif);
  const sub = pergunta(q);
  const pronto = completa(q, entrada);
  const seg = Math.ceil(restante / 1000);
  const total = relampago ? RELAMPAGO.segundos * 1000 : tempoDaQuestao(q);
  const aperto = comRelogio && restante <= (relampago ? 10000 : 5000);

  return (
    <div class={'sessao' + (critico ? ' modo-critico' : '') + (relampago ? ' modo-relampago' : '')}>
      <div class="sessao-cabeca">
      <div class="sessao-topo">
        <button class="btn-icone" aria-label="Sair" onClick={() => setSair(true)}>
          <X size={26} strokeWidth={3} />
        </button>
        {relampago ? (
          <div class="placar-relampago" aria-live="polite">
            <Check size={20} strokeWidth={3} /> {resultados.filter(Boolean).length} acertos
          </div>
        ) : (
          <div class="progresso-sessao" aria-label={`Questão ${idx + 1} de ${itens.length}`}>
            {itens.map((_, i) => (
              <span key={i} class={i < resultados.length ? (simulado ? 'feito' : resultados[i] ? 'certo' : 'errado') : i === idx ? 'atual' : ''} />
            ))}
          </div>
        )}
        <span class="combo" aria-label={`${combo} acertos seguidos`}>
          {combo >= 2 && !simulado && (
            <>
              <Flame size={20} strokeWidth={2.6} />
              {combo}
            </>
          )}
        </span>
      </div>

      {comRelogio && (
        <div class={'relogio' + (aperto ? ' aperto' : '')} role="timer" aria-label={`${seg} segundos`}>
          {aperto && critico ? <Capi humor="preocupada" class="capi-relogio" /> : <Timer size={22} strokeWidth={2.6} />}
          <div class="relogio-barra">
            <div style={{ width: `${(restante / total) * 100}%` }} />
          </div>
          <b>{seg}s</b>
        </div>
      )}
      </div>

      <div class="sessao-corpo">
        <div class={'etiqueta' + (item.revisao ? ' revisao' : '')}>
          {item.revisao ? 'Revisão · ' : ''}
          {simulado ? `Questão ${idx + 1} de ${itens.length} · ` : ''}
          {item.caso ? `Caso clínico · etapa ${item.caso.etapa + 1} de ${item.caso.total}` : tema?.nome}
          <span class="estrelas" aria-label={`dificuldade ${q.dif}`}>
            {estrelas}
          </span>
        </div>

        {item.caso && (
          <div class="caso-contexto">
            <b>{item.caso.titulo}</b>
            {item.caso.contexto}
          </div>
        )}

        {sub && <div class="etiqueta">{sub}</div>}

        <Questao key={idx} q={q} layout={layout} entrada={entrada} setEntrada={setEntrada} fase={fase} />
      </div>

      {fase === 'responder' && !(relampago && RAPIDOS.has(q.tipo)) && (
        <div class="rodape">
          <button class="btn btn-primario" disabled={!pronto} onClick={() => verificar()}>
            {simulado ? 'Responder' : 'Verificar'}
          </button>
        </div>
      )}

      {fase === 'feedback' && ret && (
        <div class={'feedback ' + (ret.correta ? 'ok' : 'erro') + (relampago ? ' curto' : '')} role="status" onClick={relampago ? continuar : undefined}>
          <div class="feedback-titulo">
            {ret.esgotou ? <Timer size={28} strokeWidth={3} /> : ret.correta ? <Check size={28} strokeWidth={3.5} /> : <X size={28} strokeWidth={3.5} />}
            {ret.esgotou ? 'Tempo esgotado!' : frase(ret.correta, idx)}
            <span class="pontos">{ret.delta > 0 ? `+${ret.delta}` : ret.delta < 0 ? `−${-ret.delta}` : '0'}</span>
          </div>
          {ret.bonus.map((b) => (
            <span key={b.motivo} class="bonus-tag">
              {b.motivo} +{b.pts}
            </span>
          ))}
          {!ret.correta && <RespostaCerta item={item} texto={ret.certaTexto} />}
          {!relampago && (
            <>
              <div class="explica">{q.explica}</div>
              <div class="fonte">Fonte: {q.fonte}</div>
              <div class="feedback-acoes">
                <button class="btn-icone" aria-label="Reportar erro nesta questão" title="Reportar erro" onClick={() => setReportar(true)}>
                  <Flag size={22} />
                </button>
                <button class={'btn ' + (ret.correta ? 'btn-ok' : 'btn-erro')} onClick={continuar} autoFocus>
                  Continuar
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {sair && (
        <div class="veu" onClick={() => setSair(false)}>
          <div class="modal" onClick={(e) => e.stopPropagation()}>
            <Capi humor="tchau" class="capi pequena" />
            <h2>Sair agora?</h2>
            <p class="subtitulo">Os pontos que você já fez ficam salvos. A ofensiva do dia só conta quando a sessão termina.</p>
            <button class="btn btn-primario" onClick={() => setSair(false)}>
              Continuar
            </button>
            <button class="btn btn-secundario" onClick={app.sairSessao}>
              Sair
            </button>
          </div>
        </div>
      )}

      {reportar && <Reportar item={item} fechar={() => setReportar(false)} />}
    </div>
  );
}

function RespostaCerta({ item, texto }: { item: ItemSessao; texto: string }) {
  const q = item.q;
  if (q.tipo === 'order')
    return (
      <div class="certa-texto">
        Ordem certa:
        <ol>
          {q.itens.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ol>
      </div>
    );
  if (q.tipo === 'match')
    return (
      <div class="certa-texto">
        Pares certos:
        <ul>
          {q.pares.map(([a, b]) => (
            <li key={a}>
              {a} → {b}
            </li>
          ))}
        </ul>
      </div>
    );
  return <div class="certa-texto">Resposta certa: {texto}</div>;
}

const ACERTOS = ['Isso aí!', 'Mandou bem!', 'Perfeito!', 'Certinho!', 'Arrasou!'];
const ERROS = ['Quase!', 'Não foi dessa vez', 'Vamos revisar', 'Opa, quase'];

function frase(certo: boolean, i: number) {
  const a = certo ? ACERTOS : ERROS;
  return a[i % a.length];
}

function Reportar({ item, fechar }: { item: ItemSessao; fechar: () => void }) {
  const app = useApp();
  const [texto, setTexto] = useState('');
  const enviar = () => {
    app.mutar((p) => {
      p.reportes.push({ chave: item.chave, texto: `${texto.trim()}\n[Questão: ${enunciadoDe(item)}]`, quando: new Date().toISOString() });
    });
    app.toast('Obrigado! Anotado para revisão.');
    fechar();
  };
  return (
    <div class="veu" onClick={fechar}>
      <div class="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Reportar erro</h2>
        <p class="subtitulo">O que parece errado ou desatualizado nesta questão?</p>
        <textarea value={texto} onInput={(e) => setTexto((e.currentTarget as HTMLTextAreaElement).value)} placeholder="Ex.: a dose mudou no protocolo novo" />
        <button class="btn btn-primario" disabled={!texto.trim()} onClick={enviar}>
          Enviar
        </button>
        <button class="btn-link" onClick={fechar}>
          Cancelar
        </button>
      </div>
    </div>
  );
}
