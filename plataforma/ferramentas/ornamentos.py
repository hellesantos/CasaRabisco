"""Esculpe os ornamentos da casa rabisco: molduras, enfeites e papel de parede.

Cada peça é um mapa de altura (como um relevo em gesso) iluminado do canto superior esquerdo.
Só precisa rodar de novo para mudar o desenho:  python3 ferramentas/ornamentos.py
Precisa de: pip install numpy scipy pillow
"""
import math
import pathlib

import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, shift

SAIDA = pathlib.Path(__file__).parent.parent / "publico" / "imagens"
SS = 2  # desenha em dobro e reduz, para a borda ficar lisa


class Relevo:
    def __init__(self, larg, alt):
        self.w, self.h = larg, alt
        self.y, self.x = np.mgrid[0:alt * SS, 0:larg * SS] / SS + 0.5 / SS
        self.z = np.zeros_like(self.x)

    def traco(self, pontos, raios, base=0, sulco=0.0):
        """Um cordão arredondado que passa pelos pontos, com o raio mudando no caminho."""
        p, r = np.asarray(pontos, float), np.asarray(raios, float)
        m = r.max() + 2
        x0, x1 = int(max(0, (p[:, 0].min() - m) * SS)), int(min(self.w * SS, (p[:, 0].max() + m) * SS))
        y0, y1 = int(max(0, (p[:, 1].min() - m) * SS)), int(min(self.h * SS, (p[:, 1].max() + m) * SS))
        if x1 <= x0 or y1 <= y0:
            return
        X, Y = self.x[y0:y1, x0:x1], self.y[y0:y1, x0:x1]
        melhor = np.zeros_like(X)
        for (px, py), raio in zip(p, r):
            d2 = (X - px) ** 2 + (Y - py) ** 2
            dentro = d2 < raio * raio
            alt = np.where(dentro, base + np.sqrt(np.maximum(raio * raio - d2, 0)), 0)
            melhor = np.maximum(melhor, alt)
        if sulco:
            d = np.full_like(X, 1e9)
            for px, py in p:
                d = np.minimum(d, np.hypot(X - px, Y - py))
            melhor = np.where(melhor > 0, np.maximum(melhor - sulco * np.exp(-((d / 1.7) ** 2)), 0.5), 0)
        self.z[y0:y1, x0:x1] = np.maximum(self.z[y0:y1, x0:x1], melhor)

    def gota(self, x, y, ang, comp, r0, r1, base=0, curva=0.0, sulco=0.0):
        """Uma folha: nasce fina em (x, y) e engorda até a ponta."""
        n = max(8, int(comp / 1.5))
        pts, raios = [], []
        a = ang
        for i in range(n + 1):
            u = i / n
            pts.append((x, y))
            raios.append(r0 + (r1 - r0) * math.sin(u * math.pi * 0.62))
            x += math.cos(a) * comp / n
            y += math.sin(a) * comp / n
            a += curva / n
        self.traco(pts, raios, base, sulco)

    def palmeta(self, x, y, ang, tam, base=0, lobos=7, abre=1.5):
        """Concha: gomos largos, encostados, com o do meio por cima."""
        for i in sorted(range(lobos), key=lambda i: -abs(i - (lobos - 1) / 2)):
            t = i / (lobos - 1) * 2 - 1
            comp = tam * (1 - 0.30 * abs(t) ** 1.6)
            ponta = comp * abre * 2 / (lobos - 1) * 0.62
            self.gota(x, y, ang + t * abre, comp - ponta, tam * 0.04, ponta,
                      base + (1 - abs(t)) * tam * 0.16, t * 0.35)
        self.traco([(x, y)], [tam * 0.15], base + tam * 0.24)

    def folha(self, x, y, ang, comp, larg, curva=0.0):
        """Folha chata de duas pontas, separada do que está embaixo por um vão fino."""
        n = max(10, int(comp))
        pts, a = [], ang
        for i in range(n + 1):
            pts.append((x, y))
            x, y, a = x + math.cos(a) * comp / n, y + math.sin(a) * comp / n, a + curva / n
        u = np.linspace(0, 1, n + 1)
        self.recorte(pts, larg * np.sin(np.pi * u ** 0.8) ** 0.8 + 0.5)

    def recorte(self, pts, raios, vao=2.2):
        antes = self.z
        self.z = np.zeros_like(antes)
        self.traco(pts, np.asarray(raios) + vao)
        fora = self.z > 0
        self.z = np.zeros_like(antes)
        self.traco(pts, raios)
        self.z = np.where(fora, self.z, antes)

    def voluta(self, x, y, ang, tam, lado=1, base=0, giro=(1.6, 4.6), folhas=0, grosso=0.085):
        """Arabesco em C: uma haste que enrola nas pontas. lado: 1 ou -1 (para que lado enrola)."""
        n = 90
        u = np.linspace(0, 1, n)
        k = giro[0] + giro[1] * np.clip((u - 0.45) / 0.55, 0, 1) ** 2.2 * 3
        a = ang + lado * np.cumsum(k) / n
        passo = tam / n * (1.15 - 0.72 * u)
        px, py = x + np.cumsum(np.cos(a) * passo), y + np.cumsum(np.sin(a) * passo)
        r = tam * grosso * (0.45 + 0.75 * np.sin(np.pi * np.clip(u * 0.9 + 0.08, 0, 1))) 
        r[-6:] = tam * grosso * 0.95
        for i in range(folhas):
            j = int(n * (0.10 + 0.42 * i / max(1, folhas - 1)))
            c = tam * (0.25 - 0.03 * i)
            self.gota(px[j], py[j], a[j] - lado * 0.75, c, tam * 0.02, tam * 0.062, base * 0.6, lado * 0.9, tam * 0.03)
        self.traco(np.c_[px, py], r, base, tam * 0.018)
        return px[-1], py[-1]

    def pintar(self, rampa, sombra=0.42, folga=5):
        z = gaussian_filter(self.z, 0.7 * SS)
        gy, gx = np.gradient(z, 1 / SS)
        nx, ny, nz = -gx, -gy, np.full_like(z, 1.25)
        norma = np.sqrt(nx**2 + ny**2 + nz**2)
        luz = np.array([-0.48, -0.66, 0.6])
        luz = luz / np.linalg.norm(luz)
        difusa = np.clip((nx * luz[0] + ny * luz[1] + nz * luz[2]) / norma, 0, 1)
        meio = luz + np.array([0, 0, 1])
        meio = meio / np.linalg.norm(meio)
        brilho = np.clip((nx * meio[0] + ny * meio[1] + nz * meio[2]) / norma, 0, 1) ** 26
        fundo = np.clip((gaussian_filter(self.z, 6 * SS) - z) / 14, 0, 1)  # cantinhos escuros
        tom = np.clip(0.12 + 0.80 * difusa - 0.55 * fundo + 0.16 * brilho, 0, 1)
        cores = np.array([[int(c[i:i + 2], 16) for i in (1, 3, 5)] for c in rampa], float)
        pos = np.linspace(0, 1, len(cores))
        rgb = np.stack([np.interp(tom, pos, cores[:, c]) for c in range(3)], -1)
        a = np.clip(self.z / 1.2, 0, 1)
        som = shift(gaussian_filter(a, folga * SS * 0.8), (folga * SS, folga * SS * 0.6), order=1) * sombra
        af = a + som * (1 - a)
        escuro = np.array([58, 32, 24.0])
        cor = (rgb * a[..., None] + escuro * (som * (1 - a))[..., None]) / np.maximum(af, 1e-4)[..., None]
        img = Image.fromarray(np.dstack([np.clip(cor, 0, 255), af * 255]).astype("uint8"), "RGBA")
        # reduz com a cor já multiplicada pela transparência, para não sobrar contorno escuro
        return img.convert("RGBa").resize((self.w, self.h), Image.LANCZOS).convert("RGBA")


