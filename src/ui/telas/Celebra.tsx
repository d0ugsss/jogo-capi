import { useEffect, useMemo } from 'preact/hooks';
import { APP, MODOS, nivelInfo } from '../../config';
import { BANCO } from '../../data/banco';
import { TEMAS } from '../../data/catalogo';
import { contarConteudo } from '../../engine/sessao';
import { Capi } from '../Capi';
import { Insignia } from '../Insignia';
import { tocar, vibrar } from '../som';

const CORES = ['#14B8A6', '#FF6B6B', '#FFC857', '#8ECAE6', '#6366F1', '#22C55E'];

export function Celebra({ idx, som, fechar }: { idx: number; som: boolean; fechar: () => void }) {
  const n = nivelInfo(idx);
  const novos = TEMAS.filter((t) => t.nivel === idx && contarConteudo(BANCO, t.id) > 0);
  const modos = MODOS.filter((m) => m.nivel === idx);
  const msg = APP.mensagensNivel[n.id];
  const confete = useMemo(
    () =>
      Array.from({ length: 40 }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 0.8,
        dur: 2.2 + Math.random() * 1.8,
        cor: CORES[i % CORES.length],
        rot: Math.random() * 360,
      })),
    [idx],
  );

  useEffect(() => {
    tocar('nivel', som);
    vibrar([40, 60, 40, 60, 120], true);
  }, [idx]);

  return (
    <div class="celebra" role="dialog" aria-label={`Novo nível: ${n.rotulo}`}>
      {confete.map((c, i) => (
        <span
          key={i}
          class="confete"
          style={{ left: `${c.left}%`, background: c.cor, animationDelay: `${c.delay}s`, animationDuration: `${c.dur}s`, transform: `rotate(${c.rot}deg)` }}
        />
      ))}
      <Insignia idx={idx} tamanho={190} class="insignia-grande" />
      <p class="etiqueta">Novo nível!</p>
      <h1>
        {n.rotulo}
        {n.nome !== n.rotulo && (
          <>
            <br />
            {n.nome}
          </>
        )}
      </h1>
      {msg && <p style={{ fontWeight: 800, fontSize: '18px' }}>{msg}</p>}
      {modos.length > 0 && (
        <p class="novos" style={{ fontWeight: 900 }}>
          Novo desafio: {modos.map((m) => m.nome).join(' · ')}
        </p>
      )}
      {novos.length > 0 ? (
        <p class="novos">Temas liberados: {novos.map((t) => t.nome).join(' · ')}</p>
      ) : (
        <p class="novos">A partir de agora vêm mais questões difíceis: valem mais pontos.</p>
      )}
      <Capi humor="nivel" class="capi pequena" />
      <button class="btn btn-primario btn-grande" onClick={fechar} style={{ maxWidth: '420px' }}>
        Continuar
      </button>
    </div>
  );
}
