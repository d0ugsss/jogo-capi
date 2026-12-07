import { ClipboardCheck, Flame, Lock, RotateCcw, Siren, Volume2, VolumeX, Zap } from 'lucide-preact';
import { useEffect, useState } from 'preact/hooks';
import { APP, MODOS, nivelInfo, type IdModo } from '../../config';
import { ofensivaVisivel, revisoesPendentes, sessoesHoje } from '../../engine/progresso';
import { Capi, type Humor } from '../Capi';
import { useApp } from '../contexto';
import { Insignia } from '../Insignia';
import { aoPoderInstalar, ehIos, instalado, pedirInstalacao, podeInstalar } from '../instalar';

const ICONE_MODO: Record<IdModo, { icone: preact.ComponentChildren; cor: string }> = {
  relampago: { icone: <Zap size={26} strokeWidth={2.6} />, cor: '#F59E0B' },
  critico: { icone: <Siren size={26} strokeWidth={2.6} />, cor: '#E11D48' },
  simulado: { icone: <ClipboardCheck size={26} strokeWidth={2.6} />, cor: '#6366F1' },
};

const TITULO_MODO: Record<IdModo, string> = { relampago: 'Relâmpago', critico: 'Plantão Crítico', simulado: 'Simulado' };

function Modos() {
  const app = useApp();
  const { p } = app;
  return (
    <>
      <h2 class="secao">Desafios</h2>
      <div class="modos">
        {MODOS.map((m) => {
          const aberto = p.nivelIdx >= m.nivel;
          const rec = p.recordes[m.id];
          return (
            <button key={m.id} class="modo-cartao" disabled={!aberto} onClick={() => app.iniciar({ modo: m.id }, TITULO_MODO[m.id])}>
              <span class="modo-icone" style={{ background: ICONE_MODO[m.id].cor }}>
                {aberto ? ICONE_MODO[m.id].icone : <Lock size={22} strokeWidth={2.6} />}
              </span>
              {m.nome}
              <small>{aberto ? (rec ? `Recorde: ${rec}` : m.descricao) : `Libera no ${nivelInfo(m.nivel).rotulo}`}</small>
            </button>
          );
        })}
      </div>
    </>
  );
}

const CHAVE_DICA = 'capi:dica-instalar';

function DicaInstalar() {
  const [fechada, setFechada] = useState(() => {
    try {
      return localStorage.getItem(CHAVE_DICA) === '1';
    } catch {
      return false;
    }
  });
  const [android, setAndroid] = useState(podeInstalar());
  useEffect(() => aoPoderInstalar(() => setAndroid(true)), []);
  if (fechada || instalado() || (!ehIos && !android)) return null;
  const fechar = () => {
    setFechada(true);
    try {
      localStorage.setItem(CHAVE_DICA, '1');
    } catch {
      /* sem armazenamento */
    }
  };
  return (
    <div class="cartao dica-instalar">
      {ehIos ? (
        <span>
          <b>Abra como app:</b> no Safari, toque em <b>Compartilhar</b> (o quadrado com a seta) e depois em <b>Adicionar à Tela de Início</b>. Depois jogue sempre pelo ícone: é lá que o progresso fica salvo.
        </span>
      ) : (
        <span>
          <b>Instale o app</b> para abrir direto pelo ícone, mesmo sem internet.
        </span>
      )}
      <div class="linha">
        {!ehIos && (
          <button class="btn btn-primario" onClick={pedirInstalacao}>
            Instalar
          </button>
        )}
        <button class="btn-link" onClick={fechar}>
          Agora não
        </button>
      </div>
    </div>
  );
}

export function BarraNivel({ compacta = false }: { compacta?: boolean }) {
  const { p } = useApp();
  const n = nivelInfo(p.nivelIdx);
  const prox = nivelInfo(p.nivelIdx + 1);
  const pct = Math.min(100, (p.pontosNivel / n.meta) * 100);
  return (
    <div class="cartao nivel-cartao">
      <Insignia idx={p.nivelIdx} tamanho={compacta ? 48 : 60} />
      <div class="info">
        <div class="nivel-nome">
          {n.nome === n.rotulo ? n.rotulo : `${n.rotulo} · ${n.nome}`}
        </div>
        <div class="barra" role="progressbar" aria-valuemin={0} aria-valuemax={n.meta} aria-valuenow={p.pontosNivel}>
          <div style={{ width: `${pct}%` }} />
        </div>
        <div class="barra-rotulo">
          <span>
            {p.pontosNivel} / {n.meta}
          </span>
          <span>→ {prox.rotulo}</span>
        </div>
      </div>
    </div>
  );
}

