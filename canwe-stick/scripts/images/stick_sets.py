#!/usr/bin/env python3
"""Rough flat layouts of the stick-figure "Can We Come In?" sets (front-on stage views); the image model repaints them.
Characters are never in the plates: Sarah, Mrs Dale, the children and the sheriff are drawn in code on top, and so are
the things that change (the shapes behind the glass, the clock, the baby, the falling snow, the handprints).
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


def _kitchen(day: bool):
    wall = (226, 206, 150) if not day else (232, 220, 186)
    im = Image.new('RGB', (1920, 1080), wall)
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 1920, 40], fill=(200, 184, 140), outline=INK, width=6)  # ceiling edge
    d.polygon([(0, 860), (1920, 860), (1920, 1080), (0, 1080)], fill=(150, 108, 70), outline=INK)  # wooden floor
    for y in (900, 950, 1010):
        d.line([0, y, 1920, y], fill=(120, 86, 56), width=3)
    d.rectangle([0, 820, 1920, 860], fill=(200, 186, 150), outline=INK, width=4)  # skirting
    d.rectangle([110, 250, 400, 860], fill=(150, 104, 66), outline=INK, width=8)  # plain wooden door (left)
    d.rectangle([140, 290, 370, 520], outline=INK, width=4)
    d.rectangle([140, 560, 370, 820], outline=INK, width=4)
    d.ellipse([340, 560, 362, 582], fill=(200, 170, 80), outline=INK, width=3)  # knob
    d.rectangle([470, 400, 540, 520], fill=(214, 204, 170), outline=INK, width=5)  # old wall phone
    d.rectangle([600, 640, 1220, 860], fill=(200, 176, 132), outline=INK, width=6)  # cupboards
    for x in (755, 910, 1065):
        d.line([x, 650, x, 860], fill=INK, width=4)
    d.rectangle([590, 610, 1230, 645], fill=(236, 230, 214), outline=INK, width=5)  # worktop
    d.rectangle([800, 595, 950, 615], fill=(180, 184, 188), outline=INK, width=4)  # sink
    sky = (20, 30, 60) if not day else (210, 226, 240)
    d.rectangle([700, 250, 1100, 520], fill=sky, outline=INK, width=10)  # window over the sink
    d.line([900, 250, 900, 520], fill=INK, width=8)
    d.line([700, 385, 1100, 385], fill=INK, width=8)
    d.polygon([(706, 520), (706, 470), (820, 450), (1000, 470), (1094, 455), (1094, 520)], fill=(236, 240, 246))  # snow outside
    d.rectangle([1260, 300, 1420, 860], fill=(236, 236, 230), outline=INK, width=6)  # old fridge
    d.line([1260, 520, 1420, 520], fill=INK, width=4)
    d.rectangle([1520, 230, 1800, 860], fill=(160, 120, 84), outline=INK, width=8)  # old back door with frosted glass
    d.rectangle([1560, 270, 1760, 600], fill=(196, 206, 212), outline=INK, width=6)  # frosted glass panel
    d.line([1660, 270, 1660, 600], fill=INK, width=5)
    d.line([1560, 435, 1760, 435], fill=INK, width=5)
    d.rectangle([1560, 640, 1760, 820], outline=INK, width=4)
    d.ellipse([1540, 600, 1562, 622], fill=(200, 170, 80), outline=INK, width=3)
    d.ellipse([920, 40, 1000, 90], fill=(250, 240, 200), outline=INK, width=4)  # ceiling lamp
    return im


def kitchen_night():
    """An old farmhouse kitchen at night, front-on like a stage set, warm yellow lamplight: a plain wooden door to the
    rest of the house on the far LEFT, an old beige wall phone beside it; in the middle a worktop with a sink and
    cupboards under a window that is black with night and snow on its sill; an old fridge; on the RIGHT an old wooden back
    door whose upper half is four panes of frosted glass; a wooden floor."""
    return _kitchen(False)


def kitchen_day():
    """The same farmhouse kitchen in the early morning: cold pale daylight through the window, deep snow outside."""
    return _kitchen(True)


def glass_close():
    """A close-up of the old back door: its upper half fills most of the picture - four panes of frosted glass in a
    wooden frame, pale and milky, with only darkness beyond; the wooden lower panel and the brass knob at the bottom;
    a strip of warm kitchen wall at each side."""
    im = Image.new('RGB', (1920, 1080), (226, 206, 150))
    d = ImageDraw.Draw(im)
    d.rectangle([260, 0, 1660, 1080], fill=(160, 120, 84), outline=INK, width=10)  # door
    d.rectangle([340, 60, 1580, 880], fill=(150, 160, 170), outline=INK, width=10)  # glass
    d.line([960, 60, 960, 880], fill=(160, 120, 84), width=34)
    d.line([340, 470, 1580, 470], fill=(160, 120, 84), width=34)
    d.rectangle([340, 920, 1580, 1080], outline=INK, width=6)
    d.ellipse([1600, 900, 1650, 950], fill=(200, 170, 80), outline=INK, width=4)
    return im


def _farm(sky, ground, lit=False, car=None):
    im = Image.new('RGB', (1920, 1080), sky)
    d = ImageDraw.Draw(im)
    d.polygon([(0, 700), (500, 660), (1000, 690), (1500, 650), (1920, 690), (1920, 1080), (0, 1080)], fill=ground, outline=INK)
    for x in (160, 300, 1700, 1820):
        d.line([x, 700, x, 420], fill=INK, width=12)  # bare trees
        d.line([x, 520, x - 60, 450], fill=INK, width=6)
        d.line([x, 480, x + 50, 410], fill=INK, width=6)
    d.rectangle([620, 380, 1300, 760], fill=(236, 236, 232) if not lit else (70, 74, 90), outline=INK, width=8)  # farmhouse
    d.polygon([(580, 390), (960, 180), (1340, 390)], fill=(90, 80, 76), outline=INK)  # roof
    d.rectangle([1120, 230, 1170, 320], fill=(120, 80, 60), outline=INK, width=5)  # chimney
    for x in (680, 820, 1100, 1220):
        d.rectangle([x, 440, x + 70, 540], fill=(40, 50, 70), outline=INK, width=5)  # upstairs windows
    d.rectangle([680, 600, 760, 700], fill=(40, 50, 70), outline=INK, width=5)
    d.rectangle([1160, 600, 1260, 700], fill=(255, 210, 100) if lit else (40, 50, 70), outline=INK, width=5)  # kitchen window
    d.rectangle([900, 600, 1010, 760], fill=(120, 84, 56), outline=INK, width=6)  # front door
    d.rectangle([860, 740, 1050, 770], fill=(170, 160, 150), outline=INK, width=4)  # porch step
    if car:
        d.rounded_rectangle([200, 760, 520, 880], 30, fill=car, outline=INK, width=6)
        d.ellipse([240, 840, 310, 910], fill=INK)
        d.ellipse([410, 840, 480, 910], fill=INK)
    return im


def farm_day():
    """A lonely white two-storey farmhouse on a grey winter afternoon, front-on: deep snow on the ground and the roof,
    flat white fields to the horizon, a few bare black trees, a wooden fence, a pale grey sky; a dark red family car
    parked on the left; a single snowy track up to the porch."""
    return _farm((196, 204, 214), (240, 242, 246), car=(130, 40, 40))


def farm_night():
    """The same lonely farmhouse at night in the snow: dark blue sky, the house dark and grey, every window black but
    one - the kitchen window at the lower right glowing warm yellow; deep snow, bare trees, falling snow."""
    return _farm((18, 24, 44), (150, 160, 186), lit=True)


def farm_dawn():
    """The same farmhouse at dawn after the snow: a pale pink and grey sky, smooth untouched snow everywhere around the
    house with not a single footprint, a county sheriff's patrol car (white with a dark stripe and a light bar on the
    roof) parked on the left."""
    return _farm((226, 196, 196), (236, 236, 244), car=(236, 236, 236))


def hallway_dark():
    """A narrow, dark, old hallway seen from an open doorway, in one-point perspective: faded peeling wallpaper, a row of
    old coats on hooks and old boots along the left wall, bare wooden floorboards, and at the far end a steep wooden
    staircase going up into total black; the only light spills in from behind the viewer."""
    im = Image.new('RGB', (1920, 1080), (40, 38, 46))
    d = ImageDraw.Draw(im)
    d.polygon([(0, 0), (800, 330), (800, 700), (0, 1080)], fill=(70, 62, 60), outline=INK)  # left wall
    d.polygon([(1920, 0), (1120, 330), (1120, 700), (1920, 1080)], fill=(60, 54, 54), outline=INK)  # right wall
    d.polygon([(0, 1080), (800, 700), (1120, 700), (1920, 1080)], fill=(84, 64, 46), outline=INK)  # floor
    d.polygon([(0, 0), (1920, 0), (1120, 330), (800, 330)], fill=(50, 46, 50), outline=INK)  # ceiling
    d.rectangle([800, 330, 1120, 700], fill=(10, 10, 14), outline=INK, width=6)  # far end
    for i in range(7):
        y = 700 - i * 50
        d.line([830, y, 1090, y], fill=(60, 50, 40), width=8)  # stairs into the black
    for x, y in ((120, 280), (300, 330), (460, 380), (600, 420)):
        d.rectangle([x, y, x + 90, y + 260], fill=(90, 80, 70), outline=INK, width=4)  # coats
    for x in (160, 380, 560):
        d.rectangle([x, 880 - x // 6, x + 70, 930 - x // 6], fill=(40, 30, 24), outline=INK, width=3)  # boots
    return im


def kitchen_now():
    """A small modern kitchen in a city flat late at night, front-on: a little round table with two chairs in the middle
    under one low pendant lamp, a dark window behind with distant city lights, plain modern cupboards on the left, a
    kettle, a pale wall; dim and quiet, lit only by the lamp."""
    im = Image.new('RGB', (1920, 1080), (60, 64, 76))
    d = ImageDraw.Draw(im)
    d.polygon([(0, 860), (1920, 860), (1920, 1080), (0, 1080)], fill=(70, 62, 58), outline=INK)
    d.rectangle([760, 220, 1360, 600], fill=(16, 20, 36), outline=INK, width=10)  # window
    for x, y in ((820, 520), (900, 480), (1040, 540), (1200, 500), (1290, 470)):
        d.rectangle([x, y, x + 12, y + 10], fill=(240, 200, 120))
    d.rectangle([60, 560, 560, 860], fill=(120, 124, 130), outline=INK, width=6)  # cupboards
    d.rectangle([50, 530, 570, 560], fill=(200, 200, 196), outline=INK, width=5)
    d.rectangle([60, 200, 560, 420], fill=(120, 124, 130), outline=INK, width=6)
    d.ellipse([820, 700, 1300, 760], fill=(150, 110, 70), outline=INK, width=6)  # round table top
    d.line([1060, 760, 1060, 860], fill=INK, width=14)
    d.line([1060, 0, 1060, 170], fill=INK, width=4)
    d.polygon([(990, 170), (1130, 170), (1100, 120), (1020, 120)], fill=(240, 220, 150), outline=INK)  # pendant lamp
    return im


SETS = {f.__name__: f for f in (kitchen_night, kitchen_day, glass_close, farm_day, farm_night, farm_dawn, hallway_dark, kitchen_now)}

if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    for name in sys.argv[1:] or SETS:
        SETS[name]().save(OUT / f'{name}.png')
        print('layout', name)
