// Música de fundo. Usa um único <audio>: no iPhone ele só toca depois do primeiro toque na tela,
// e o volume não pode ser mudado por código, então as faixas já vêm gravadas baixinhas.

export type Trilha = 'calma' | 'tensa';

const LISTAS: Record<Trilha, string[]> = {
  calma: ['./musica/lofi-1.mp3', './musica/lofi-2.mp3', './musica/lofi-3.mp3'],
  tensa: ['./musica/tensa.mp3'],
};

let audio: HTMLAudioElement | null = null;
let ligada = true;
let desbloqueada = false;
let desejada: Trilha = 'calma';
let atual: Trilha | null = null;
const faixa: Record<Trilha, number> = { calma: Math.floor(Math.random() * LISTAS.calma.length), tensa: 0 };
const posicao: Record<Trilha, number> = { calma: 0, tensa: 0 };

function elemento(): HTMLAudioElement {
  if (!audio) {
    audio = new Audio();
    audio.preload = 'auto';
    audio.volume = 0.7;
    audio.setAttribute('playsinline', '');
    audio.addEventListener('ended', () => {
      if (!atual) return;
      faixa[atual] += 1;
      posicao[atual] = 0;
      carregar(atual);
      void audio!.play().catch(() => {});
    });
  }
  return audio;
}

function carregar(t: Trilha) {
  const a = elemento();
  const lista = LISTAS[t];
  a.loop = lista.length === 1;
  const inicio = posicao[t] > 1 ? `#t=${posicao[t].toFixed(1)}` : '';
  a.src = lista[faixa[t] % lista.length] + inicio;
}

function aplicar() {
  const tocar = ligada && desbloqueada && document.visibilityState === 'visible';
  if (!tocar) {
    if (audio && !audio.paused) audio.pause();
    return;
  }
  const a = elemento();
  if (atual !== desejada) {
    if (atual) posicao[atual] = a.currentTime || 0;
    atual = desejada;
    if (desejada === 'tensa') posicao.tensa = 0;
    carregar(desejada);
  }
  if (a.paused)
    void a
      .play()
      .then(soltarOuvintes)
      .catch(() => {});
}

/** Escolhe a trilha da tela atual. */
export function trilha(t: Trilha) {
  desejada = t;
  aplicar();
}

export function musicaLigada(v: boolean) {
  ligada = v;
  aplicar();
}

// O primeiro toque libera o áudio (exigência do iPhone e dos navegadores). Só eventos que contam
// como gesto do usuário servem (touchend, click, keydown); os ouvintes saem quando a música toca.
const EVENTOS = ['touchend', 'click', 'keydown'];
const liberar = () => {
  desbloqueada = true;
  aplicar();
};
function soltarOuvintes() {
  EVENTOS.forEach((ev) => window.removeEventListener(ev, liberar, true));
}
EVENTOS.forEach((ev) => window.addEventListener(ev, liberar, true));
document.addEventListener('visibilitychange', aplicar);
