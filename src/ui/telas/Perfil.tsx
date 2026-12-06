import { Award, ClipboardCheck, Download, Flame, Flag, Music, Share2, Siren, Smartphone, Target, Trash2, Trophy, Upload, Zap } from 'lucide-preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { APP, nivelInfo } from '../../config';
import { TEMAS } from '../../data/catalogo';
import { apagar, exportar, importar, type Progresso } from '../../engine/progresso';
import { hoje } from '../../engine/datas';
import { useApp } from '../contexto';
import { BarraNivel } from './Inicio';

import { aoPoderInstalar, ehIos, instalado as estaInstalado, pedirInstalacao, podeInstalar as temConvite } from '../instalar';

const temVibracao = 'vibrate' in navigator;

export function Perfil({ aoApagar, aoImportar }: { aoApagar: () => void; aoImportar: (p: Progresso) => void }) {
  const app = useApp();
  const { p } = app;
  const [confirmar, setConfirmar] = useState<'apagar' | null>(null);
  const [restaurar, setRestaurar] = useState<Progresso | null>(null);
  const [podeInstalar, setPodeInstalar] = useState(temConvite());
  const arquivo = useRef<HTMLInputElement>(null);
  const instalado = estaInstalado();
  const ios = ehIos;

  useEffect(() => aoPoderInstalar(() => setPodeInstalar(true)), []);

  const pct = p.respondidas ? Math.round((p.acertos / p.respondidas) * 100) : 0;
  const temas = TEMAS.filter((t) => p.porTema[t.id]?.r).sort((a, b) => p.porTema[b.id].r - p.porTema[a.id].r);

  const salvarCopia = async () => {
    const nomeArq = `capi-enfermagem-progresso-${hoje()}.json`;
    const blob = new Blob([exportar(p)], { type: 'application/json' });
    const file = new File([blob], nomeArq, { type: 'application/json' });
    try {
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title: 'Progresso do Capi Enfermagem' });
        return;
      }
    } catch (e) {
      if ((e as Error).name === 'AbortError') return;
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = nomeArq;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    app.toast('Cópia salva nos downloads');
  };

  const abrirCopia = async (f: File) => {
    try {
      setRestaurar(importar(await f.text()));
    } catch (e) {
      app.toast((e as Error).message || 'Arquivo inválido');
    }
  };

  const enviarReportes = async () => {
    const texto = 'Reportes do Capi Enfermagem:\n\n' + p.reportes.map((r, i) => `${i + 1}. ${r.texto}\n(${r.chave}, ${r.quando.slice(0, 10)})`).join('\n\n');
    try {
      if (navigator.share) {
        await navigator.share({ text: texto });
        return;
      }
    } catch (e) {
      if ((e as Error).name === 'AbortError') return;
    }
    await navigator.clipboard?.writeText(texto);
    app.toast('Copiado! Cole numa mensagem.');
  };

  return (
    <div class="tela">
      <h1 class="titulo-tela">
        {APP.tratamento} {p.nome}
      </h1>
      <BarraNivel compacta />

      <div class="grade-stats">
        <Stat icone={<Zap size={24} color="#F59E0B" />} valor={p.xpTotal.toLocaleString('pt-BR')} rotulo="XP total" />
        <Stat icone={<Flame size={24} color="#F97316" />} valor={`${p.ofensiva.recorde}`} rotulo="Recorde de dias" />
        <Stat icone={<Target size={24} color="#14B8A6" />} valor={`${pct}%`} rotulo={`de ${p.respondidas} respondidas`} />
        <Stat icone={<Trophy size={24} color="#6366F1" />} valor={`${p.melhorCombo}`} rotulo="Melhor combo" />
      </div>

      {(p.recordes.relampago > 0 || p.recordes.critico > 0 || p.recordes.simulado > 0) && (
        <div class="grade-stats">
          {p.recordes.relampago > 0 && <Stat icone={<Zap size={24} color="#F59E0B" />} valor={`${p.recordes.relampago}`} rotulo="Recorde no Relâmpago" />}
          {p.recordes.critico > 0 && <Stat icone={<Siren size={24} color="#E11D48" />} valor={`${p.recordes.critico}/10`} rotulo="Recorde no Plantão Crítico" />}
          {p.recordes.simulado > 0 && <Stat icone={<ClipboardCheck size={24} color="#6366F1" />} valor={`${p.recordes.simulado}/20`} rotulo="Recorde no Simulado" />}
        </div>
      )}

      {temas.length > 0 && (
        <>
          <h2 class="secao">Por tema</h2>
          <div class="cartao" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {temas.map((t) => {
              const s = p.porTema[t.id];
              const v = Math.round((s.a / s.r) * 100);
              return (
                <div key={t.id} class="tema-stat">
                  <div class="linha">
                    <span class="espaco">{t.nome}</span>
                    <span>{v}%</span>
                  </div>
                  <div class="barra" style={{ marginTop: 0, height: '10px' }}>
                    <div style={{ width: `${v}%`, background: v >= 70 ? undefined : v >= 50 ? '#F59E0B' : '#F43F5E' }} />
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      <h2 class="secao">Ajustes</h2>
      <div class="cartao" style={{ padding: '4px 16px' }}>
        <button class="ajuste" onClick={() => app.mutar((x) => void (x.config.som = !x.config.som))}>
          <span class="espaco">Sons</span>
          <span class={'chave' + (p.config.som ? ' ligada' : '')} role="switch" aria-checked={p.config.som} />
        </button>
        <button class="ajuste" onClick={() => app.mutar((x) => void (x.config.musica = !x.config.musica))}>
          <span class="espaco">Música de fundo</span>
          <span class={'chave' + (p.config.musica ? ' ligada' : '')} role="switch" aria-checked={p.config.musica} />
        </button>
        {temVibracao && (
          <button class="ajuste" onClick={() => app.mutar((x) => void (x.config.vibrar = !x.config.vibrar))}>
            <span class="espaco">Vibrar ao errar</span>
            <span class={'chave' + (p.config.vibrar ? ' ligada' : '')} role="switch" aria-checked={p.config.vibrar} />
          </button>
        )}
        <div class="ajuste">
          <span class="espaco">Meta diária (sessões)</span>
          <div class="segmentado">
            {[1, 2, 3].map((n) => (
              <button key={n} class={p.metaDiaria === n ? 'ativo' : ''} onClick={() => app.mutar((x) => void (x.metaDiaria = n))}>
                {n}
              </button>
            ))}
          </div>
        </div>
      </div>

      {!instalado && (
        <div class="cartao" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div class="linha" style={{ fontWeight: 900 }}>
            <Smartphone size={22} /> Instalar no celular
          </div>
          {podeInstalar ? (
            <button class="btn btn-secundario" onClick={pedirInstalacao}>
              Instalar app
            </button>
          ) : (
            <p class="subtitulo" style={{ margin: 0 }}>
              {ios
                ? 'No Safari, toque em Compartilhar e depois em "Adicionar à Tela de Início". No iPhone, o app instalado tem progresso separado do Safari: faça uma cópia antes e restaure no app.'
                : 'No Chrome, toque no menu ⋮ e depois em "Adicionar à tela inicial" ou "Instalar app".'}
            </p>
          )}
        </div>
      )}

      <h2 class="secao">Cópia de segurança</h2>
      <p class="subtitulo" style={{ marginTop: '-8px' }}>
        O progresso fica salvo neste aparelho. Guarde uma cópia de vez em quando (no Drive ou no WhatsApp) para não perder ao trocar de celular.
      </p>
      <button class="btn btn-secundario" onClick={salvarCopia}>
        <Download size={20} /> Salvar cópia
      </button>
      <button class="btn btn-secundario" onClick={() => arquivo.current?.click()}>
        <Upload size={20} /> Restaurar cópia
      </button>
      <input
        ref={arquivo}
        type="file"
        accept="application/json,.json"
        hidden
        onChange={(e) => {
          const f = (e.currentTarget as HTMLInputElement).files?.[0];
          if (f) void abrirCopia(f);
          (e.currentTarget as HTMLInputElement).value = '';
        }}
      />

      {p.reportes.length > 0 && (
        <>
          <h2 class="secao">
            <Flag size={18} /> Erros reportados ({p.reportes.length})
          </h2>
          <button class="btn btn-secundario" onClick={enviarReportes}>
            <Share2 size={20} /> Enviar reportes
          </button>
        </>
      )}

      <button class="btn-link" style={{ color: '#E11D48', alignSelf: 'center' }} onClick={() => setConfirmar('apagar')}>
        <Trash2 size={16} style={{ verticalAlign: '-2px' }} /> Apagar progresso
      </button>

      <p class="rodape-perfil">
        <Award size={14} style={{ verticalAlign: '-2px' }} /> O Capi Enfermagem é um jogo de estudo. Não substitui o protocolo da instituição: se o protocolo local for diferente, vale o local.
      </p>
      <p class="rodape-perfil">
        <Music size={14} style={{ verticalAlign: '-2px' }} /> Músicas em domínio público (CC0), do OpenGameArt: lo-fi de Holizna e "Time Constraints" de tapatilorenzo.
      </p>

      {restaurar && (
        <div class="veu" onClick={() => setRestaurar(null)}>
          <div class="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Restaurar esta cópia?</h2>
            <p class="subtitulo">
              Progresso de {restaurar.nome}: {nivelInfo(restaurar.nivelIdx).rotulo}, {restaurar.xpTotal.toLocaleString('pt-BR')} XP. O progresso atual deste aparelho será substituído.
            </p>
            <button
              class="btn btn-primario"
              onClick={() => {
                aoImportar(restaurar);
                setRestaurar(null);
                app.toast('Progresso restaurado!');
              }}
            >
              Restaurar
            </button>
            <button class="btn btn-secundario" onClick={() => setRestaurar(null)}>
              Cancelar
            </button>
          </div>
        </div>
      )}

      {confirmar === 'apagar' && (
        <div class="veu" onClick={() => setConfirmar(null)}>
          <div class="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Apagar todo o progresso?</h2>
            <p class="subtitulo">Pontos, níveis, ofensiva e revisões deste aparelho serão apagados. Não dá para desfazer.</p>
            <button class="btn btn-primario" onClick={() => setConfirmar(null)}>
              Cancelar
            </button>
            <button
              class="btn btn-erro"
              onClick={() => {
                apagar();
                aoApagar();
              }}
            >
              Apagar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Stat({ icone, valor, rotulo }: { icone: preact.ComponentChildren; valor: string; rotulo: string }) {
  return (
    <div class="stat">
      {icone}
      <div>
        <b>{valor}</b>
        <span>{rotulo}</span>
      </div>
    </div>
  );
}
