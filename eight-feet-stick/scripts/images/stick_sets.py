#!/usr/bin/env python3
"""Rough flat layouts of the stick-figure "Eight Feet Tall" sets (front-on stage views); the image model repaints them.
Characters are never in the plates: Kenta, Grandpa, Grandma, the uncles and the tall woman are drawn in code on top,
and so are the things that change (the salt bowls, the stone statue, the hat, the cars).
    .venv/bin/python scripts/images/stick_sets.py [names]  -> build/layouts/<set>.png
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'build' / 'layouts'
INK = (20, 20, 20)


def apartment_night():
    """A small city apartment at night, front-on: a LOW ceiling along the top (a plain ceiling and a ceiling edge at
    y=150), a bare pale back wall across the left and middle, a window on the right with the city at night, a plain
    wooden desk in the middle with a desk lamp, a wooden chair on the left of the desk, a wooden floor."""
    im = Image.new('RGB', (1920, 1080), (150, 140, 120))
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 1920, 150], fill=(118, 112, 100), outline=INK, width=6)  # ceiling
    d.rectangle([0, 150, 1920, 900], fill=(170, 162, 140), outline=INK, width=6)  # back wall
    d.rectangle([1360, 260, 1780, 640], fill=(18, 22, 44), outline=INK, width=10)  # window
    for x in (1400, 1470, 1560, 1640, 1700):
        d.rectangle([x, 470 - (x % 7) * 20, x + 50, 640], fill=(40, 44, 70))
        d.rectangle([x + 14, 500, x + 24, 512], fill=(255, 220, 140))
    d.line([1570, 260, 1570, 640], fill=INK, width=8)
    d.rectangle([0, 900, 1920, 1080], fill=(120, 86, 56))  # floor
    d.line([0, 900, 1920, 900], fill=INK, width=6)
    d.rectangle([760, 690, 1160, 720], fill=(140, 100, 64), outline=INK, width=6)  # desk top
    for x in (775, 1120):
        d.rectangle([x, 720, x + 26, 905], fill=(120, 84, 52), outline=INK, width=4)  # desk legs
    d.rectangle([990, 720, 1130, 800], fill=(130, 92, 58), outline=INK, width=4)  # drawer
    d.line([1080, 690, 1050, 590], fill=INK, width=8)  # lamp arm
    d.polygon([(1010, 560), (1080, 560), (1100, 600), (990, 600)], fill=(60, 64, 60), outline=INK)  # lamp shade
    d.rectangle([520, 760, 680, 790], fill=(120, 84, 52), outline=INK, width=5)  # chair seat
    d.rectangle([520, 600, 545, 905], fill=(120, 84, 52), outline=INK, width=4)  # chair back post
    for x in (530, 660):
        d.rectangle([x, 790, x + 18, 905], fill=(120, 84, 52), outline=INK, width=3)
    return im


def village_day():
    """A small mountain village in Japan in summer, front-on: green rice paddies in the foreground and middle, a narrow
    country road crossing the picture from left to right, a few old wooden farmhouses with dark tiled roofs in the
    middle distance, a wooden electricity pole, forested mountains behind, a bright summer sky with big clouds."""
    im = Image.new('RGB', (1920, 1080), (150, 200, 240))
    d = ImageDraw.Draw(im)
    d.polygon([(0, 520), (300, 330), (620, 470), (980, 300), (1380, 480), (1700, 340), (1920, 450), (1920, 640), (0, 640)], fill=(60, 110, 70), outline=INK)  # mountains
    d.rectangle([0, 600, 1920, 1080], fill=(110, 170, 80))  # paddies
    for y in (680, 760):
        d.line([0, y, 1920, y], fill=(80, 130, 60), width=5)  # paddy banks
    for x0 in (300, 640, 1180):
        d.rectangle([x0, 520, x0 + 220, 620], fill=(150, 120, 90), outline=INK, width=5)  # farmhouse
        d.polygon([(x0 - 30, 520), (x0 + 110, 450), (x0 + 250, 520)], fill=(50, 52, 60), outline=INK)  # tiled roof
    d.rectangle([0, 840, 1920, 925], fill=(170, 150, 120), outline=INK, width=5)  # the road
    d.rectangle([0, 925, 1920, 1080], fill=(100, 160, 74))  # paddy in front
    d.rectangle([1640, 420, 1662, 842], fill=(110, 84, 60), outline=INK, width=4)  # pole
    d.line([1600, 450, 1700, 450], fill=INK, width=6)
    return im


def river_day():
    """A shallow mountain river on a summer morning, front-on: the near bank of grass and round stones across the
    bottom, the river across the middle, the FAR bank with a thick band of tall reeds and grasses, green trees and a
    mountain behind, a soft morning sky."""
    im = Image.new('RGB', (1920, 1080), (190, 215, 235))
    d = ImageDraw.Draw(im)
    d.polygon([(0, 380), (500, 220), (1000, 340), (1500, 200), (1920, 330), (1920, 560), (0, 560)], fill=(70, 120, 80), outline=INK)  # hills / trees
    d.rectangle([0, 470, 1920, 640], fill=(120, 150, 80), outline=INK, width=5)  # far bank
    for x in range(0, 1920, 36):
        d.line([x, 640, x + 8, 470 + (x % 5) * 6], fill=(150, 160, 90), width=10)  # reeds
    d.rectangle([0, 640, 1920, 860], fill=(110, 160, 190), outline=INK, width=5)  # river
    for x in range(80, 1900, 260):
        d.line([x, 720 + (x % 3) * 30, x + 120, 720 + (x % 3) * 30], fill=(200, 225, 240), width=5)
    d.rectangle([0, 860, 1920, 1080], fill=(130, 150, 90))  # near bank
    for x in range(60, 1920, 210):
        d.ellipse([x, 880 + (x % 4) * 25, x + 90, 930 + (x % 4) * 25], fill=(150, 150, 140), outline=INK, width=4)  # stones
    return im


def yard(day: bool):
    im = Image.new('RGB', (1920, 1080), (160, 205, 240) if day else (16, 20, 40))
    d = ImageDraw.Draw(im)
    d.rectangle([0, 860, 1920, 1080], fill=(190, 160, 120) if day else (60, 52, 46))  # packed earth yard
    d.line([0, 860, 1920, 860], fill=INK, width=5)
    # the old farmhouse on the left: wall, a tiled roof edge, paper doors and a raised wooden porch with a dark gap below
    d.rectangle([0, 300, 640, 860], fill=(140, 110, 80) if day else (50, 40, 34), outline=INK, width=8)
    d.polygon([(0, 300), (0, 200), (700, 270), (700, 330)], fill=(50, 52, 60) if day else (24, 24, 30), outline=INK)
    for x in range(40, 600, 140):
        d.rectangle([x, 420, x + 120, 720], fill=(236, 228, 205) if day else (255, 214, 140), outline=INK, width=6)  # shoji
    d.rectangle([0, 720, 700, 760], fill=(160, 120, 80) if day else (70, 56, 44), outline=INK, width=6)  # porch boards
    d.rectangle([0, 760, 700, 860], fill=(26, 22, 20), outline=INK, width=6)  # dark space under the porch
    for x in (60, 330, 640):
        d.rectangle([x, 760, x + 22, 860], fill=(120, 90, 60) if day else (50, 40, 30), outline=INK, width=4)
    # the tall hedge along the back, right of the house, with one dark gap in it
    d.rectangle([760, 380, 1920, 862], fill=(50, 110, 50) if day else (18, 36, 26), outline=INK, width=8)
    d.rectangle([1440, 400, 1540, 862], fill=(14, 30, 16) if day else (6, 10, 8), outline=INK, width=6)  # the gap
    return im


def yard_day():
    """The grandparents' yard on a hot summer afternoon, front-on: an old wooden Japanese farmhouse on the LEFT with a
    dark tiled roof, paper sliding doors and a raised wooden porch with a dark low space underneath it; a packed-earth
    yard across the bottom; a very TALL, thick green hedge along the back on the right, much taller than a man, with
    one narrow dark gap in it; bright sky above the hedge."""
    return yard(True)


def yard_night():
    """The same yard at night: the paper doors of the house glowing warm from inside, the hedge black-green against a
    deep blue sky with stars, the narrow gap in the hedge pitch black."""
    return yard(False)


def kitchen_evening():
    """The grandparents' old kitchen and dining room in the evening, front-on: tatami mats on the floor, wooden posts and
    beams, a LOW wooden doorway on the left into a dark corridor, a sink and shelves of bowls at the back, glass sliding
    doors on the right open onto the porch and an orange dusk sky, a paper lamp hanging over the middle."""
    im = Image.new('RGB', (1920, 1080), (150, 120, 90))
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 1920, 120], fill=(90, 66, 44), outline=INK, width=6)  # ceiling beams
    d.rectangle([0, 120, 1920, 860], fill=(196, 170, 130), outline=INK, width=6)  # back wall
    d.rectangle([150, 380, 400, 862], fill=(16, 14, 14), outline=INK, width=10)  # the low doorway (dark corridor)
    d.rectangle([130, 360, 420, 385], fill=(110, 76, 48), outline=INK, width=5)  # lintel
    d.rectangle([620, 520, 1100, 640], fill=(150, 150, 150), outline=INK, width=6)  # sink counter
    for y in (330, 420):
        d.rectangle([620, y, 1100, y + 16], fill=(110, 76, 48), outline=INK, width=4)  # shelves
        for x in range(640, 1080, 80):
            d.ellipse([x, y - 40, x + 60, y], fill=(220, 215, 205), outline=INK, width=4)  # bowls
    d.rectangle([1340, 260, 1860, 862], fill=(230, 140, 70), outline=INK, width=8)  # glass doors to the dusk
    d.line([1600, 260, 1600, 862], fill=INK, width=8)
    d.line([960, 120, 960, 230], fill=INK, width=5)
    d.ellipse([890, 230, 1030, 330], fill=(250, 230, 180), outline=INK, width=5)  # paper lamp
    d.rectangle([0, 860, 1920, 1080], fill=(190, 180, 120))  # tatami
    for x in range(0, 1920, 320):
        d.line([x, 860, x, 1080], fill=(120, 100, 60), width=5)
    return im


def backroom_night():
    """The back room at night, a small empty tatami room seen straight-on like a box: the back wall in the middle,
    the side walls slanting in at left and right, tatami floor, a paper sliding door (shoji) in the RIGHT part of the
    back wall, faintly lit from the corridor behind it, a small alcove with a hanging scroll (blank) on the left of
    the back wall, a dim paper lamp on the floor; the room is empty."""
    im = Image.new('RGB', (1920, 1080), (60, 52, 44))
    d = ImageDraw.Draw(im)
    d.polygon([(0, 0), (1920, 0), (1600, 160), (320, 160)], fill=(46, 38, 32), outline=INK)  # ceiling
    d.polygon([(0, 0), (320, 160), (320, 760), (0, 1080)], fill=(80, 70, 56), outline=INK)  # left wall
    d.polygon([(1920, 0), (1600, 160), (1600, 760), (1920, 1080)], fill=(80, 70, 56), outline=INK)  # right wall
    d.rectangle([320, 160, 1600, 760], fill=(110, 96, 74), outline=INK, width=6)  # back wall
    d.polygon([(320, 760), (1600, 760), (1920, 1080), (0, 1080)], fill=(150, 140, 90), outline=INK)  # tatami floor
    d.line([960, 760, 960, 1080], fill=(110, 100, 60), width=5)
    d.line([160, 920, 1760, 920], fill=(110, 100, 60), width=5)
    d.rectangle([1120, 250, 1500, 762], fill=(220, 205, 160), outline=INK, width=8)  # shoji door
    for x in (1215, 1310, 1405):
        d.line([x, 250, x, 762], fill=INK, width=4)
    for y in range(330, 760, 90):
        d.line([1120, y, 1500, y], fill=INK, width=4)
    d.rectangle([420, 260, 700, 762], fill=(90, 78, 60), outline=INK, width=6)  # alcove
    d.rectangle([500, 300, 620, 560], fill=(200, 190, 160), outline=INK, width=4)  # blank scroll
    d.ellipse([200, 860, 300, 980], fill=(240, 210, 150), outline=INK, width=5)  # floor lamp
    return im


def van_inside():
    """Inside an old Japanese family van at dawn, drawn as a side cutaway like a doll's house: the van faces RIGHT;
    the driver's seat and the steering wheel on the right, a long back bench seat on the left and middle, big side
    windows across the top half with grey-blue dawn light and green paddies outside, the roof along the top."""
    im = Image.new('RGB', (1920, 1080), (70, 72, 78))
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 1920, 110], fill=(90, 90, 94), outline=INK, width=6)  # roof lining
    d.rectangle([0, 110, 1920, 560], fill=(160, 175, 190), outline=INK, width=6)  # windows (dawn)
    d.rectangle([0, 470, 1920, 560], fill=(90, 130, 90))  # paddies outside
    for x in (560, 1260):
        d.rectangle([x, 110, x + 40, 560], fill=(80, 80, 84), outline=INK, width=5)  # pillars
    d.polygon([(1600, 110), (1920, 110), (1920, 560), (1740, 560)], fill=(170, 185, 200), outline=INK)  # windscreen
    d.rectangle([0, 560, 1920, 1080], fill=(100, 98, 96), outline=INK, width=6)  # doors / body
    d.rectangle([1560, 560, 1920, 760], fill=(60, 60, 62), outline=INK, width=6)  # dashboard
    d.ellipse([1560, 520, 1720, 680], outline=INK, width=14)  # steering wheel
    d.rectangle([1160, 520, 1280, 900], fill=(80, 84, 100), outline=INK, width=6)  # driver seat back
    d.rectangle([1160, 820, 1500, 900], fill=(80, 84, 100), outline=INK, width=6)  # driver seat
    d.rectangle([120, 520, 240, 900], fill=(80, 84, 100), outline=INK, width=6)  # bench back
    d.rectangle([120, 820, 1000, 900], fill=(80, 84, 100), outline=INK, width=6)  # long bench seat
    return im


def station_day():
    """A small country railway station in the mountains on a summer morning, front-on: a low concrete platform across
    the bottom, a small wooden shelter with a bench on the left, a plain blank sign board on two posts (no writing),
    the rails beyond the platform, green forested mountains and a hazy sky behind."""
    im = Image.new('RGB', (1920, 1080), (180, 205, 225))
    d = ImageDraw.Draw(im)
    d.polygon([(0, 420), (600, 260), (1100, 400), (1600, 280), (1920, 380), (1920, 660), (0, 660)], fill=(70, 120, 80), outline=INK)
    d.rectangle([0, 640, 1920, 720], fill=(120, 110, 100), outline=INK, width=5)  # rails bed
    for y in (665, 695):
        d.line([0, y, 1920, y], fill=(80, 80, 84), width=6)
    d.rectangle([0, 720, 1920, 1080], fill=(170, 168, 160), outline=INK, width=6)  # platform
    d.rectangle([0, 720, 1920, 742], fill=(220, 200, 90))  # platform edge line
    d.rectangle([120, 470, 560, 500], fill=(90, 70, 50), outline=INK, width=6)  # shelter roof
    for x in (150, 520):
        d.rectangle([x, 500, x + 20, 880], fill=(110, 84, 60), outline=INK, width=4)
    d.rectangle([200, 780, 500, 805], fill=(130, 96, 66), outline=INK, width=5)  # bench
    d.rectangle([1300, 560, 1620, 660], fill=(240, 240, 235), outline=INK, width=6)  # blank sign
    for x in (1330, 1580):
        d.rectangle([x, 660, x + 14, 880], fill=(110, 110, 110), outline=INK, width=3)
    return im


SETS = {f.__name__: f for f in (apartment_night, village_day, river_day, yard_day, yard_night, kitchen_evening, backroom_night, van_inside, station_day)}

if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    for n in sys.argv[1:] or list(SETS):
        SETS[n]().save(OUT / f'{n}.png')
        print('layout', n)
