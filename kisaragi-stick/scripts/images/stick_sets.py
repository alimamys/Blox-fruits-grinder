#!/usr/bin/env python3
"""Rough flat layouts of the stick-figure "Kisaragi Station" sets (front-on stage views); the image model repaints them.
Characters are never in the plates: Daichi, Haruka and the conductor are drawn in code on top, and so are the things
that change (the station sign and clock, the phones, the white car, the headlights, the tunnel lights).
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


def _floor(d, y, col):
    d.polygon([(0, y), (1920, y), (1920, 1080), (0, 1080)], fill=col, outline=INK)


def apt_night():
    """A small, plain Japanese apartment at night, front-on like a stage set: a low wooden table on the floor in the
    middle with a floor cushion, a window behind with distant city lights, a small kitchenette with a kettle on the
    left, a door on the far left, a pale wall, one ceiling light giving a dim warm pool; tidy, lonely."""
    im = Image.new('RGB', (1920, 1080), (70, 72, 84))
    d = ImageDraw.Draw(im)
    _floor(d, 860, (120, 96, 70))
    d.rectangle([60, 240, 330, 860], fill=(110, 100, 90), outline=INK, width=8)  # door
    d.rectangle([380, 560, 760, 860], fill=(150, 150, 150), outline=INK, width=6)  # kitchenette
    d.rectangle([370, 530, 770, 560], fill=(200, 200, 196), outline=INK, width=5)
    d.rectangle([380, 220, 760, 400], fill=(150, 150, 150), outline=INK, width=6)
    d.rectangle([880, 210, 1520, 600], fill=(18, 22, 40), outline=INK, width=10)  # window
    for x, y in ((940, 520), (1010, 480), (1150, 540), (1300, 500), (1420, 470), (1460, 540)):
        d.rectangle([x, y, x + 12, y + 10], fill=(240, 200, 120))
    d.rectangle([960, 760, 1440, 800], fill=(150, 110, 70), outline=INK, width=6)  # low table
    d.rectangle([990, 800, 1010, 860], fill=INK)
    d.rectangle([1390, 800, 1410, 860], fill=INK)
    d.ellipse([1500, 830, 1700, 870], fill=(120, 90, 120), outline=INK, width=4)  # floor cushion
    d.ellipse([1140, 40, 1260, 90], fill=(250, 240, 200), outline=INK, width=4)
    return im


def bedroom_2004():
    """A teenage boy's small bedroom in Japan in 2004 at night, front-on: a low bed along the RIGHT with a rumpled
    duvet, a desk on the LEFT with an old boxy CRT computer monitor and a stack of textbooks, a desk lamp lit, a window
    in the middle with a night sky and dark rooftops, a few plain posters with no writing; lived-in, warm lamplight."""
    im = Image.new('RGB', (1920, 1080), (120, 130, 150))
    d = ImageDraw.Draw(im)
    _floor(d, 860, (160, 130, 96))
    d.rectangle([700, 200, 1180, 540], fill=(20, 28, 56), outline=INK, width=10)  # window
    d.polygon([(706, 540), (706, 470), (820, 440), (900, 470), (1010, 430), (1174, 470), (1174, 540)], fill=(30, 30, 40))  # rooftops
    d.rectangle([80, 600, 560, 640], fill=(170, 130, 90), outline=INK, width=6)  # desk
    d.rectangle([100, 640, 130, 860], fill=INK)
    d.rectangle([510, 640, 540, 860], fill=INK)
    d.rectangle([170, 420, 400, 600], fill=(200, 196, 186), outline=INK, width=6)  # CRT
    d.rectangle([200, 450, 370, 560], fill=(40, 60, 80), outline=INK, width=4)
    d.rectangle([430, 540, 530, 600], fill=(180, 60, 60), outline=INK, width=4)  # books
    d.rectangle([1260, 700, 1880, 860], fill=(90, 110, 160), outline=INK, width=6)  # bed
    d.rectangle([1260, 640, 1420, 720], fill=(230, 230, 230), outline=INK, width=5)  # pillow
    d.rectangle([1300, 220, 1460, 420], fill=(200, 120, 90), outline=INK, width=5)  # poster
    d.rectangle([1560, 260, 1720, 440], fill=(120, 170, 120), outline=INK, width=5)
    return im


def carriage_night():
    """Inside a Japanese local train carriage at night, seen side-on and straight-on: a long padded bench seat running
    along the far side, black night windows above it, hanging hand-straps and a luggage rack, white fluorescent ceiling
    lights, a sliding door in the middle of the far wall and the end door at the RIGHT; the floor in front; cold,
    empty, too bright."""
    im = Image.new('RGB', (1920, 1080), (196, 200, 196))
    d = ImageDraw.Draw(im)
    _floor(d, 860, (110, 110, 104))
    d.rectangle([0, 0, 1920, 120], fill=(220, 224, 220), outline=INK, width=6)  # ceiling
    for x in (200, 760, 1320):
        d.rectangle([x, 40, x + 400, 70], fill=(255, 255, 240), outline=INK, width=4)  # lights
    d.rectangle([0, 680, 1920, 760], fill=(80, 120, 160), outline=INK, width=6)  # bench seat
    d.rectangle([0, 760, 1920, 860], fill=(150, 150, 146), outline=INK, width=6)
    for x0 in (60, 480, 1240, 1640):
        d.rectangle([x0, 260, x0 + 340, 560], fill=(10, 12, 18), outline=INK, width=8)  # black windows
    d.rectangle([880, 200, 1100, 860], fill=(170, 176, 176), outline=INK, width=8)  # sliding door
    d.rectangle([910, 260, 1070, 520], fill=(10, 12, 18), outline=INK, width=5)
    d.line([0, 200, 1920, 200], fill=INK, width=6)  # rack
    for x in range(100, 1900, 160):
        d.line([x, 200, x, 250], fill=INK, width=3)
        d.ellipse([x - 18, 250, x + 18, 286], outline=INK, width=4)  # straps
    return im


def carriage_long():
    """The SAME train carriage seen lengthways in one-point perspective, looking down the aisle to the far end: bench
    seats along both sides, black windows above them, rows of hand-straps, fluorescent lights along the ceiling, and
    at the far end a closed metal door to the driver's cab with a small window glowing with light."""
    im = Image.new('RGB', (1920, 1080), (190, 194, 190))
    d = ImageDraw.Draw(im)
    d.polygon([(0, 0), (840, 380), (840, 700), (0, 1080)], fill=(176, 180, 176), outline=INK)
    d.polygon([(1920, 0), (1080, 380), (1080, 700), (1920, 1080)], fill=(170, 174, 170), outline=INK)
    d.polygon([(0, 1080), (840, 700), (1080, 700), (1920, 1080)], fill=(110, 110, 104), outline=INK)
    d.polygon([(0, 0), (1920, 0), (1080, 380), (840, 380)], fill=(214, 218, 214), outline=INK)
    d.rectangle([840, 380, 1080, 700], fill=(150, 154, 156), outline=INK, width=6)  # cab door
    d.rectangle([900, 420, 1020, 500], fill=(255, 240, 190), outline=INK, width=5)  # lit window
    d.polygon([(0, 760), (840, 640), (840, 690), (0, 880)], fill=(80, 120, 160), outline=INK)  # left bench
    d.polygon([(1920, 760), (1080, 640), (1080, 690), (1920, 880)], fill=(80, 120, 160), outline=INK)
    d.polygon([(0, 250), (840, 450), (840, 560), (0, 560)], fill=(10, 12, 18), outline=INK)  # windows
    d.polygon([(1920, 250), (1080, 450), (1080, 560), (1920, 560)], fill=(10, 12, 18), outline=INK)
    return im


