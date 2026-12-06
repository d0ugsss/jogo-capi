import { Flame } from 'lucide-preact';
import { useEffect } from 'preact/hooks';
import { RELAMPAGO, nivelInfo } from '../../config';
import { ofensivaVisivel, sessoesHoje } from '../../engine/progresso';
import { Capi, type Humor } from '../Capi';
import { useApp, type ResumoSessao } from '../contexto';
import { BarraNivel } from './Inicio';

export function Resultado({ r, voltar }: { r: ResumoSessao; voltar: () => void }) {
  const app = useApp();
  const { p } = app;
  const of = ofensivaVisivel(p);
  const falta = nivelInfo(p.nivelIdx).meta - p.pontosNivel;
  const prox = nivelInfo(p.nivelIdx + 1);
  const taxa = r.total ? r.acertos / r.total : 0;
  const metaHoje = sessoesHoje(p) === p.metaDiaria;

  useEffect(() => {
    app.aoVoltar(() => {
      voltar();
      return true;
    });
    return () => app.aoVoltar(null);
  }, []);

  const modo = r.op.modo;
  let titulo = r.perfeita ? 'Sessão perfeita!' : taxa >= 0.7 ? 'Muito bem!' : taxa >= 0.4 ? 'Bom treino!' : 'Errar faz parte!';
  let sub =
    taxa >= 0.4
      ? `${r.titulo === 'Revisão' ? 'Revisão' : 'Sessão'} concluída.`
      : 'As questões erradas voltam na revisão para você fixar.';
  let humor: Humor = taxa >= 0.7 ? 'acerto' : 'erro';
  if (modo === 'relampago') {
    titulo = `${r.acertos} ${r.acertos === 1 ? 'acerto' : 'acertos'} em ${RELAMPAGO.segundos} s!`;
    sub = `Você respondeu ${r.total} ${r.total === 1 ? 'questão' : 'questões'}.`;
    humor = r.acertos >= 8 ? 'acerto' : 'base';
  } else if (modo === 'critico') {
    const venceu = r.acertos >= 8;
    titulo = venceu ? 'Plantão sobrevivido!' : 'Plantão puxado!';
    sub = venceu ? 'Questões difíceis e relógio correndo, e você deu conta.' : 'Com 8 acertos você sobrevive ao plantão e ganha bônus.';
    humor = venceu ? 'nivel' : 'preocupada';
  } else if (modo === 'simulado') {
    titulo = `Simulado: ${Math.round(taxa * 100)}%`;
    sub = taxa >= 0.7 ? 'Ótimo resultado. Confira a correção abaixo.' : 'Confira a correção abaixo: as erradas voltam na revisão.';
  }
  const especial = modo === 'relampago' || modo === 'critico' || modo === 'simulado';

  return (
    <div class="tela sem-abas resultado">
      <Capi humor={humor} />
      <h1 class="titulo-tela">{titulo}</h1>
      <p class="subtitulo" style={{ marginTop: '-8px' }}>
        {sub}
      </p>
      <div class="grade-numeros">
        <div class="numero verde">
          <b>
            {r.acertos}/{r.total}
          </b>
          <span>acertos</span>
        </div>
        <div class="numero amarelo">
          <b>{r.pontos >= 0 ? `+${r.pontos}` : `−${-r.pontos}`}</b>
          <span>pontos</span>
        </div>
        <div class="numero laranja">
          <b>{r.comboMax}</b>
          <span>combo</span>
        </div>
      </div>
      {r.recorde && <span class="bonus-tag" style={{ alignSelf: 'center' }}>Novo recorde!</span>}
      {r.bonus.length > 0 && (
        <div class="linha" style={{ flexWrap: 'wrap', justifyContent: 'center' }}>
          {r.bonus.map((b, i) => (
            <span key={i} class="bonus-tag" style={{ alignSelf: 'center' }}>
              {b.motivo} +{b.pts}
            </span>
          ))}
        </div>
      )}
      <div style={{ width: '100%', textAlign: 'left' }}>
        <BarraNivel compacta />
      </div>
      <p class="subtitulo" style={{ fontWeight: 800 }}>
        Faltam {falta} pontos para o {prox.rotulo}.
      </p>
      <div class={'ofensiva' + (of.feitaHoje ? ' acesa' : '')} style={{ fontWeight: 900 }}>
        <Flame size={22} strokeWidth={2.6} fill="#FDBA74" /> {of.dias} {of.dias === 1 ? 'dia seguido' : 'dias seguidos'}
        {metaHoje && ' · meta do dia cumprida!'}
      </div>
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '8px' }}>
        <button class="btn btn-primario btn-grande" onClick={() => app.iniciar(r.op.modo === 'revisao' ? { modo: 'normal' } : r.op, r.op.modo === 'revisao' ? 'Sessão' : r.titulo)}>
          {especial ? 'Jogar de novo' : 'Mais uma sessão'}
        </button>
        <button class="btn btn-secundario" onClick={voltar}>
          Voltar ao início
        </button>
      </div>
      {r.correcao && (
        <div class="correcao">
          <h2 class="secao">Correção</h2>
          {r.correcao.map((c, i) => (
            <div key={i} class={'cartao correcao-item' + (c.correta ? ' ok' : '')}>
              <b>
                {i + 1}. {c.enunciado}
              </b>
              <span class="certa">
                {c.correta ? '✓ Você acertou: ' : '✗ Resposta certa: '}
                {c.certaTexto}
              </span>
              {!c.correta && <span>{c.explica}</span>}
              <span class="fonte">Fonte: {c.fonte}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