MARFIM = ["#7d5a48", "#b8967c", "#dcc6ab", "#F3E7D2", "#FFF5E8", "#ffffff"]
CHOCOLATE = ["#1d100b", "#38241c", "#49352D", "#654333", "#8d6550", "#dcbca6"]
ROSA = ["#84424f", "#b96b7b", "#D98D9C", "#E8A1AD", "#f7cbd0", "#ffffff"]


def perfil(t, s):
    """Altura da moldura a uma distância t da beira; s é a posição ao longo dela."""
    z = np.zeros_like(t)

    def tubo(c, r, base):
        d = np.abs(t - c)
        return np.where(d < r, base + np.sqrt(np.maximum(r * r - d * d, 0)), 0)

    z = np.maximum(z, np.where((t >= 0) & (t <= 132), 5, 0))
    z = np.maximum(z, tubo(14, 14, 4))
    z = np.maximum(z, np.where((t > 28) & (t < 92), 6 + 22 * np.sin(np.clip((t - 28) / 64, 0, 1) * np.pi / 2) ** 1.4, 0))
    # óvalos em fila no meio da moldura
    ds = (s % 40) - 20
    d2 = (ds / 15.5) ** 2 + ((t - 60) / 23) ** 2
    aro = np.abs(np.sqrt(d2) - 1.12)
    z = np.maximum(z, np.where(d2 < 1, 17 + 15 * np.sqrt(np.maximum(1 - d2, 0)), 0))
    z = np.where((aro < 0.14) & (t > 30) & (t < 90), np.maximum(z, 27), z)
    # fio de pérolas
    ds = (s % 20) - 10
    d2 = ds**2 + (t - 103) ** 2
    z = np.maximum(z, np.where(d2 < 81, 13 + np.sqrt(np.maximum(81 - d2, 0)), 0))
    z = np.maximum(z, tubo(121, 10, 5))
    return z