def platform_night():
    """A tiny, empty rural Japanese railway platform at night, seen straight-on from across the tracks: the concrete
    platform with its edge across the lower part of the picture and the rails in front of it, a small old wooden
    shelter with a bench in the middle, ONE lamp post on the right with a single light making a pool of light, a
    blank wooden station name board on two posts left of the shelter (no writing), a plain round clock on a post
    (no numbers), and behind it all dark empty fields and black mountains under a deep blue night sky."""
    im = Image.new('RGB', (1920, 1080), (16, 22, 44))
    d = ImageDraw.Draw(im)
    d.polygon([(0, 560), (300, 470), (620, 520), (980, 440), (1400, 510), (1920, 460), (1920, 640), (0, 640)], fill=(8, 10, 18))  # mountains
    d.rectangle([0, 620, 1920, 760], fill=(30, 40, 34))  # fields
    d.rectangle([0, 740, 1920, 860], fill=(150, 150, 146), outline=INK, width=6)  # platform
    d.rectangle([0, 860, 1920, 1080], fill=(60, 52, 46))  # track bed
    for y in (930, 1010):
        d.line([0, y, 1920, y], fill=(170, 170, 176), width=8)
    d.rectangle([760, 520, 1180, 750], fill=(120, 90, 60), outline=INK, width=8)  # shelter
    d.polygon([(730, 520), (1210, 520), (1160, 470), (780, 470)], fill=(80, 60, 44), outline=INK)
    d.rectangle([820, 660, 1120, 690], fill=(160, 120, 80), outline=INK, width=4)  # bench
    d.rectangle([330, 470, 650, 560], fill=(230, 226, 214), outline=INK, width=8)  # name board
    d.line([360, 560, 360, 750], fill=INK, width=10)
    d.line([620, 560, 620, 750], fill=INK, width=10)
    d.line([1500, 250, 1500, 750], fill=INK, width=12)  # lamp post
    d.rectangle([1450, 240, 1550, 270], fill=(250, 250, 220), outline=INK, width=4)
    d.line([1300, 380, 1300, 750], fill=INK, width=8)  # clock post
    d.ellipse([1255, 300, 1345, 390], fill=(240, 240, 230), outline=INK, width=6)
    return im


