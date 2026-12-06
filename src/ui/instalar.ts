// Detecta se o jogo já está instalado como app e guarda o convite de instalação do Android.

interface EventoInstalar extends Event {
  prompt: () => Promise<void>;
}

let evento: EventoInstalar | null = null;
const ouvintes = new Set<() => void>();

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  evento = e as EventoInstalar;
  ouvintes.forEach((f) => f());
});

export const ehIos = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

export function instalado(): boolean {
  return window.matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true;
}

export function podeInstalar(): boolean {
  return !!evento;
}

export function pedirInstalacao(): void {
  void evento?.prompt();
}

export function aoPoderInstalar(f: () => void): () => void {
  ouvintes.add(f);
  return () => ouvintes.delete(f);
}
