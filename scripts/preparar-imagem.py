"""Prepara uma ilustração para o jogo.

Uso: python3 scripts/preparar-imagem.py <arquivo de entrada> <nome> [--fundo]

- Se a imagem não tiver transparência, remove o fundo claro ligado às bordas.
  Com --fundo, mantém o fundo (para a abertura e o ícone).
- Corta a sobra em volta do desenho e devolve uma margem igual nos quatro lados,
  em formato quadrado: nada fica cortado e a personagem fica centralizada.
- Salva em public/img/<nome>.png com 720 × 720 px, em paleta de 256 cores (arquivo leve).
"""
import sys
from collections import deque
from pathlib import Path

from PIL import Image

LADO = 720
MARGEM = 0.06


def tirar_fundo(im: Image.Image) -> Image.Image:
    """Torna transparente o fundo claro que encosta nas bordas (preenchimento a partir das bordas)."""
    im = im.convert('RGBA')
    w, h = im.size
    px = im.load()
    claro = lambda p: p[3] > 0 and min(p[0], p[1], p[2]) >= 235 and max(p[0], p[1], p[2]) - min(p[0], p[1], p[2]) <= 18
    visto = bytearray(w * h)
    fila = deque()
    for x in range(w):
        fila.append((x, 0))
        fila.append((x, h - 1))
    for y in range(h):
        fila.append((0, y))
        fila.append((w - 1, y))
    while fila:
        x, y = fila.popleft()
        i = y * w + x
        if visto[i]:
            continue
        visto[i] = 1
        p = px[x, y]
        if p[3] == 0 or claro(p):
            px[x, y] = (255, 255, 255, 0)
            for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                if 0 <= nx < w and 0 <= ny < h and not visto[ny * w + nx]:
                    fila.append((nx, ny))
    return im


def main() -> None:
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    manter_fundo = '--fundo' in sys.argv
    if len(args) != 2:
        print(__doc__)
        sys.exit(1)
    entrada, nome = args
    im = Image.open(entrada).convert('RGBA')

    if manter_fundo:
        final = im.convert('RGB').resize((LADO, LADO), Image.LANCZOS)
    else:
        alfa = im.getchannel('A')
        if alfa.getextrema()[0] == 255:
            im = tirar_fundo(im)
        caixa = im.getchannel('A').point(lambda a: 255 if a > 8 else 0).getbbox()
        if not caixa:
            sys.exit('Imagem vazia.')
        im = im.crop(caixa)
        w, h = im.size
        lado = round(max(w, h) / (1 - 2 * MARGEM))
        tela = Image.new('RGBA', (lado, lado), (0, 0, 0, 0))
        tela.paste(im, ((lado - w) // 2, (lado - h) // 2))
        final = tela.resize((LADO, LADO), Image.LANCZOS)

    destino = Path(__file__).resolve().parent.parent / 'public' / 'img' / f'{nome}.png'
    destino.parent.mkdir(parents=True, exist_ok=True)
    # Paleta de 256 cores: ilustração chapada fica igual e o arquivo fica umas 6 vezes menor.
    final = final.quantize(colors=256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE)
    final.save(destino, optimize=True)
    print(f'{destino.relative_to(destino.parent.parent.parent)}  {final.size[0]}×{final.size[1]}  {destino.stat().st_size // 1024} KB')


if __name__ == '__main__':
    main()