def moldura(nome, rampa):
    """Quadro para usar com border-image: cantos de 240 e um pedaço de 120 que se repete."""
    L, M = 600, 62
    r = Relevo(L, L)
    dx, dy = np.minimum(r.x, L - r.x), np.minimum(r.y, L - r.y)
    r.z = perfil(np.minimum(dx, dy) - M, np.where(dx < dy, r.y, r.x))
    canto = Relevo(240, 240)
    q = math.pi / 4
    for lado, a0 in ((1, 0.0), (-1, math.pi / 2)):
        # dois arabescos saindo do canto, espelhados na diagonal
        p = (92, 84) if lado == 1 else (84, 92)
        canto.voluta(*p, a0 - lado * 0.42, 172, lado, 30, (0.8, 3.9), 4, 0.066)
        p = (118, 128) if lado == 1 else (128, 118)
        canto.voluta(*p, a0 + lado * 0.42, 140, -lado, 28, (1.0, 4.2), 3, 0.07)
    canto.palmeta(118, 118, math.pi + q, 98, 34, 7, 1.35)
    canto.palmeta(112, 112, q, 66, 26, 5, 0.75)
    c = canto.z
    n = 240 * SS
    for fatia, peca in (((slice(0, n), slice(0, n)), c), ((slice(0, n), slice(-n, None)), c[:, ::-1]),
                        ((slice(-n, None), slice(0, n)), c[::-1]), ((slice(-n, None), slice(-n, None)), c[::-1, ::-1])):
        r.z[fatia] = np.maximum(r.z[fatia], peca)
    salvar(r.pintar(rampa), nome)


def desenhar_cartela(r, cx, cy, tam, base=26):
    for lado in (1, -1):
        frente = 0 if lado == 1 else math.pi
        r.voluta(cx + lado * tam * .15, cy + tam * .02, frente - lado * 0.5, tam * 1.75, lado, base, (1.0, 3.8), 5, .055)
        r.voluta(cx + lado * tam * .1, cy + tam * .26, frente + lado * 0.4, tam * 1.1, -lado, base, (1.0, 4.2), 3, .065)
    r.palmeta(cx, cy + tam * .2, -math.pi / 2, tam * .88, base + 6, 7, 1.3)
    r.palmeta(cx, cy + tam * .16, math.pi / 2, tam * .46, base, 5, .75)


