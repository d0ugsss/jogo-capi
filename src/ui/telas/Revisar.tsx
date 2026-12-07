import { revisoesAtivas, revisoesPendentes } from '../../engine/progresso';
import { Capi } from '../Capi';
import { useApp } from '../contexto';

export function Revisar() {
  const app = useApp();
  const { p } = app;
  const pend = revisoesPendentes(p).length;
  const ativas = revisoesAtivas(p);
  const total = Object.keys(p.revisao).length;

  return (
    <div class="tela revisar" style={{ textAlign: 'center' }}>
      <h1 class="titulo-tela" style={{ textAlign: 'left' }}>
        Revisar
      </h1>
      <div class="capi-area">
        <Capi humor={pend ? 'revisao' : 'descanso'} />
      </div>
      {pend > 0 ? (
        <>
          <h2>
            {pend} {pend === 1 ? 'questão' : 'questões'} para hoje
          </h2>
          <p class="subtitulo">O que você errou volta depois de 1, 3, 7 e 14 dias, até ficar firme na memória.</p>
          <button class="btn btn-primario btn-grande" onClick={() => app.iniciar({ modo: 'revisao' }, 'Revisão')}>
            Revisar agora
          </button>
        </>
      ) : (
        <>
          <h2>Tudo em dia!</h2>
          <p class="subtitulo">
            {total
              ? `${ativas || total} ${(ativas || total) === 1 ? 'questão está' : 'questões estão'} na fila e voltam no dia certo.`
              : 'Quando você errar uma questão, ela aparece aqui nos dias certos para você fixar.'}
          </p>
        </>
      )}
    </div>
  );
}
