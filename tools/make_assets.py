#!/usr/bin/env python3
"""Gera assets/print.png e assets/demo.gif (820x460): central telefônica
de ramais 510–549 com as luzinhas acendendo em sequência."""
from PIL import Image, ImageDraw, ImageFont
import os

ROOT = os.path.join(os.path.dirname(__file__), "..")
W, H = 820, 460
RAMAIS = [510, 516, 517, 518, 519, 520] + list(range(521, 550))
NOMES = {510: "Voice Ops", 516: "Pesquisa", 517: "Dados", 518: "World B.", 519: "Casa Int.",
         520: "Inbox Zero", 521: "Saúde", 522: "Finanças", 523: "Estudos", 524: "Carreira",
         525: "Jurídico", 526: "Imobiliário", 527: "Viagens", 528: "Culinária", 529: "Fitness",
         530: "Sono", 531: "Pets", 532: "Jardinagem", 533: "Música", 534: "Idiomas",
         535: "Leitura", 536: "Escrita", 537: "Cinema", 538: "Games", 539: "Esporte",
         540: "Notícias", 541: "Compras", 542: "Mudanças", 543: "Eventos", 544: "Família",
         545: "Mobilidade", 546: "Sustentável", 547: "Acessib.", 548: "2º Cérebro", 549: "Negócios"}

def fonte(tam, negrito=False):
    nomes = ["DejaVuSerif-Bold.ttf" if negrito else "DejaVuSerif.ttf",
             "DejaVuSans-Bold.ttf" if negrito else "DejaVuSans.ttf"]
    for base in ["/usr/share/fonts/truetype/dejavu/", "/usr/share/fonts/"]:
        for n in nomes:
            p = base + n
            if os.path.exists(p):
                return ImageFont.truetype(p, tam)
    return ImageFont.load_default()

def cena(acesas):
    img = Image.new("RGB", (W, H), (29, 21, 14))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([24, 18, 796, 442], 18, fill=(61, 47, 34), outline=(201, 162, 39), width=4)
    d.text((410, 44), "☎ Central de Domínios — ARA 550", font=fonte(25, True),
           fill=(243, 226, 179), anchor="mm")
    d.text((410, 74), "35 ramais · família 5xx · sonda só 127.0.0.1", font=fonte(15),
           fill=(203, 185, 138), anchor="mm")
    cols, cw, ch, x0, y0 = 7, 104, 62, 52, 98
    for i, n in enumerate(RAMAIS):
        x = x0 + (i % cols) * cw
        y = y0 + (i // cols) * ch
        cor_num = (142, 202, 230) if n <= 520 else (243, 226, 179)
        acesa = i < acesas
        luz = (46, 158, 79) if acesa else (87, 68, 51)
        d.ellipse([x + 6, y + 4, x + 26, y + 24], fill=luz, outline=(243, 226, 179), width=2)
        if acesa:
            d.ellipse([x + 2, y, x + 30, y + 28], outline=(46, 158, 79), width=2)
        d.text((x + 34, y + 14), str(n), font=fonte(17, True), fill=cor_num, anchor="lm")
        d.text((x + 4, y + 40), NOMES[n], font=fonte(12), fill=(232, 220, 192))
    return img

if __name__ == "__main__":
    cena(len(RAMAIS)).save(os.path.join(ROOT, "assets/print.png"))
    quadros = [cena(int(len(RAMAIS) * i / 9)) for i in range(10)] + [cena(len(RAMAIS))] * 3
    quadros[0].save(os.path.join(ROOT, "assets/demo.gif"), save_all=True,
                    append_images=quadros[1:], duration=200, loop=0)
    print("assets gerados:", len(quadros), "quadros")
