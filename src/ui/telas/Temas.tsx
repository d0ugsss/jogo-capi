import { ChevronLeft, Lock } from 'lucide-preact';
import { useEffect, useState } from 'preact/hooks';
import { nivelInfo } from '../../config';
import { BANCO } from '../../data/banco';
import { MENUS, type Menu } from '../../data/catalogo';
import { contarConteudo } from '../../engine/sessao';
import { useApp } from '../contexto';
import { COR_MENU, IconeTema } from '../icones';
import { Img } from '../Img';

export function Temas() {
  const app = useApp();
  const [aberto, setAberto] = useState<Menu | null>(null);

  useEffect(() => {
    if (!aberto) return;
    app.aoVoltar(() => {
      setAberto(null);
      return true;
    });
    return () => app.aoVoltar(null);
  }, [aberto]);

  if (aberto) return <ListaTemas menu={aberto} voltar={() => setAberto(null)} />;

  const { p } = app;
  return (
    <div class="tela">
      <h1 class="titulo-tela">Temas</h1>
      <div class="grade-menus">
        {MENUS.map((m) => {
          const abertos = m.temas.filter((t) => t.nivel <= p.nivelIdx).length;
          return (
            <button key={m.id} class="menu-cartao" onClick={() => setAberto(m)}>
              <div class="menu-img">
                <Img
                  nome={`menu-${m.id}`}
                  class="insignia-img"
                  alt=""
                  reserva={
                    <div class="ilustra" style={{ background: COR_MENU[m.id] }}>
                      <IconeTema nome={m.icone} size={40} />
                    </div>
                  }
                />
              </div>
              {m.nome}
              <small>{abertos === m.temas.length ? `${m.temas.length} temas` : `${abertos} de ${m.temas.length} abertos`}</small>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ListaTemas({ menu, voltar }: { menu: Menu; voltar: () => void }) {
  const app = useApp();
  const { p } = app;
  return (
    <div class="tela">
      <div class="voltar">
        <button class="btn-icone" aria-label="Voltar" onClick={voltar}>
          <ChevronLeft size={28} strokeWidth={3} />
        </button>
        <h1 class="titulo-tela">{menu.nome}</h1>
      </div>
      <div class="lista-temas">
        {menu.temas.map((t) => {
          const livre = t.nivel <= p.nivelIdx;
          const qtd = contarConteudo(BANCO, t.id);
          const st = p.porTema[t.id];
          let sub = '';
          if (!livre) sub = `Libera no ${nivelInfo(t.nivel).rotulo}`;
          else if (!qtd) sub = 'Em preparo: chega numa próxima atualização';
          else if (st?.r) sub = `${st.r} respondidas · ${Math.round((st.a / st.r) * 100)}% de acerto`;
          else sub = 'Toque para começar';
          return (
            <button key={t.id} class="tema-item" disabled={!livre || !qtd} onClick={() => app.iniciar({ modo: 'normal', temas: [t.id] }, t.nome)}>
              <span class="tema-icone" style={{ background: livre ? COR_MENU[menu.id] : '#94A3B8' }}>
                {livre ? <IconeTema nome={t.icone} /> : <Lock size={22} strokeWidth={2.6} />}
              </span>
              <span class="espaco">
                <div class="tema-nome">{t.nome}</div>
                <div class="tema-sub">{sub}</div>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
