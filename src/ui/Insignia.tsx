import { nivelInfo } from '../config';
import { Img } from './Img';

const CORES: [string, string][] = [
  ['#E0A46E', '#A0612B'], // A bronze
  ['#E0A46E', '#A0612B'], // B bronze
  ['#E2E8F0', '#94A3B8'], // C prata
  ['#E2E8F0', '#94A3B8'], // D prata
  ['#FDE68A', '#D97706'], // E ouro
  ['#FDE68A', '#D97706'], // F ouro
  ['#FBCFE8', '#DB7093'], // G ouro-rosa
  ['#93C5FD', '#1D4ED8'], // H azul-real
];
const DIAMANTE: [string, string] = ['#CFFAFE', '#0891B2'];

/** Insígnia do nível: nivel-a.png ... nivel-h.png e nivel-mestre.png (com o número por cima). */
export function Insignia({ idx, tamanho = 64, class: cls }: { idx: number; tamanho?: number; class?: string }) {
  const n = nivelInfo(idx);
  const mestre = idx >= 8;
  const nome = mestre ? 'nivel-mestre' : `nivel-${n.id.toLowerCase()}`;
  const k = mestre ? idx - 7 : 0;
  return (
    <div class={cls} style={{ width: tamanho, height: tamanho, position: 'relative', flex: 'none' }}>
      <Img nome={nome} alt={n.rotulo} class="insignia-img" reserva={<InsigniaSvg idx={idx} />} />
      {mestre && (
        <span
          style={{
            position: 'absolute',
            right: '-2%',
            bottom: '-2%',
            minWidth: '38%',
            height: '38%',
            borderRadius: '999px',
            background: '#1E293B',
            color: '#fff',
            fontWeight: 900,
            fontSize: tamanho * 0.2,
            display: 'grid',
            placeItems: 'center',
            padding: '0 4px',
            border: '2px solid #fff',
          }}
        >
          {k}
        </span>
      )}
    </div>
  );
}

function InsigniaSvg({ idx }: { idx: number }) {
  const [claro, escuro] = idx >= 8 ? DIAMANTE : CORES[idx];
  const letra = idx >= 8 ? 'M' : nivelInfo(idx).id;
  const g = `g${idx}`;
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color={claro} />
          <stop offset="1" stop-color={escuro} />
        </linearGradient>
      </defs>
      {idx >= 7 && (
        <g fill="#16A34A" opacity=".85">
          <ellipse cx="14" cy="60" rx="5" ry="11" transform="rotate(-30 14 60)" />
          <ellipse cx="86" cy="60" rx="5" ry="11" transform="rotate(30 86 60)" />
          <ellipse cx="22" cy="80" rx="5" ry="11" transform="rotate(-60 22 80)" />
          <ellipse cx="78" cy="80" rx="5" ry="11" transform="rotate(60 78 80)" />
        </g>
      )}
      <circle cx="50" cy="50" r="40" fill={`url(#${g})`} stroke="#1E293B" stroke-width="3" />
      <circle cx="50" cy="50" r="31" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3" />
      <text x="50" y="62" text-anchor="middle" font-size="34" font-weight="900" fill="#1E293B" font-family="Nunito Variable, sans-serif">
        {letra}
      </text>
    </svg>
  );
}
