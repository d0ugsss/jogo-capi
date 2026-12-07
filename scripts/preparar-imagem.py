"""Prepara uma ilustração para o jogo.

Uso: python3 scripts/preparar-imagem.py <arquivo de entrada> <nome> [--fundo]

Com o nome icone-app, gera os ícones do app em public/icons.

- Se a imagem não tiver transparência, remove o fundo claro ligado às bordas.
  Com --fundo, mantém o fundo (para a abertura e o ícone).
- Tira o halo quase invisível e os pontinhos soltos em volta do desenho.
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


def limpar(im: Image.Image) -> Image.Image:
    """Tira o halo quase invisível e os pontinhos soltos que o gerador deixa em volta do desenho."""
    import numpy as np

    rgba = np.array(im.convert('RGBA'))
    a = rgba[:, :, 3]
    a[a < 24] = 0
    a[a >= 240] = 255
    h, w = a.shape
    cheio = (a > 0).ravel().tolist()
    visto = bytearray(h * w)
    minimo = max(60, h * w // 8000)  # manchas menores que isso são sujeira
    for inicio in range(h * w):
        if not cheio[inicio] or visto[inicio]:
            continue
        pilha = [inicio]
        visto[inicio] = 1
        grupo = []
        while pilha:
            i = pilha.pop()
            grupo.append(i)
            y, x = divmod(i, w)
            for j in (i - 1 if x else -1, i + 1 if x < w - 1 else -1, i - w if y else -1, i + w if y < h - 1 else -1):
                if j >= 0 and cheio[j] and not visto[j]:
                    visto[j] = 1
                    pilha.append(j)
        if len(grupo) < minimo:
            a.ravel()[grupo] = 0
    rgba[:, :, 3] = a
    return Image.fromarray(rgba, 'RGBA')


def gerar_icones(entrada: str) -> None:
    """Gera os ícones do app (tela de início do iPhone, Android e navegador) a partir da imagem do ícone."""
    im = Image.open(entrada).convert('RGB')
    w, h = im.size
    lado = min(w, h)
    im = im.crop(((w - lado) // 2, (h - lado) // 2, (w + lado) // 2, (h + lado) // 2))
    fundo = im.getpixel((4, 4))
    pasta = Path(__file__).resolve().parent.parent / 'public' / 'icons'
    for nome, tamanho in (('icon-192.png', 192), ('icon-512.png', 512), ('apple-touch-icon.png', 180)):
        im.resize((tamanho, tamanho), Image.LANCZOS).quantize(colors=256, method=Image.Quantize.MEDIANCUT).save(pasta / nome, optimize=True)
    # Ícone "maskable" do Android: o sistema recorta em círculo, então o desenho fica em 80% do quadro.
    tela = Image.new('RGB', (512, 512), fundo)
    menor = im.resize((410, 410), Image.LANCZOS)
    tela.paste(menor, (51, 51))
    tela.quantize(colors=256, method=Image.Quantize.MEDIANCUT).save(pasta / 'icon-maskable-512.png', optimize=True)
    print('public/icons atualizados a partir de', Path(entrada).name)


def main() -> None:
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    manter_fundo = '--fundo' in sys.argv
    if len(args) != 2:
        print(__doc__)
        sys.exit(1)
    entrada, nome = args
    if nome == 'icone-app':
        gerar_icones(entrada)
        return
    im = Image.open(entrada).convert('RGBA')

    if manter_fundo:
        final = im.convert('RGB').resize((LADO, LADO), Image.LANCZOS)
    else:
        alfa = im.getchannel('A')
        if alfa.getextrema()[0] == 255:
            im = tirar_fundo(im)
        im = limpar(im)
        caixa = im.getchannel('A').getbbox()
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
