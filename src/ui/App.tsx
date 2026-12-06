import { House, LayoutGrid, RotateCcw, User } from 'lucide-preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { carregar, pedirPersistencia, revisoesPendentes, salvar, type Progresso } from '../engine/progresso';
import type { OpcoesSessao } from '../engine/sessao';
import { Contexto, type Aba, type Ctx, type ResumoSessao } from './contexto';
import { musicaLigada } from './musica';
import { BoasVindas } from './telas/BoasVindas';
import { Celebra } from './telas/Celebra';
import { Inicio } from './telas/Inicio';
import { Perfil } from './telas/Perfil';
import { Resultado } from './telas/Resultado';
import { Revisar } from './telas/Revisar';
import { Sessao } from './telas/Sessao';
import { Temas } from './telas/Temas';

type Tela = { tipo: 'abas' } | { tipo: 'sessao'; op: OpcoesSessao; titulo: string; n: number } | { tipo: 'resultado'; r: ResumoSessao };

export function App() {
  const pRef = useRef<Progresso | null>(carregar());
  const [p, setP] = useState<Progresso | null>(pRef.current);
  const [tela, setTela] = useState<Tela>({ tipo: 'abas' });
  const [aba, setAba] = useState<Aba>('inicio');
  const [fila, setFila] = useState<number[]>([]);
  const [aviso, setAviso] = useState<string | null>(null);
  const voltarRef = useRef<(() => boolean) | null>(null);
  const estadoRef = useRef({ tela, aba });
  estadoRef.current = { tela, aba };
  const contador = useRef(0);

  // Botão Voltar do celular: fecha o que estiver aberto em vez de sair do app.
  useEffect(() => {
    history.pushState({ plantao: 1 }, '');
    const aoVoltar = () => {
      let tratou = voltarRef.current ? voltarRef.current() : false;
      const { tela: t, aba: a } = estadoRef.current;
      if (!tratou && t.tipo === 'abas' && a !== 'inicio') {
        setAba('inicio');
        tratou = true;
      }
      if (tratou) history.pushState({ plantao: 1 }, '');
    };
    window.addEventListener('popstate', aoVoltar);
    return () => window.removeEventListener('popstate', aoVoltar);
  }, []);

  useEffect(() => {
    musicaLigada(p?.config.musica ?? true);
  }, [p?.config.musica]);

  useEffect(() => {
    if (!aviso) return;
    const t = setTimeout(() => setAviso(null), 2600);
    return () => clearTimeout(t);
  }, [aviso]);

  const definir = (novo: Progresso) => {
    pRef.current = novo;
    salvar(novo);
    setP(novo);
  };

  if (!p) {
    return (
      <BoasVindas
        comecar={(novo) => {
          definir(novo);
          void pedirPersistencia();
        }}
      />
    );
  }

  const ctx: Ctx = {
    p,
    mutar: (fn) => {
      const novo = structuredClone(pRef.current!);
      const r = fn(novo);
      definir(novo);
      return r;
    },
    iniciar: (op, titulo) => {
      contador.current += 1;
      setTela({ tipo: 'sessao', op, titulo, n: contador.current });
    },
    fimSessao: (r) => setTela({ tipo: 'resultado', r }),
    sairSessao: () => {
      setTela({ tipo: 'abas' });
    },
    celebrar: (niveis) => setFila((f) => [...f, ...niveis]),
    toast: (m) => setAviso(m),
    aoVoltar: (fn) => {
      voltarRef.current = fn;
    },
    irAba: (a) => {
      setTela({ tipo: 'abas' });
      setAba(a);
    },
  };

  const pend = revisoesPendentes(p).length;

  return (
    <Contexto.Provider value={ctx}>
      {tela.tipo === 'sessao' && <Sessao key={tela.n} op={tela.op} titulo={tela.titulo} />}
      {tela.tipo === 'resultado' && (
        <Resultado
          r={tela.r}
          voltar={() => {
            setAba('inicio');
            setTela({ tipo: 'abas' });
          }}
        />
      )}
      {tela.tipo === 'abas' && (
        <>
          {aba === 'inicio' && <Inicio />}
          {aba === 'temas' && <Temas />}
          {aba === 'revisar' && <Revisar />}
          {aba === 'perfil' && (
            <Perfil
              aoApagar={() => {
                pRef.current = null;
                setP(null);
                setAba('inicio');
              }}
              aoImportar={(novo) => {
                definir(novo);
                setAba('inicio');
              }}
            />
          )}
          <nav class="abas" aria-label="Navegação">
            <BotaoAba aba="inicio" atual={aba} rotulo="Início" icone={<House size={26} strokeWidth={2.4} />} ir={setAba} />
            <BotaoAba aba="temas" atual={aba} rotulo="Temas" icone={<LayoutGrid size={26} strokeWidth={2.4} />} ir={setAba} />
            <BotaoAba aba="revisar" atual={aba} rotulo="Revisar" icone={<RotateCcw size={26} strokeWidth={2.4} />} ir={setAba} badge={pend} />
            <BotaoAba aba="perfil" atual={aba} rotulo="Perfil" icone={<User size={26} strokeWidth={2.4} />} ir={setAba} />
          </nav>
        </>
      )}
      {fila.length > 0 && <Celebra key={fila[0]} idx={fila[0]} som={p.config.som} fechar={() => setFila((f) => f.slice(1))} />}
      {aviso && <div class="toast">{aviso}</div>}
    </Contexto.Provider>
  );
}

function BotaoAba({ aba, atual, rotulo, icone, ir, badge = 0 }: { aba: Aba; atual: Aba; rotulo: string; icone: preact.ComponentChildren; ir: (a: Aba) => void; badge?: number }) {
  return (
    <button class={'aba' + (aba === atual ? ' ativa' : '')} aria-current={aba === atual ? 'page' : undefined} onClick={() => ir(aba)}>
      {icone}
      {rotulo}
      {badge > 0 && <span class="bolinha">{badge > 99 ? '99+' : badge}</span>}
    </button>
  );
}
