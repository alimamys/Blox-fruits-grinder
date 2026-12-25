#!/usr/bin/env python3
"""Rough flat layouts of the stick-figure "The Brights" sets (front-on stage views); the image model repaints them.
Characters are never in the plates: Amy, Carol, Ray, Leon and the deputy are drawn in code on top, and so are the
things that move or change (the cars and the truck, the headlights and the brights, the mirror, the fog and the
writing on the glass, the diner's sign, the photo, the phone).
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


def _rain(d, col=(120, 130, 150)):
    for i in range(140):
        x = (i * 137) % 1920
        y = (i * 251) % 1080
        d.line([x, y, x - 10, y + 40], fill=col, width=2)


def kitchen_today():
    """A warm American family kitchen in the evening, front-on: a sink and counter on the LEFT under a dark window, a
    tall fridge in the middle, an open doorway on the RIGHT into the living room with an armchair and a lamp."""
    im = Image.new('RGB', (1920, 1080), (200, 170, 130))
    d = ImageDraw.Draw(im)
    _floor(d, 850, (150, 110, 80))
    d.rectangle([80, 560, 760, 850], fill=(130, 90, 60), outline=INK, width=6)  # cabinets
    d.rectangle([70, 530, 770, 560], fill=(220, 210, 190), outline=INK, width=5)  # counter
    d.rectangle([300, 500, 440, 540], fill=(170, 170, 180), outline=INK, width=4)  # sink tap
    d.rectangle([200, 220, 640, 480], fill=(30, 36, 60), outline=INK, width=10)  # window
    d.rectangle([860, 260, 1120, 850], fill=(235, 232, 222), outline=INK, width=8)  # fridge
    d.line([860, 480, 1120, 480], fill=INK, width=5)
    d.rectangle([1260, 220, 1720, 850], fill=(120, 96, 80), outline=INK, width=10)  # doorway
    d.rectangle([1300, 600, 1560, 850], fill=(110, 70, 60), outline=INK, width=5)  # armchair
    d.rectangle([1600, 420, 1660, 600], fill=(240, 220, 160), outline=INK, width=4)  # lamp
    d.ellipse([880, 40, 1040, 90], fill=(250, 240, 200), outline=INK, width=4)
    return im


def diner_night():
    """Inside a small 1990s American truck-stop diner at night, front-on: a long counter with round red stools across the
    middle, behind it the back wall with a coffee machine and a pie case and a wide kitchen hatch (serving window) at
    centre-left showing the bright kitchen, big windows on the RIGHT wall showing rain and the dark lot with a payphone
    on a pole outside; fluorescent ceiling lights, a checkered floor."""
    im = Image.new('RGB', (1920, 1080), (190, 200, 190))
    d = ImageDraw.Draw(im)
    _floor(d, 880, (200, 200, 200))
    d.rectangle([380, 300, 900, 520], fill=(250, 236, 200), outline=INK, width=10)  # kitchen hatch
    d.rectangle([420, 520, 860, 545], fill=(170, 170, 176), outline=INK, width=4)
    d.rectangle([120, 400, 300, 600], fill=(80, 80, 86), outline=INK, width=6)  # coffee machine
    d.rectangle([960, 440, 1200, 600], fill=(220, 230, 236), outline=INK, width=6)  # pie case
    d.rectangle([0, 640, 1300, 760], fill=(160, 60, 60), outline=INK, width=8)  # counter
    d.rectangle([0, 620, 1320, 645], fill=(220, 220, 214), outline=INK, width=5)
    for x in range(120, 1300, 220):
        d.ellipse([x, 780, x + 90, 810], fill=(190, 40, 40), outline=INK, width=4)
        d.line([x + 45, 810, x + 45, 880], fill=INK, width=8)
    d.rectangle([1400, 200, 1900, 720], fill=(16, 20, 34), outline=INK, width=10)  # window
    d.line([1650, 200, 1650, 720], fill=INK, width=8)
    d.rectangle([1720, 460, 1780, 560], fill=(120, 124, 130), outline=INK, width=4)  # payphone outside
    d.line([1750, 560, 1750, 700], fill=INK, width=6)
    for x in (300, 900, 1500):
        d.rectangle([x, 60, x + 260, 84], fill=(250, 250, 240), outline=INK, width=4)
    return im


def diner_outside():
    """A small 1990s roadside truck-stop diner at night in heavy rain, front-on: a low building with a long row of
    glowing windows and a big BLANK sign on a pole on the roof, a wet gravel lot across the front reflecting the light,
    a payphone on a pole on the LEFT under one weak lamp, the dark highway along the bottom; rain everywhere."""
    im = Image.new('RGB', (1920, 1080), (12, 16, 30))
    d = ImageDraw.Draw(im)
    d.rectangle([0, 700, 1920, 900], fill=(60, 56, 54), outline=INK, width=6)  # lot
    d.rectangle([0, 900, 1920, 1080], fill=(30, 30, 34))
    d.line([0, 990, 1920, 990], fill=(200, 190, 100), width=6)
    d.rectangle([560, 420, 1700, 720], fill=(170, 160, 150), outline=INK, width=8)  # diner
    for x in range(620, 1660, 160):
        d.rectangle([x, 480, x + 120, 600], fill=(250, 220, 150), outline=INK, width=5)
    d.rectangle([1500, 600, 1600, 720], fill=(250, 220, 150), outline=INK, width=5)  # door
    d.rectangle([800, 230, 1300, 380], fill=(240, 240, 230), outline=INK, width=8)  # blank sign
    d.line([1050, 380, 1050, 420], fill=INK, width=10)
    d.rectangle([240, 520, 320, 640], fill=(120, 124, 130), outline=INK, width=5)  # payphone
    d.line([280, 640, 280, 780], fill=INK, width=8)
    d.line([200, 300, 200, 780], fill=INK, width=8)  # lamp
    d.ellipse([170, 280, 230, 320], fill=(250, 240, 200), outline=INK, width=4)
    _rain(d)
    return im


def highway_night():
    """A long empty two-lane highway across flat farmland at night in the rain, seen side-on and straight-on, the road
    running across the lower third; dark fields, a line of tall grain elevators far off on the LEFT, a low line of
    trees, a black sky with low clouds; no other lights anywhere."""
    im = Image.new('RGB', (1920, 1080), (14, 18, 30))
    d = ImageDraw.Draw(im)
    d.rectangle([0, 600, 1920, 760], fill=(20, 26, 24))  # fields
    for x in (180, 260, 340):
        d.rectangle([x, 380, x + 70, 600], fill=(40, 42, 50), outline=INK, width=5)  # grain elevators
    d.polygon([(600, 600), (900, 560), (1300, 580), (1920, 560), (1920, 600)], fill=(10, 14, 14))  # trees
    d.rectangle([0, 760, 1920, 900], fill=(50, 50, 54), outline=INK, width=6)  # road
    d.line([0, 830, 1920, 830], fill=(210, 190, 90), width=5)
    d.rectangle([0, 900, 1920, 1080], fill=(18, 24, 22))
    _rain(d, (90, 100, 120))
    return im


def car_back():
    """Inside a small 1990s hatchback at night in the rain, seen from the windshield looking back: the driver's seat on
    the LEFT and the passenger seat on the RIGHT in the foreground, between them the back seat (a bench), and behind it
    the rear window, wet with rain, dark outside; the roof lining above; the dashboard edge along the bottom."""
    im = Image.new('RGB', (1920, 1080), (26, 28, 34))
    d = ImageDraw.Draw(im)
    d.polygon([(0, 0), (1920, 0), (1620, 200), (300, 200)], fill=(70, 70, 74), outline=INK)  # roof
    d.rectangle([520, 230, 1400, 520], fill=(10, 12, 18), outline=INK, width=10)  # rear window
    d.rectangle([440, 520, 1480, 760], fill=(60, 64, 80), outline=INK, width=8)  # back seat
    for x in (120, 1260):
        d.rounded_rectangle([x, 420, x + 540, 1000], 60, fill=(66, 70, 86), outline=INK, width=8)  # front seats
        d.rounded_rectangle([x + 150, 300, x + 390, 440], 40, fill=(66, 70, 86), outline=INK, width=6)
    d.rectangle([0, 960, 1920, 1080], fill=(30, 32, 36), outline=INK, width=6)
    _rain(d, (80, 90, 110))
    return im


def driveway_night():
    """A small one-storey farmhouse at night, front-on: a porch with one yellow porch light and a front door, dark
    windows, a gravel driveway on the RIGHT running in from the road at the bottom, a mailbox on a post beside the
    driveway at the front, dark fields beside the house, rain."""
    im = Image.new('RGB', (1920, 1080), (14, 18, 30))
    d = ImageDraw.Draw(im)
    d.rectangle([0, 640, 1920, 900], fill=(24, 30, 26))
    d.rectangle([300, 380, 1100, 700], fill=(150, 140, 130), outline=INK, width=8)  # house
    d.polygon([(260, 380), (700, 200), (1140, 380)], fill=(70, 60, 60), outline=INK)
    d.rectangle([640, 520, 760, 700], fill=(90, 70, 60), outline=INK, width=6)  # door
    d.ellipse([780, 520, 810, 550], fill=(255, 230, 150))
    for x in (380, 900):
        d.rectangle([x, 470, x + 120, 580], fill=(20, 24, 36), outline=INK, width=5)
    d.polygon([(1200, 700), (1500, 700), (1920, 960), (1300, 960)], fill=(90, 84, 76), outline=INK)  # driveway
    d.rectangle([1180, 820, 1250, 860], fill=(110, 110, 116), outline=INK, width=4)  # mailbox
    d.line([1215, 860, 1215, 940], fill=INK, width=8)
    d.rectangle([0, 960, 1920, 1080], fill=(44, 44, 48), outline=INK, width=6)  # road
    _rain(d, (90, 100, 120))
    return im


def ditch_day():
    """A grassy roadside ditch beside a flat field on a grey, misty early morning, side-on: the edge of a country road
    at the top, a muddy ditch with long wet grass across the middle, a wire fence and a bare field beyond, a pale sky;
    empty and quiet."""
    im = Image.new('RGB', (1920, 1080), (190, 196, 200))
    d = ImageDraw.Draw(im)
    d.rectangle([0, 480, 1920, 620], fill=(150, 140, 120))  # field
    for x in range(0, 1920, 160):
        d.line([x, 520, x, 640], fill=INK, width=6)
    d.line([0, 560, 1920, 560], fill=INK, width=3)
    d.rectangle([0, 620, 1920, 760], fill=(110, 130, 90))  # grass
    d.polygon([(0, 760), (1920, 760), (1920, 900), (0, 900)], fill=(80, 70, 56), outline=INK)  # ditch
    d.rectangle([0, 900, 1920, 1080], fill=(110, 130, 90))
    return im


def barn_day():
    """Inside an old wooden barn on a cold, bright winter day, front-on: big plank walls, a tall open doorway on the
    LEFT with snow and white daylight outside, a hay loft along the top with a ladder, a few old tools on hooks, an
    empty dirt floor in the middle and the RIGHT; dusty light beams."""
    im = Image.new('RGB', (1920, 1080), (120, 90, 64))
    d = ImageDraw.Draw(im)
    _floor(d, 860, (110, 96, 80))
    d.rectangle([80, 260, 520, 860], fill=(240, 244, 250), outline=INK, width=10)  # doorway
    d.rectangle([80, 700, 520, 860], fill=(250, 250, 252))
    d.rectangle([600, 120, 1920, 300], fill=(100, 76, 54), outline=INK, width=6)  # loft
    d.line([1700, 300, 1680, 860], fill=INK, width=8)
    d.line([1780, 300, 1760, 860], fill=INK, width=8)
    for y in range(360, 860, 60):
        d.line([1690, y, 1770, y], fill=INK, width=6)
    return im


def car_back_day():
    """The SAME small 1990s hatchback, inside, in a barn on a cold bright winter day, seen from the windshield looking
    back: the driver's seat on the LEFT and the passenger seat on the RIGHT in the foreground, the back seat between
    them, and behind it a clean, clear rear window showing the plank wall of the barn; dusty, old, cold."""
    im = Image.new('RGB', (1920, 1080), (90, 80, 70))
    d = ImageDraw.Draw(im)
    d.polygon([(0, 0), (1920, 0), (1620, 200), (300, 200)], fill=(150, 146, 140), outline=INK)
    d.rectangle([520, 230, 1400, 520], fill=(140, 104, 74), outline=INK, width=10)  # rear window (barn wall behind)
    for x in range(560, 1400, 90):
        d.line([x, 240, x, 510], fill=(110, 80, 56), width=4)
    d.rectangle([440, 520, 1480, 760], fill=(90, 100, 130), outline=INK, width=8)
    for x in (120, 1260):
        d.rounded_rectangle([x, 420, x + 540, 1000], 60, fill=(96, 106, 136), outline=INK, width=8)
        d.rounded_rectangle([x + 150, 300, x + 390, 440], 40, fill=(96, 106, 136), outline=INK, width=6)
    d.rectangle([0, 960, 1920, 1080], fill=(60, 60, 64), outline=INK, width=6)
    return im


def diner_closed():
    """The SAME small roadside diner years later, at night, closed and boarded up, front-on: plywood over the windows,
    the big sign on the roof BLANK, dark and broken, weeds in the cracked empty lot, the dark highway along the bottom,
    no rain, a few stars; abandoned."""
    im = Image.new('RGB', (1920, 1080), (12, 16, 30))
    d = ImageDraw.Draw(im)
    d.rectangle([0, 700, 1920, 900], fill=(54, 52, 50), outline=INK, width=6)
    d.rectangle([0, 900, 1920, 1080], fill=(30, 30, 34))
    d.line([0, 990, 1920, 990], fill=(160, 150, 90), width=6)
    d.rectangle([560, 420, 1700, 720], fill=(110, 104, 98), outline=INK, width=8)
    for x in range(620, 1660, 160):
        d.rectangle([x, 480, x + 120, 600], fill=(150, 120, 80), outline=INK, width=5)
    d.rectangle([800, 230, 1300, 380], fill=(90, 90, 90), outline=INK, width=8)
    d.line([1050, 380, 1050, 420], fill=INK, width=10)
    return im


SETS = {f.__name__: f for f in (kitchen_today, diner_night, diner_outside, highway_night, car_back, driveway_night, ditch_day, barn_day, car_back_day, diner_closed)}

if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    for name in sys.argv[1:] or SETS:
        SETS[name]().save(OUT / f'{name}.png')
        print('layout', name)
