let ctx: AudioContext | null = null;

function audio(): AudioContext | null {
  try {
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function nota(freq: number, inicio: number, dur: number, tipo: OscillatorType = 'sine', vol = 0.18) {
  const c = audio();
  if (!c) return;
  const t = c.currentTime + inicio;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = tipo;
  o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}

export type Efeito = 'acerto' | 'erro' | 'nivel' | 'fim' | 'toque' | 'tique' | 'tempo';

export function tocar(efeito: Efeito, ligado: boolean) {
  if (!ligado) return;
  switch (efeito) {
    case 'acerto':
      nota(784, 0, 0.12, 'triangle');
      nota(1175, 0.09, 0.22, 'triangle');
      break;
    case 'erro':
      nota(311, 0, 0.16, 'sine', 0.16);
      nota(262, 0.12, 0.26, 'sine', 0.16);
      break;
    case 'nivel':
      [523, 659, 784, 1047, 1319].forEach((f, i) => nota(f, i * 0.09, 0.3, 'triangle'));
      break;
    case 'fim':
      [659, 784, 1047].forEach((f, i) => nota(f, i * 0.1, 0.25, 'triangle'));
      break;
    case 'toque':
      nota(660, 0, 0.05, 'sine', 0.06);
      break;
    case 'tique':
      nota(1568, 0, 0.04, 'square', 0.05);
      break;
    case 'tempo':
      nota(220, 0, 0.18, 'sawtooth', 0.1);
      nota(196, 0.16, 0.32, 'sawtooth', 0.1);
      break;
  }
}

export function vibrar(padrao: number | number[], ligado: boolean) {
  if (ligado && 'vibrate' in navigator) navigator.vibrate(padrao);
}