def cartela(nome, rampa):
    """Enfeite para o meio de cima da moldura."""
    r = Relevo(420, 230)
    desenhar_cartela(r, 210, 118, 118)
    salvar(r.pintar(rampa), nome)


def oval(nome, rampa):
    """Quadro oval inteiro; o buraco do meio é transparente."""
    W, H = 600, 720
    r = Relevo(W, H)
    cx, cy, a, b = W / 2, H / 2, 236, 296
    ang = np.arctan2((r.y - cy) / b, (r.x - cx) / a)
    k = np.sqrt(((r.x - cx) / a) ** 2 + ((r.y - cy) / b) ** 2)
    raio = np.hypot(a * np.cos(ang), b * np.sin(ang))
    dist = (1 - k) * raio
    comp = np.linspace(-math.pi, math.pi, 4001)
    arco = np.concatenate([[0], np.cumsum(np.hypot(a * np.diff(np.cos(comp)), b * np.diff(np.sin(comp))))])
    arco *= 1680 / arco[-1]  # múltiplo de 60, para os gomos fecharem a volta
    r.z = perfil(dist * 1.42, np.interp(ang, comp, arco))* .8
    desenhar_cartela(r, cx, 74, 88, 22)
    baixo = Relevo(W, H)
    desenhar_cartela(baixo, cx, 74, 70, 22)
    r.z = np.maximum(r.z, baixo.z[::-1])
    for sx in (1, -1):
        for sy in (1, -1):
            lado = Relevo(W, H)
            lado.voluta(478, 118, 0.75, 165, 1, 22, (0.9, 3.8), 5, .055)
            lado.voluta(462, 112, -2.55, 130, -1, 22, (0.9, 3.8), 4, .06)
            lado.palmeta(464, 128, -0.85, 60, 26, 7, 1.3)
            z = lado.z[::sy, ::sx]
            r.z = np.maximum(r.z, z)
    salvar(r.pintar(rampa), nome)


def rodameio(nome, rampa):
    """Friso que se repete na horizontal, no pé da parede."""
    W, H = 240, 96
    r = Relevo(W, H)
    t, s = r.y - 4, r.x
    z = np.where((t > 0) & (t < 78), 5, 0).astype(float)
    for c, raio in ((9, 9), (70, 8)):
        d = np.abs(t - c)
        z = np.maximum(z, np.where(d < raio, 6 + np.sqrt(np.maximum(raio**2 - d**2, 0)), 0))
    ds = (s % 20) - 10
    d2 = ds**2 + (t - 53) ** 2
    z = np.maximum(z, np.where(d2 < 64, 6 + np.sqrt(np.maximum(64 - d2, 0)), 0))
    ds = np.abs((s % 40) - 20)
    arco = (ds / 18) ** 2 + ((t - 20) / 24) ** 2
    z = np.maximum(z, np.where((arco < 1) & (t > 20), 6 + 10 * np.sqrt(np.maximum(1 - arco, 0)), 0))
    r.z = z
    # três cópias lado a lado para a emenda não aparecer
    tres = Relevo(W * 3, H)
    tres.z = np.tile(z, (1, 3))
    salvar(tres.pintar(rampa, 0.35, 3).crop((W, 0, W * 2, H)), nome)


