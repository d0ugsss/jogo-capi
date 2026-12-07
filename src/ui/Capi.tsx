import { Img } from './Img';

export type Humor = 'base' | 'acerto' | 'erro' | 'pensando' | 'nivel' | 'ofensiva' | 'descanso' | 'revisao' | 'tchau' | 'preocupada';

/** A Capi: usa capi-<humor>.png quando existir; até lá, um desenho simples em SVG. */
export function Capi({ humor = 'base', class: cls = 'capi' }: { humor?: Humor; class?: string }) {
  const classe = `${cls} humor-${humor}`;
  return <Img nome={`capi-${humor}`} class={classe} alt="Capi, a capivara mascote" reserva={<CapiSvg humor={humor} class={classe} />} />;
}

const PELO = '#B5835A';
const PELO_ESC = '#946642';
const LINHA = '#1E293B';

function CapiSvg({ humor, class: cls }: { humor: Humor; class: string }) {
  const feliz = humor === 'acerto' || humor === 'nivel';
  const preocupada = humor === 'preocupada';
  const dormindo = humor === 'descanso';
  const olharCima = humor === 'pensando';
  const bracoCima = humor === 'acerto';
  const acenando = humor === 'base' || humor === 'tchau';
  return (
    <svg class={cls} viewBox="0 0 200 200" role="img" aria-label="Capi, a capivara mascote">
      <ellipse cx="100" cy="192" rx="56" ry="6" fill="rgb(30 41 59 / 10%)" />
      {/* braços */}
      {bracoCima ? (
        <>
          <ellipse cx="46" cy="112" rx="11" ry="24" transform="rotate(-25 46 112)" fill={PELO} stroke={LINHA} stroke-width="2.5" />
          <ellipse cx="154" cy="112" rx="11" ry="24" transform="rotate(25 154 112)" fill={PELO} stroke={LINHA} stroke-width="2.5" />
        </>
      ) : acenando ? (
        <ellipse cx="156" cy="118" rx="11" ry="22" transform="rotate(30 156 118)" fill={PELO} stroke={LINHA} stroke-width="2.5" />
      ) : null}
      {/* corpo com pijama */}
      <path d="M48 190 C46 150 62 128 100 128 C138 128 154 150 152 190 Z" fill="#14B8A6" stroke={LINHA} stroke-width="2.5" />
      <path d="M84 130 L100 152 L116 130" fill="none" stroke="#0F766E" stroke-width="3" stroke-linejoin="round" />
      <rect x="112" y="160" width="20" height="14" rx="3" fill="#0F766E" />
      {humor === 'nivel' && (
        <g>
          <path d="M92 130 L100 150 L108 130" fill="#FF6B6B" />
          <circle cx="100" cy="160" r="13" fill="#FFC857" stroke={LINHA} stroke-width="2.5" />
          <path d="M100 152 l3 6 6 1 -4.5 4 1 6 -5.5 -3 -5.5 3 1 -6 -4.5 -4 6 -1z" fill="#fff" />
        </g>
      )}
      {humor === 'revisao' && (
        <g>
          <rect x="70" y="142" width="44" height="46" rx="5" fill="#FFF8F1" stroke={LINHA} stroke-width="2.5" />
          <rect x="83" y="137" width="18" height="9" rx="3" fill="#8ECAE6" stroke={LINHA} stroke-width="2" />
          <path d="M78 158h28M78 167h28M78 176h18" stroke="#94A3B8" stroke-width="3" stroke-linecap="round" />
        </g>
      )}
      {/* estetoscópio */}
      {humor !== 'nivel' && humor !== 'revisao' && (
        <g fill="none" stroke="#334155" stroke-width="3" stroke-linecap="round">
          <path d="M78 132 C76 150 88 160 100 160 C112 160 124 150 122 132" />
          <circle cx="100" cy="166" r="5" fill="#94A3B8" />
        </g>
      )}
      {/* orelhas */}
      <circle cx="62" cy="44" r="9" fill={PELO_ESC} stroke={LINHA} stroke-width="2.5" />
      <circle cx="138" cy="44" r="9" fill={PELO_ESC} stroke={LINHA} stroke-width="2.5" />
      {/* cabeça (bloco arredondado, como a capivara) */}
      <rect x="44" y="38" width="112" height="98" rx="42" fill={PELO} stroke={LINHA} stroke-width="2.5" />
      {/* touca */}
      <path d="M50 66 C52 42 74 30 100 30 C126 30 148 42 150 66 C128 58 72 58 50 66 Z" fill="#FF6B6B" stroke={LINHA} stroke-width="2.5" stroke-linejoin="round" />
      <path d="M64 52 C82 46 118 46 136 52" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round" />
      {/* focinho grande e quadrado */}
      <rect x="60" y="86" width="80" height="46" rx="23" fill={PELO_ESC} stroke={LINHA} stroke-width="2.5" />
      <ellipse cx="88" cy="99" rx="4.5" ry="3.2" fill={LINHA} transform="rotate(-15 88 99)" />
      <ellipse cx="112" cy="99" rx="4.5" ry="3.2" fill={LINHA} transform="rotate(15 112 99)" />
      <path
        d={
          feliz
            ? 'M100 106 v4 M88 113 Q100 128 112 113 Z'
            : preocupada
              ? 'M100 106 v4 M90 121 Q95 115 100 119 Q105 115 110 121'
              : 'M100 106 v6 M90 114 Q95 120 100 113 Q105 120 110 114'
        }
        fill={feliz ? '#7F1D1D' : 'none'}
        stroke={LINHA}
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      {/* bochechas */}
      <ellipse cx="62" cy="84" rx="7" ry="5" fill="#FF6B6B" opacity=".35" />
      <ellipse cx="138" cy="84" rx="7" ry="5" fill="#FF6B6B" opacity=".35" />
      {/* olhos pequenos e altos */}
      {dormindo || feliz ? (
        <g fill="none" stroke={LINHA} stroke-width="3.2" stroke-linecap="round">
          <path d={dormindo ? 'M68 74 Q75 79 82 74' : 'M68 76 Q75 68 82 76'} />
          <path d={dormindo ? 'M118 74 Q125 79 132 74' : 'M118 76 Q125 68 132 76'} />
        </g>
      ) : (
        <g>
          <circle cx="75" cy="74" r="6.5" fill={LINHA} />
          <circle cx="125" cy="74" r="6.5" fill={LINHA} />
          <circle cx={olharCima ? 77 : 77.5} cy={olharCima ? 70 : 72} r="2.2" fill="#fff" />
          <circle cx={olharCima ? 127 : 127.5} cy={olharCima ? 70 : 72} r="2.2" fill="#fff" />
        </g>
      )}
      {humor === 'erro' && <path d="M66 62 Q74 58 82 61 M118 61 Q126 58 134 62" stroke={LINHA} stroke-width="2.5" fill="none" stroke-linecap="round" />}
      {preocupada && (
        <g>
          <path d="M66 60 Q72 64 82 63 M118 63 Q128 64 134 60" stroke={LINHA} stroke-width="2.6" fill="none" stroke-linecap="round" />
          <path d="M148 58 C144 66 146 72 150 72 C154 72 155 66 148 58 Z" fill="#8ECAE6" stroke={LINHA} stroke-width="1.8" />
          <rect x="24" y="118" width="30" height="30" rx="15" fill="#fff" stroke={LINHA} stroke-width="2.5" />
          <path d="M39 124 v9 l6 4" stroke={LINHA} stroke-width="2.5" fill="none" stroke-linecap="round" />
        </g>
      )}
      {humor === 'pensando' && (
        <g>
          <ellipse cx="126" cy="132" rx="12" ry="10" fill={PELO} stroke={LINHA} stroke-width="2.5" />
          <circle cx="160" cy="34" r="5" fill="#8ECAE6" />
          <circle cx="172" cy="20" r="8" fill="#8ECAE6" />
        </g>
      )}
      {dormindo && (
        <g fill="#8ECAE6" font-weight="900" font-family="Nunito Variable, sans-serif">
          <text x="150" y="40" font-size="20">z</text>
          <text x="166" y="24" font-size="14">z</text>
          <path d="M20 150 h26 v26 a8 8 0 0 1 -8 8 h-10 a8 8 0 0 1 -8 -8z" fill="#FFF8F1" stroke={LINHA} stroke-width="2.5" />
          <path d="M46 156 a7 7 0 0 1 0 14" fill="none" stroke={LINHA} stroke-width="2.5" />
        </g>
      )}
      {humor === 'ofensiva' && (
        <path d="M172 186 C150 182 146 160 160 146 C160 158 168 160 168 160 C166 146 172 132 182 126 C180 142 194 150 192 168 C191 180 184 186 172 186 Z" fill="#F97316" stroke={LINHA} stroke-width="2.5" />
      )}
      {humor === 'tchau' && <path d="M30 140 c10 -8 22 -8 30 2 v40 h-34z" fill="#FFC857" stroke={LINHA} stroke-width="2.5" />}
    </svg>
  );
}
