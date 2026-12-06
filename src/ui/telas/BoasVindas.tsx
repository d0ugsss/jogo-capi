import { useRef, useState } from 'preact/hooks';
import { APP } from '../../config';
import { importar, novoProgresso, type Progresso } from '../../engine/progresso';
import { Capi } from '../Capi';
import { Img } from '../Img';

export function BoasVindas({ comecar }: { comecar: (p: Progresso) => void }) {
  const [erro, setErro] = useState('');
  const arquivo = useRef<HTMLInputElement>(null);

  return (
    <div class="tela sem-abas boas-vindas">
      <div>
        <div class="marca">{APP.nome}</div>
        <p class="subtitulo" style={{ fontSize: '17px', fontWeight: 700 }}>
          Intensivo de enfermagem, 5 minutos por dia.
        </p>
      </div>
      <div class="capi-area">
        <Img nome="abertura" class="abertura" reserva={<Capi humor="base" />} />
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          comecar(novoProgresso(APP.nomePadrao));
        }}
      >
        <p class="saudacao">
          Oi, {APP.tratamento} {APP.nomePadrao}!<br />
          Eu sou a Capi e vou te acompanhar nos plantões de estudo.
        </p>
        <button class="btn btn-primario btn-grande" type="submit">
          Começar
        </button>
        <button type="button" class="btn-link" onClick={() => arquivo.current?.click()}>
          Já tenho uma cópia do progresso
        </button>
        {erro && <p style={{ color: '#E11D48', fontWeight: 700 }}>{erro}</p>}
        <input
          ref={arquivo}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={async (e) => {
            const f = (e.currentTarget as HTMLInputElement).files?.[0];
            if (!f) return;
            try {
              comecar(importar(await f.text()));
            } catch (err) {
              setErro((err as Error).message || 'Arquivo inválido');
            }
          }}
        />
      </form>
    </div>
  );
}