/** O que a Capi diz quando a Tata toca nela. */
const CUTUCADAS = [
  'Ei, isso faz cócegas!',
  'Já bebeu água hoje? Hidratação também é cuidado.',
  'Higienizou as mãos? Os 5 momentos, hein!',
  'Capivara calma, plantão tranquilo.',
  'Uma questãozinha antes do café?',
  'Você é a melhor enfermeira que eu conheço!',
];

export function Inicio() {
  const app = useApp();
  const { p } = app;
  const [toques, setToques] = useState(0);
  const of = ofensivaVisivel(p);
  const feitas = sessoesHoje(p);
  const metaOk = feitas >= p.metaDiaria;
  const pend = revisoesPendentes(p).length;

  const quem = `${APP.tratamento} ${p.nome}`;
  const saudacoes = [`Bom plantão, ${quem}!`, `Oi, ${quem}! Bora estudar?`, `${quem}, o plantão te espera!`, `Pronta pro plantão, ${quem}?`];
  let humor: Humor = 'base';
  let fala = saudacoes[new Date().getDate() % saudacoes.length];
  if (p.sessoes === 0) fala = `Oi, ${quem}! Eu sou a Capi. Vamos começar?`;
  else if (metaOk) {
    humor = 'descanso';
    fala = 'Meta de hoje cumprida! Quer mais uma?';
  } else if (of.dias >= 2 && !of.feitaHoje) {
    humor = 'ofensiva';
    fala = `${of.dias} dias seguidos! Não deixa a chama apagar.`;
  }
  if (toques > 0) fala = CUTUCADAS[(toques - 1) % CUTUCADAS.length];

  return (
    <div class="tela">
      <div class="topo-inicio">
        <span class={'ofensiva' + (of.feitaHoje ? ' acesa' : '')} title="Dias seguidos estudando">
          <Flame size={24} strokeWidth={2.6} fill={of.feitaHoje ? '#FDBA74' : 'none'} />
          {of.dias}
        </span>
        <span class="subtitulo" style={{ fontWeight: 800 }}>
          {p.xpTotal.toLocaleString('pt-BR')} XP
        </span>
        <button
          class="btn-icone btn-som"
          aria-label={p.config.musica ? 'Desligar música' : 'Ligar música'}
          aria-pressed={p.config.musica}
          onClick={() => app.mutar((x) => void (x.config.musica = !x.config.musica))}
        >
          {p.config.musica ? <Volume2 size={24} strokeWidth={2.4} /> : <VolumeX size={24} strokeWidth={2.4} />}
        </button>
      </div>

      <DicaInstalar />

      <div class="capi-area">
        <div class="balao">{fala}</div>
        <button class="capi-toque" aria-label="Cutucar a Capi" onClick={() => setToques((n) => n + 1)}>
          <Capi key={toques} humor={humor} class={toques ? 'capi cutucada' : 'capi'} />
        </button>
      </div>

      <BarraNivel />

      <button class="btn btn-primario btn-grande" onClick={() => app.iniciar({ modo: 'normal' }, 'Sessão')}>
        {p.sessoes === 0 ? 'Começar' : 'Continuar'}
      </button>

      <div class="meta-dia" aria-label={`Meta do dia: ${Math.min(feitas, p.metaDiaria)} de ${p.metaDiaria} sessões`}>
        Meta do dia
        {Array.from({ length: p.metaDiaria }, (_, i) => (
          <span key={i} class={'ponto-meta' + (i < feitas ? ' feito' : '')} />
        ))}
      </div>

      {pend > 0 && (
        <button class="cartao cartao-revisao" onClick={() => app.iniciar({ modo: 'revisao' }, 'Revisão')}>
          <span class="icone-fundo">
            <RotateCcw size={22} strokeWidth={2.6} />
          </span>
          <span class="espaco">
            {pend} {pend === 1 ? 'questão para revisar' : 'questões para revisar'}
          </span>
        </button>
      )}

      <Modos />
    </div>
  );
}