def platform_long():
    """The SAME empty rural platform at night seen lengthways in one-point perspective, standing on it and looking
    along it to its far end: the concrete platform narrowing into the distance with the rails beside it on the RIGHT,
    the old wooden shelter on the left, the one lamp post halfway along making a pool of light, and at the far end the
    platform ends in a short ramp down to a narrow country road; dark fields and black mountains under a night sky."""
    im = Image.new('RGB', (1920, 1080), (16, 22, 44))
    d = ImageDraw.Draw(im)
    d.polygon([(0, 520), (500, 430), (900, 470), (1300, 410), (1920, 480), (1920, 600), (0, 600)], fill=(8, 10, 18))
    d.rectangle([0, 580, 1920, 640], fill=(30, 40, 34))
    d.polygon([(0, 1080), (860, 620), (1040, 620), (1300, 1080)], fill=(150, 150, 146), outline=INK)  # platform
    d.polygon([(1300, 1080), (1040, 620), (1100, 620), (1920, 1080)], fill=(60, 52, 46), outline=INK)  # tracks
    d.line([1110, 620, 1560, 1080], fill=(170, 170, 176), width=6)
    d.line([1140, 620, 1820, 1080], fill=(170, 170, 176), width=6)
    d.polygon([(860, 620), (1040, 620), (1000, 640), (820, 640)], fill=(110, 100, 90), outline=INK)  # ramp at the end
    d.rectangle([140, 380, 520, 860], fill=(120, 90, 60), outline=INK, width=8)  # shelter
    d.line([980, 330, 980, 700], fill=INK, width=8)  # lamp halfway
    d.rectangle([950, 320, 1010, 340], fill=(250, 250, 220), outline=INK, width=3)
    return im


def road_night():
    """A narrow country road at night seen side-on and straight-on, running across the lower third of the picture
    between dark flooded rice fields; low black mountains behind under a deep blue sky with a few stars; on the RIGHT
    the road goes into the dark arched mouth of an old concrete tunnel cut into a wooded hillside; no lights anywhere."""
    im = Image.new('RGB', (1920, 1080), (14, 20, 40))
    d = ImageDraw.Draw(im)
    d.polygon([(0, 560), (400, 470), (800, 520), (1200, 430), (1920, 500), (1920, 700), (0, 700)], fill=(8, 10, 18))
    d.rectangle([0, 680, 1920, 790], fill=(24, 34, 40))  # rice fields
    d.rectangle([0, 790, 1920, 900], fill=(54, 54, 58), outline=INK, width=6)  # road
    d.line([0, 845, 1920, 845], fill=(200, 200, 190), width=4)
    d.rectangle([0, 900, 1920, 1080], fill=(22, 30, 34))
    d.polygon([(1360, 900), (1360, 420), (1920, 360), (1920, 900)], fill=(20, 30, 24), outline=INK)  # hillside
    d.chord([1460, 600, 1760, 1000], 180, 360, fill=(110, 110, 106), outline=INK, width=8)  # tunnel arch
    d.chord([1500, 640, 1720, 960], 180, 360, fill=(4, 4, 6))
    d.rectangle([1500, 800, 1720, 900], fill=(4, 4, 6))
    return im


