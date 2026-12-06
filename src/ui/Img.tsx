import type { ComponentChildren } from 'preact';
import { useState } from 'preact/hooks';

/** Imagens que já falharam nesta visita: evita piscar tentando de novo. */
const falhas = new Set<string>();

/**
 * Mostra public/img/<nome>.png. Enquanto a imagem não existir (as ilustrações ainda vão chegar),
 * mostra o desenho feito em código passado em `reserva`.
 */
export function Img({ nome, alt = '', class: cls, reserva }: { nome: string; alt?: string; class?: string; reserva: ComponentChildren }) {
  const [erro, setErro] = useState(falhas.has(nome));
  if (erro) return <>{reserva}</>;
  return (
    <img
      src={`./img/${nome}.png`}
      alt={alt}
      class={cls}
      draggable={false}
      onError={() => {
        falhas.add(nome);
        setErro(true);
      }}
    />
  );
}
