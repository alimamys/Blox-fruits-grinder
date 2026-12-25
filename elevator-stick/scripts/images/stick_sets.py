#!/usr/bin/env python3
"""Rough flat layouts of the stick-figure "The Elevator Game" sets (front-on stage views); the image model repaints them.
Characters are never in the plates: Min-jun, Mum, Ji-ho and Mr Park are drawn in code on top, and so are the things
that change (the lift doors, the floor numbers, the note on the fridge, the grey coat, the posters, the "7").
    .venv/bin/python scripts/images/stick_sets.py [names]  -> build/layouts/<set>.png
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'build' / 'layouts'
INK = (20, 20, 20)
STEEL = (168, 172, 176)
STEEL_D = (120, 124, 130)


def lift_inside():
    """Inside a small apartment lift, seen straight-on from the doorway like the inside of a box: brushed steel back
    wall in the middle with a steel handrail across it, the side walls slanting in at left and right, a ceiling with a
    flat light panel, a grey speckled floor; a button panel with two columns of round buttons on the RIGHT side wall,
    and a small dark floor display above it."""
    im = Image.new('RGB', (1920, 1080), STEEL)
    d = ImageDraw.Draw(im)
    d.polygon([(0, 0), (1920, 0), (1400, 170), (520, 170)], fill=(200, 200, 196), outline=INK)  # ceiling
    d.rectangle([700, 40, 1220, 130], fill=(250, 250, 236), outline=INK, width=6)  # light panel
    d.polygon([(0, 0), (520, 170), (520, 860), (0, 1080)], fill=STEEL_D, outline=INK)  # left wall
    d.polygon([(1920, 0), (1400, 170), (1400, 860), (1920, 1080)], fill=STEEL_D, outline=INK)  # right wall
    d.rectangle([520, 170, 1400, 860], fill=STEEL, outline=INK, width=6)  # back wall
    for x in (740, 960, 1180):
        d.line([x, 170, x, 860], fill=(150, 154, 158), width=4)  # panel seams
    d.rectangle([540, 590, 1380, 606], fill=(210, 212, 214), outline=INK, width=4)  # handrail
    d.polygon([(520, 860), (1400, 860), (1920, 1080), (0, 1080)], fill=(110, 108, 104), outline=INK)  # floor
    d.polygon([(1560, 380), (1680, 340), (1680, 700), (1560, 690)], fill=(140, 144, 150), outline=INK)  # button panel
    for i in range(5):
        for j in range(2):
            x = 1585 + j * 50
            y = 420 + i * 52 - j * 8
            d.ellipse([x, y, x + 30, y + 30], fill=(220, 220, 210), outline=INK, width=3)
    d.polygon([(1570, 250), (1680, 214), (1680, 290), (1570, 320)], fill=(20, 20, 24), outline=INK)  # floor display
    return im


def lift_doors():
    """Inside the lift, looking at its front wall: brushed steel all across, the two closed steel sliding doors in the
    middle, a small dark floor display above them, a button panel on the right, a grey speckled floor, a strip of
    ceiling light at the top."""
    im = Image.new('RGB', (1920, 1080), STEEL_D)
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 1920, 60], fill=(230, 230, 220), outline=INK, width=6)  # ceiling light
    d.rectangle([0, 60, 1920, 900], fill=STEEL_D, outline=INK, width=6)  # front wall
    d.rectangle([640, 180, 1280, 902], fill=(140, 144, 150), outline=INK, width=10)  # door frame
    d.rectangle([660, 196, 958, 902], fill=STEEL, outline=INK, width=6)  # left door
    d.rectangle([962, 196, 1260, 902], fill=STEEL, outline=INK, width=6)  # right door
    d.rectangle([860, 90, 1060, 160], fill=(20, 20, 24), outline=INK, width=6)  # floor display
    d.rectangle([1400, 400, 1530, 740], fill=(140, 144, 150), outline=INK, width=6)  # button panel
    for i in range(5):
        for j in range(2):
            x = 1420 + j * 54
            y = 430 + i * 60
            d.ellipse([x, y, x + 34, y + 34], fill=(220, 220, 210), outline=INK, width=3)
    d.rectangle([0, 900, 1920, 1080], fill=(110, 108, 104))  # floor
    d.line([0, 900, 1920, 900], fill=INK, width=6)
    return im


def corridor(red: bool):
    """The open-air corridor of a Korean apartment tower, in one-point perspective: on the left a long wall of identical
    front doors going away into the distance; on the right a waist-high concrete parapet with square pillars, open to
    the sky and the city; a concrete ceiling with round lights; a pale tiled floor."""
    sky = (150, 30, 24) if red else (16, 22, 46)
    im = Image.new('RGB', (1920, 1080), (150, 150, 146))
    d = ImageDraw.Draw(im)
    vx, vy = 1150, 560
    d.polygon([(1920, 0), (1250, 480), (1250, 620), (1920, 760)], fill=sky)  # sky
    if not red:
        for x, h in ((1500, 160), (1600, 220), (1720, 120), (1820, 260), (1380, 90)):
            d.rectangle([x, 700 - h, x + 70, 700], fill=(34, 40, 66))
            d.rectangle([x + 20, 700 - h + 30, x + 32, 700 - h + 42], fill=(255, 220, 140))
    else:
        for x, h in ((1500, 160), (1600, 220), (1720, 120), (1820, 260), (1380, 90)):
            d.rectangle([x, 700 - h, x + 70, 700], fill=(60, 14, 14))
    d.polygon([(0, 0), (1920, 0), (1250, 480), (1050, 480)], fill=(176, 176, 170), outline=INK)  # ceiling
    for k in (0.25, 0.5, 0.72):
        x = 960 + (vx - 960) * k
        y = 140 + (vy - 140) * k * 0.8
        r = 46 * (1 - k * 0.8)
        d.ellipse([x - r, y - r * 0.4, x + r, y + r * 0.4], fill=(250, 250, 230) if not red else (120, 120, 116), outline=INK, width=4)
    d.polygon([(0, 0), (1050, 480), (1050, 640), (0, 1080)], fill=(196, 192, 180), outline=INK)  # left wall
    for x0, x1 in ((80, 300), (420, 590), (660, 780), (840, 920), (960, 1010)):
        def yt(x):
            return 0 + (480 - 0) * x / 1050 + 120 * (1 - x / 1050)
        def yb(x):
            return 1080 - (1080 - 640) * x / 1050
        d.polygon([(x0, yt(x0)), (x1, yt(x1)), (x1, yb(x1)), (x0, yb(x0))], fill=(20, 16, 16) if red else (110, 90, 70), outline=INK)
    d.polygon([(0, 1080), (1050, 640), (1250, 640), (1920, 1080)], fill=(186, 182, 170), outline=INK)  # floor
    d.polygon([(1250, 620), (1920, 760), (1920, 1080), (1250, 640)], fill=(170, 166, 156), outline=INK)  # parapet
    for x in (1350, 1560, 1840):
        k = (x - 1250) / 670
        d.rectangle([x, 480 - 480 * k + 10, x + 40 + 40 * k, 640 + 440 * k * 0.9], fill=(180, 176, 166), outline=INK, width=4)  # pillars
    return im


def corridor_night():
    return corridor(False)


def corridor_red():
    return corridor(True)


def tower_day():
    """Building 7: a tall, plain apartment tower in Seoul on a grey-blue afternoon, front-on, big in the middle-left,
    with rows of small windows and balconies and a wide blank band high on its side; more towers behind; a car park in
    front with a few parked cars; a little shop on the right; a few trees; the ground along the bottom."""
    im = Image.new('RGB', (1920, 1080), (170, 196, 220))
    d = ImageDraw.Draw(im)
    for x, top in ((60, 260), (1250, 300), (1560, 220)):
        d.rectangle([x, top, x + 280, 900], fill=(180, 184, 190), outline=INK, width=5)
    d.rectangle([420, 70, 1060, 900], fill=(226, 224, 216), outline=INK, width=8)  # building 7
    d.rectangle([440, 110, 1040, 230], fill=(236, 234, 226), outline=INK, width=4)  # blank band for the number
    for r in range(13):
        for c in range(6):
            x = 460 + c * 96
            y = 260 + r * 48
            d.rectangle([x, y, x + 60, y + 30], fill=(120, 150, 180), outline=INK, width=3)
    d.rectangle([1100, 720, 1440, 900], fill=(236, 210, 160), outline=INK, width=6)  # shop
    d.rectangle([1100, 690, 1440, 730], fill=(60, 140, 90), outline=INK, width=5)  # awning
    d.rectangle([1150, 760, 1300, 900], fill=(170, 200, 220), outline=INK, width=4)
    for x in (60, 1500, 1840):
        d.ellipse([x - 70, 700, x + 70, 840], fill=(80, 130, 70), outline=INK, width=5)
        d.rectangle([x - 8, 830, x + 8, 900], fill=(100, 70, 50))
    d.rectangle([0, 900, 1920, 1080], fill=(120, 120, 124))  # car park
    d.line([0, 900, 1920, 900], fill=INK, width=6)
    for x in (120, 470, 1560):
        d.rounded_rectangle([x, 930, x + 260, 1010], 26, fill=(200, 200, 210) if x != 470 else (150, 60, 50), outline=INK, width=5)
    return im


def flat_kitchen():
    """A small, plain Korean apartment kitchen and front hall, front-on like a stage set: a tall fridge on the left; a
    counter with a sink and a white rice cooker in the middle, a small window above it; a plain white bedroom door
    between the counter and the front door; the front door of the flat on the right with an empty coat hook on the wall
    beside it; a vinyl wood-look floor."""
    im = Image.new('RGB', (1920, 1080), (220, 214, 196))
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 1920, 110], fill=(236, 232, 220), outline=INK, width=6)  # ceiling
    d.rectangle([0, 110, 1920, 880], fill=(222, 214, 190), outline=INK, width=6)  # back wall
    d.rectangle([150, 300, 430, 882], fill=(236, 238, 238), outline=INK, width=8)  # fridge
    d.line([150, 520, 430, 520], fill=INK, width=6)
    d.rectangle([400, 360, 414, 470], fill=(120, 124, 128))
    d.rectangle([500, 620, 1100, 882], fill=(190, 170, 140), outline=INK, width=6)  # counter
    d.rectangle([500, 600, 1100, 630], fill=(236, 234, 228), outline=INK, width=5)  # worktop
    d.rectangle([600, 300, 920, 520], fill=(190, 214, 230), outline=INK, width=8)  # window
    d.line([760, 300, 760, 520], fill=INK, width=6)
    d.rounded_rectangle([960, 520, 1070, 602], 20, fill=(250, 250, 246), outline=INK, width=5)  # rice cooker
    d.rectangle([1180, 280, 1380, 882], fill=(240, 238, 232), outline=INK, width=8)  # bedroom door
    d.ellipse([1340, 580, 1362, 602], fill=(150, 150, 150), outline=INK, width=3)
    d.rectangle([1540, 250, 1800, 882], fill=(120, 96, 76), outline=INK, width=8)  # front door
    d.ellipse([1560, 560, 1586, 586], fill=(200, 190, 150), outline=INK, width=3)
    d.rectangle([1440, 400, 1470, 412], fill=(110, 100, 90), outline=INK, width=3)  # coat hook
    d.rectangle([0, 880, 1920, 1080], fill=(170, 130, 90))  # floor
    d.line([0, 880, 1920, 880], fill=INK, width=6)
    return im


def lobby():
    """The ground-floor lift lobby of an apartment tower, front-on: a pale tiled back wall with ONE closed steel lift
    door in the middle, a small dark floor display above it and a call button beside it; a guard's desk on the LEFT with
    a small dark CCTV monitor on it and a chair behind; a big empty cork notice board on the RIGHT wall; a glass
    entrance door at the far right; a shiny tiled floor."""
    im = Image.new('RGB', (1920, 1080), (206, 204, 196))
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 1920, 110], fill=(226, 226, 220), outline=INK, width=6)
    for x in (480, 1440):
        d.rectangle([x - 90, 40, x + 90, 80], fill=(250, 250, 236), outline=INK, width=4)
    d.rectangle([0, 110, 1920, 870], fill=(210, 206, 196), outline=INK, width=6)
    d.rectangle([790, 290, 1130, 872], fill=(150, 152, 156), outline=INK, width=10)  # lift frame
    d.rectangle([806, 306, 958, 872], fill=STEEL, outline=INK, width=5)
    d.rectangle([962, 306, 1114, 872], fill=STEEL, outline=INK, width=5)
    d.rectangle([900, 220, 1020, 270], fill=(20, 20, 24), outline=INK, width=5)  # floor display
    d.rectangle([1160, 560, 1200, 640], fill=(140, 144, 150), outline=INK, width=4)  # call button
    d.ellipse([1168, 586, 1192, 610], fill=(230, 230, 220), outline=INK, width=3)
    d.rectangle([1290, 300, 1680, 600], fill=(176, 130, 86), outline=INK, width=8)  # notice board
    d.rectangle([1740, 220, 1920, 872], fill=(160, 190, 200), outline=INK, width=8)  # glass door
    d.rectangle([60, 660, 600, 880], fill=(130, 110, 90), outline=INK, width=6)  # guard desk
    d.rectangle([60, 640, 600, 670], fill=(150, 130, 108), outline=INK, width=5)
    d.rectangle([190, 520, 400, 642], fill=(30, 32, 36), outline=INK, width=6)  # monitor
    d.rectangle([270, 642, 320, 660], fill=(60, 60, 64))
    d.rectangle([0, 870, 1920, 1080], fill=(186, 184, 178))
    d.line([0, 870, 1920, 870], fill=INK, width=6)
    return im


def stairs_red():
    """A concrete stairwell in the apartment tower, seen side-on like a cutaway: one long flight of plain concrete
    stairs going DOWN from the upper left to the lower right, with a metal handrail along it; a landing at the top left
    and at the bottom right; a tall narrow window in the back wall glowing deep red; bare concrete walls; no lights."""
    im = Image.new('RGB', (1920, 1080), (110, 96, 92))
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 1920, 1080], fill=(120, 104, 98))
    d.rectangle([860, 120, 1060, 520], fill=(180, 40, 30), outline=INK, width=8)  # window
    d.rectangle([0, 420, 360, 1080], fill=(140, 128, 120), outline=INK, width=6)  # top landing
    n = 12
    for i in range(n):
        x = 360 + i * 100
        y = 420 + i * 40
        d.rectangle([x, y, x + 100, 1080], fill=(150, 138, 128), outline=INK, width=4)
    d.rectangle([1560, 900, 1920, 1080], fill=(140, 128, 120), outline=INK, width=6)  # bottom landing
    d.line([360, 300, 1560, 780], fill=INK, width=10)  # handrail
    for i in range(0, n + 1, 3):
        x = 360 + i * 100
        d.line([x, 300 + i * 40, x, 420 + i * 40], fill=INK, width=6)
    return im


def city_red():
    """Seoul seen from high up on an apartment corridor, front-on: rows and rows of tall apartment towers stretching to
    the horizon, every window dark, a wide empty road below with no cars, under a huge deep red sky with no sun and no
    clouds; the top of the corridor's concrete parapet runs along the very bottom."""
    im = Image.new('RGB', (1920, 1080), (160, 30, 22))
    d = ImageDraw.Draw(im)
    for row, (base, col) in enumerate(((640, (90, 30, 28)), (760, (64, 22, 22)), (900, (40, 14, 14)))):
        x = -40 + row * 30
        while x < 1960:
            w = 90 + (x * 7 + row * 13) % 60
            h = 160 + (x * 13 + row * 29) % 220 + row * 60
            d.rectangle([x, base - h, x + w, base + 40], fill=col, outline=INK, width=3)
            x += w + 30
    d.rectangle([0, 940, 1920, 1080], fill=(170, 160, 150), outline=INK, width=6)  # parapet
    return im


SETS = {f.__name__: f for f in (lift_inside, lift_doors, corridor_night, corridor_red, tower_day, flat_kitchen, lobby, stairs_red, city_red)}

if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    for name in sys.argv[1:] or SETS:
        SETS[name]().save(OUT / f'{name}.png')
        print('layout', name)