def car_inside():
    """Inside a small Japanese car at night, seen from the dashboard looking back at the two front seats: the driver's
    seat on the RIGHT (Japan drives on the left) and the passenger seat on the LEFT, the black side windows behind them
    with nothing outside, the roof lining above, a faint green glow from the dashboard on everything; cramped and dark."""
    im = Image.new('RGB', (1920, 1080), (24, 28, 30))
    d = ImageDraw.Draw(im)
    d.polygon([(0, 0), (1920, 0), (1700, 180), (220, 180)], fill=(60, 62, 64), outline=INK)  # roof lining
    d.rectangle([120, 200, 820, 560], fill=(6, 8, 12), outline=INK, width=8)  # left window
    d.rectangle([1100, 200, 1800, 560], fill=(6, 8, 12), outline=INK, width=8)  # right window
    for x in (300, 1180):
        d.rounded_rectangle([x, 380, x + 440, 980], 60, fill=(70, 66, 64), outline=INK, width=8)  # seats
        d.rounded_rectangle([x + 120, 260, x + 320, 400], 40, fill=(70, 66, 64), outline=INK, width=6)  # headrests
    d.rectangle([0, 940, 1920, 1080], fill=(30, 32, 34), outline=INK, width=6)  # dashboard edge
    return im


def station_day():
    """An ordinary small Japanese suburban railway platform on a grey afternoon, seen straight-on from across the
    tracks: the concrete platform with a yellow tactile strip along its edge, the rails in front, a modern glass and
    steel shelter with a bench, a blank station name board (no writing), a vending machine, overhead wires, low
    houses and power lines behind; ordinary, empty, a little sad."""
    im = Image.new('RGB', (1920, 1080), (190, 196, 204))
    d = ImageDraw.Draw(im)
    for x0, h in ((0, 320), (300, 260), (620, 300), (1000, 280), (1380, 330), (1700, 290)):
        d.rectangle([x0, 620 - h // 2, x0 + 280, 640], fill=(150, 140, 130), outline=INK, width=5)  # houses
    d.rectangle([0, 740, 1920, 860], fill=(170, 170, 166), outline=INK, width=6)
    d.rectangle([0, 740, 1920, 760], fill=(230, 200, 60))
    d.rectangle([0, 860, 1920, 1080], fill=(90, 84, 78))
    for y in (930, 1010):
        d.line([0, y, 1920, y], fill=(180, 180, 186), width=8)
    d.rectangle([720, 480, 1260, 750], fill=(200, 214, 220), outline=INK, width=8)  # glass shelter
    d.rectangle([780, 660, 1200, 690], fill=(120, 120, 124), outline=INK, width=4)
    d.rectangle([300, 480, 620, 560], fill=(240, 240, 236), outline=INK, width=8)  # name board
    d.line([330, 560, 330, 750], fill=INK, width=10)
    d.line([590, 560, 590, 750], fill=INK, width=10)
    d.rectangle([1420, 520, 1560, 750], fill=(200, 60, 60), outline=INK, width=6)  # vending machine
    d.line([0, 200, 1920, 210], fill=INK, width=4)  # overhead wire
    return im


SETS = {f.__name__: f for f in (apt_night, bedroom_2004, carriage_night, carriage_long, platform_night, platform_long, road_night, car_inside, station_day)}

if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    for name in sys.argv[1:] or SETS:
        SETS[name]().save(OUT / f'{name}.png')
        print('layout', name)