def papel_de_parede():
    """Arabesco da casa em uma cor só: folhas, volutas e uma taça de gelato no meio."""
    W, H = 260, 380
    r = Relevo(W, H)
    cx = W / 2

    def ramo(x, y, ang, tam, lado, folhas, grosso):
        """Haste enrolada com folhas pontudas do lado de fora."""
        n = 80
        u = np.linspace(0, 1, n)
        a = ang + lado * np.cumsum(0.9 + 13 * np.clip((u - 0.4) / 0.6, 0, 1) ** 2) / n
        passo = tam / n * (1.1 - 0.65 * u)
        px, py = x + np.cumsum(np.cos(a) * passo), y + np.cumsum(np.sin(a) * passo)
        for i in range(folhas):
            j = int(n * (0.16 + 0.5 * i / max(1, folhas - 1)))
            r.folha(px[j], py[j], a[j] - lado * 0.95, tam * (0.30 - 0.03 * i), tam * 0.05, lado * 1.0)
            r.folha(px[j], py[j], a[j] + lado * 0.8, tam * 0.15, tam * 0.03, -lado * 0.6)
        raios = grosso * (0.5 + 0.6 * np.sin(np.pi * u))
        raios[-5:] = grosso * 1.5
        r.recorte(np.c_[px, py], raios)

    def concha(x, y, ang, tam, gomos, abre):
        for i in sorted(range(gomos), key=lambda i: -abs(i - (gomos - 1) / 2)):
            t = i / (gomos - 1) * 2 - 1
            comp = tam * (1 - 0.32 * abs(t) ** 1.6)
            ponta = comp * abre * 2 / (gomos - 1) * 0.52
            n = 40
            pts = [(x + math.cos(ang + t * abre) * (comp - ponta) * k / n, y + math.sin(ang + t * abre) * (comp - ponta) * k / n) for k in range(n + 1)]
            r.recorte(pts, [1 + (ponta - 1) * (k / n) ** 1.1 for k in range(n + 1)], 2.0)
        r.recorte([(x, y)], [tam * 0.13])

    def forma(mascara, vao=2.2):
        perto = gaussian_filter(mascara.astype(float), vao * SS * 0.75) > 0.06
        r.z = np.where(mascara, 9, np.where(perto, 0, r.z))

    for l in (1, -1):
        e = 0 if l == 1 else math.pi
        ramo(cx + l * 5, 292, e - l * 1.12, 205, l, 5, 3.4)
        ramo(cx + l * 5, 300, e + l * 0.30, 142, -l, 4, 3.2)
        ramo(cx + l * 14, 112, e - l * 0.55, 118, l, 4, 2.8)
    concha(cx, 108, -math.pi / 2, 74, 7, 1.25)
    concha(cx, 306, math.pi / 2, 58, 5, 0.8)
    # taça de gelato: três bolas, copa e pé
    for x, y, raio in ((cx - 15, 176, 15), (cx + 15, 176, 15), (cx, 155, 16)):
        r.recorte([(x, y)], [raio])
    dx, dy = np.abs(r.x - cx), r.y
    forma((dy > 184) & (dy < 191) & (dx < 36))
    forma((dy >= 193.5) & (dy < 222) & (dx < 31 * np.sqrt(np.clip(1 - ((dy - 193) / 29) ** 2, 0, 1))))
    forma((dy >= 219) & (dy < 236) & (dx < 3), 1)
    forma((dx / 18) ** 2 + ((dy - 239) / 4.5) ** 2 < 1, 1)
    z = r.z
    # meio passo para o lado e para baixo, como nos papéis de parede antigos
    folha = np.zeros((H * SS, W * 2 * SS))
    folha[:, : W * SS] = z
    folha[:, W * SS:] = np.roll(z, H * SS // 2, 0)
    a = np.clip(folha / 1.2, 0, 1)
    al = Image.fromarray((a * 255).astype("uint8")).resize((W * 2, H), Image.LANCZOS)
    img = Image.new("RGBA", al.size, (255, 255, 255, 0))
    img.putalpha(al)
    salvar(img, "papel-de-parede")


def salvar(img, nome):
    arquivo = SAIDA / f"{nome}.webp"
    img.save(arquivo, quality=84, alpha_quality=90, method=6)
    print(f"{arquivo.name}: {img.width} x {img.height}, {arquivo.stat().st_size // 1024} KB")


if __name__ == "__main__":
    moldura("moldura-marfim", MARFIM)
    moldura("moldura-chocolate", CHOCOLATE)
    cartela("cartela-marfim", MARFIM)
    oval("oval-marfim", MARFIM)
    oval("oval-rosa", ROSA)
    rodameio("friso", MARFIM)
    papel_de_parede()
