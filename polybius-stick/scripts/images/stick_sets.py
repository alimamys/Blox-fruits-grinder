#!/usr/bin/env python3
"""Rough flat layouts of the stick-figure "Polybius" sets (front-on stage views); the image model repaints them.
Characters are never in the plates: Danny, Kev, Marcy, Mr Pike, the men in grey and the boy are drawn in code on top,
and so are the things that move or change (the black cabinet and its screen, the printout, the grey car, the laptop
and phone screens, the cheque).
    .venv/bin/python scripts/images/stick_sets.py [names]  -> build/layouts/<set>.png
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'build' / 'layouts'
INK = (20, 20, 20)


def _floor(d, y, col):
    d.polygon([(0, y), (1920, y), (1920, 1080), (0, 1080)], fill=col, outline=INK)


def _cabs(d, x0, x1, y0, y1, n, glow):
    w = (x1 - x0) / n
    for i in range(n):
        a = x0 + i * w + 10
        d.rectangle([a, y0, a + w - 20, y1], fill=(60, 50, 80), outline=INK, width=5)
        d.rectangle([a + 20, y0 + 70, a + w - 40, y0 + 200], fill=glow, outline=INK, width=4)
        d.rectangle([a + 10, y0 + 10, a + w - 30, y0 + 55], fill=(200, 80, 60), outline=INK, width=3)


def arcade_day():
    """A small 1981 arcade, front-on: a row of upright cabinets along the back wall, a change counter on the LEFT, an
    empty back corner on the RIGHT, a pinball machine, patterned carpet."""
    im = Image.new('RGB', (1920, 1080), (70, 60, 90))
    d = ImageDraw.Draw(im)
    _floor(d, 820, (80, 50, 90))
    d.rectangle([40, 560, 360, 820], fill=(120, 80, 50), outline=INK, width=6)  # counter
    d.rectangle([60, 470, 180, 560], fill=(150, 150, 160), outline=INK, width=4)  # change machine
    _cabs(d, 420, 1480, 330, 820, 6, (90, 200, 220))
    d.rectangle([1560, 300, 1900, 820], fill=(60, 50, 70), outline=INK, width=5)  # empty corner
    d.polygon([(500, 900), (760, 900), (800, 1000), (460, 1000)], fill=(140, 60, 120), outline=INK)  # pinball
    for x in (200, 900, 1600):
        d.rectangle([x, 40, x + 220, 64], fill=(250, 250, 240), outline=INK, width=4)
    return im


def arcade_night():
    """The SAME arcade after closing time: lights off, only the cabinet screens glowing, a streetlight through the door."""
    im = arcade_day()
    return Image.eval(im, lambda v: int(v * 0.35))


def kev_bedroom():
    """A boy's bedroom in 1981 at night, front-on: a bed on the RIGHT, a window on the LEFT with a streetlight, a desk,
    a model rocket, a lamp off."""
    im = Image.new('RGB', (1920, 1080), (40, 46, 70))
    d = ImageDraw.Draw(im)
    _floor(d, 840, (60, 50, 46))
    d.rectangle([160, 200, 620, 560], fill=(20, 26, 50), outline=INK, width=10)
    d.rectangle([1000, 640, 1860, 880], fill=(80, 90, 140), outline=INK, width=6)  # bed
    d.rectangle([1700, 560, 1860, 660], fill=(220, 220, 230), outline=INK, width=4)  # pillow
    d.rectangle([700, 600, 960, 840], fill=(110, 80, 60), outline=INK, width=6)  # desk
    return im


def bus_stop():
    """A bus stop on a quiet 1981 Portland street at dusk, side-on: a bench under a small shelter on the LEFT half, a
    bus-stop sign on a pole, the sidewalk, the street along the bottom, low shops and trees behind."""
    im = Image.new('RGB', (1920, 1080), (170, 140, 160))
    d = ImageDraw.Draw(im)
    d.rectangle([0, 520, 1920, 800], fill=(120, 110, 110))
    d.rectangle([0, 800, 1920, 900], fill=(170, 170, 160), outline=INK, width=5)  # sidewalk
    d.rectangle([0, 900, 1920, 1080], fill=(70, 70, 76))
    d.rectangle([300, 480, 900, 800], fill=(150, 170, 180), outline=INK, width=6)  # shelter
    d.rectangle([360, 700, 840, 740], fill=(120, 90, 60), outline=INK, width=5)  # bench
    d.line([1100, 450, 1100, 800], fill=INK, width=8)
    return im


def house_day():
    """A small 1981 house on a quiet street on a bright September morning, front-on: a porch with steps on the LEFT, a
    lawn, a sidewalk, the street along the bottom (empty), a tree on the RIGHT."""
    im = Image.new('RGB', (1920, 1080), (170, 210, 240))
    d = ImageDraw.Draw(im)
    d.rectangle([0, 700, 1920, 880], fill=(110, 170, 90))
    d.rectangle([0, 880, 1920, 930], fill=(200, 200, 190), outline=INK, width=4)
    d.rectangle([0, 930, 1920, 1080], fill=(80, 80, 86))
    d.rectangle([200, 380, 1000, 720], fill=(220, 200, 160), outline=INK, width=8)
    d.polygon([(160, 380), (600, 200), (1040, 380)], fill=(140, 70, 60), outline=INK)
    d.rectangle([300, 600, 700, 720], fill=(200, 180, 150), outline=INK, width=5)  # porch
    d.ellipse([1400, 300, 1800, 700], fill=(80, 140, 70), outline=INK, width=5)
    return im


def white_room():
    """A bare white room, front-on: a small white desk in the middle with an empty space for a screen, a white chair, and
    a long dark observation window across the back wall showing a dim room behind the glass."""
    im = Image.new('RGB', (1920, 1080), (236, 238, 240))
    d = ImageDraw.Draw(im)
    _floor(d, 830, (220, 222, 226))
    d.rectangle([300, 200, 1620, 520], fill=(60, 66, 76), outline=INK, width=10)  # glass
    d.rectangle([760, 640, 1160, 670], fill=(250, 250, 250), outline=INK, width=5)  # desk
    d.line([800, 670, 800, 830], fill=INK, width=6)
    d.line([1120, 670, 1120, 830], fill=INK, width=6)
    return im


def office_night():
    """A modern grey office at night, front-on: a big window at the back with city lights, a long grey desk across the
    front with an empty space for a laptop, an office chair, a filing cabinet on the LEFT."""
    im = Image.new('RGB', (1920, 1080), (90, 94, 104))
    d = ImageDraw.Draw(im)
    _floor(d, 840, (70, 72, 80))
    d.rectangle([260, 120, 1660, 560], fill=(20, 26, 46), outline=INK, width=10)
    d.rectangle([400, 660, 1560, 700], fill=(140, 142, 150), outline=INK, width=6)
    d.rectangle([60, 460, 220, 840], fill=(120, 122, 130), outline=INK, width=6)
    return im


def boy_bedroom():
    """A boy's bedroom today, at night, front-on: a bed on the RIGHT with a duvet, a window with blinds on the LEFT, a
    desk with a dark gaming monitor, posters (blank), everything dark blue."""
    im = Image.new('RGB', (1920, 1080), (30, 36, 60))
    d = ImageDraw.Draw(im)
    _floor(d, 840, (50, 46, 56))
    d.rectangle([160, 200, 620, 560], fill=(16, 20, 40), outline=INK, width=10)
    d.rectangle([1000, 640, 1860, 880], fill=(60, 70, 110), outline=INK, width=6)
    d.rectangle([700, 600, 960, 840], fill=(70, 70, 80), outline=INK, width=6)
    return im


SETS = {f.__name__: f for f in (arcade_day, arcade_night, kev_bedroom, bus_stop, house_day, white_room, office_night, boy_bedroom)}

if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    for name in sys.argv[1:] or SETS:
        SETS[name]().save(OUT / f'{name}.png')
        print('layout', name)
