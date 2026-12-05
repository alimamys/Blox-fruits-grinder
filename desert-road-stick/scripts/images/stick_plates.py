#!/usr/bin/env python3
"""Background plates for the stick-figure "The Rake": a rough code layout of the empty set is
repainted by the image model in the look of the earlier stick-figure films (The Missing Passenger).
Characters are NOT in the plates - they are drawn and animated in code on top.

    .venv/bin/python scripts/images/stick_plates.py <set> [--model gpt-image-1-mini] [--quality low|medium|high] [--tag x]

Costs go to logs/image_costs.jsonl (same ledger and budget guard as restyle.py; IMAGE_BUDGET_USD).
"""
from __future__ import annotations

import argparse
import os
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import restyle as R  # noqa: E402

ROOT = R.ROOT
STYLE_REFS = [ROOT / 'references' / 'stick' / 'style_night.jpg', ROOT / 'references' / 'stick' / 'style_room.jpg']

# real per-1M-token rates per model (text in, image in, image out)
RATES = {'gpt-image-1-mini': (2, 2.5, 8), 'gpt-image-2': (5, 10, 40), 'gpt-image-2.5-flare': (5, 8, 30)}

STYLE = (
    'ART STYLE - match the reference pictures exactly: a clean, polished 2D cartoon background for an animated YouTube story '
    'with simple stick-figure characters; flat shapes, thick clean dark outlines, soft cel shading, gentle gradients, '
    'a faint paper grain; simple and readable, never photographic, never painterly, no tiny clutter. '
)
EMPTY = ' EMPTY SCENE: no people, no creatures, no animals, no text, no letters, no numbers, no signs.'
SETS = {
    'bend_night': 'A lonely two-lane desert road at night, seen from the side: the road runs across the lower part of the picture and curves '
                  'away into the dark on the RIGHT; at the bend on the right stands a tall old electricity pylon made of steel lattice, broken '
                  'and leaning, its wires hanging loose; soft sand at the road\'s edge in the foreground, low dunes, a huge sky full of stars, '
                  'no moon, deep blue darkness. Lonely and eerie.' + EMPTY,
    'car_inside_night': 'Inside a 2010s family car at night, drawn as a side cutaway like a doll\'s house (we see in through the missing side): '
                        'the car faces RIGHT; the dashboard and steering wheel on the right, the driver\'s front seat in the middle-right, the '
                        'back seat bench on the left, dark side windows across the top half showing the black desert night and stars outside, '
                        'a rear-view mirror hanging at the top of the windscreen on the right, the roof along the top. Dim blue dashboard glow.' + EMPTY,
    'station_night': 'A small, lonely petrol station in the Kuwaiti desert at night, seen from the side: a flat canopy with bright white strip '
                     'lights over two old red fuel pumps in the middle, a small shop on the right with a warm lit window, an oil-stained concrete '
                     'forecourt, the black desert all around, a few stars. The only light for miles.' + EMPTY,
    'house_night': 'A small, old, one-storey Gulf village house at the end of a sand track in the desert at night, seen straight-on: one '
                   'window on the left glowing warm yellow, the other window dark, a plain wooden door in the middle, a low wall and a dead tree '
                   'on the left, sand all around, a sky full of stars. Quiet, sad, waiting.' + EMPTY,
    'house_day': 'The same small, old, one-storey Gulf village house by day, seen straight-on: the pale paint peeling off in patches, both '
                 'windows dusty and dark, the wooden door grey and cracked, a dead garden, a dead tree and a crumbling low wall on the left, '
                 'a sand track leading to the door, harsh pale midday light, a hazy sky. Abandoned-looking but lived in.' + EMPTY,
    'majlis_old': 'An old family majlis (sitting room) in a Gulf house in the afternoon with the curtains drawn, seen straight-on like a '
                  'stage set: plain faded floor cushions along the back wall, a worn red carpet, a low wooden tray in the middle with a brass '
                  'Arabic coffee pot (dallah) and small cups, an EMPTY picture frame hanging on the wall in the middle (the frame is empty, '
                  'just a pale blank inside), heavy dark red curtains closed over a window on the right with one thin bright line of daylight, '
                  'one small lamp on the left. Dim, warm, still, sad.' + EMPTY,
    'cemetery_day': 'A Gulf desert cemetery by day, seen straight-on: flat pale sand, rows of small, low, plain grave stones (two small stones '
                    'per grave, no writing on any of them), a low sand-coloured wall far away, a pale hazy sky, harsh white light, empty and '
                    'quiet; one grave in the front middle is closer and bigger, with a small blank headstone.' + EMPTY,
}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument('sets', nargs='+')
    ap.add_argument('--workers', type=int, default=4)
    ap.add_argument('--model', default='gpt-image-1-mini')
    ap.add_argument('--quality', default='medium')
    ap.add_argument('--tag', default='')
    a = ap.parse_args()
    R.load_env()
    if not os.environ.get('OPENAI_API_KEY'):
        print('OPENAI_API_KEY is missing - add it to .env (not here in chat).')
        return 2
    os.environ['IMAGE_MODEL'] = a.model
    os.environ.setdefault('IMAGE_INPUT_FIDELITY', '')
    t, i, o = RATES.get(a.model, RATES['gpt-image-2'])
    os.environ['IMAGE_PRICE_TEXT_IN'], os.environ['IMAGE_PRICE_IMAGE_IN'], os.environ['IMAGE_PRICE_OUT'] = str(t), str(i), str(o)
    out = ROOT / 'public' / 'plates'
    out.mkdir(parents=True, exist_ok=True)
    styles = [R.png_bytes(R.ref_image(p)) for p in STYLE_REFS]

    def one(name: str) -> str:
        layout = ROOT / 'build' / 'layouts' / f'{name}.png'
        imgs = [R.png_bytes(R.frame_canvas(R.Image.open(layout)))] + styles
        prompt = (
            'Image 1 is a ROUGH LAYOUT made of flat blocks: copy its camera, composition and the position and size of every object exactly, '
            'but redraw everything properly. Images 2 and 3 are STYLE REFERENCES ONLY (do not copy their content). ' + STYLE + 'SCENE: ' + SETS[name] +
            ' Keep the wide 16:9 picture in the middle band of the canvas; extend it naturally into the top and bottom edges.'
        )
        tag = f'{name}{("_" + a.tag) if a.tag else ""}'
        try:
            img = R.openai_edit(imgs, prompt, 'stick_plate', tag, quality=a.quality)
        except Exception as e:  # noqa: BLE001
            return f'FAILED {tag}: {e}'
        R.uncanvas(img).save(out / f'{tag}.jpg', quality=92)
        return f'saved {tag}'

    from concurrent.futures import ThreadPoolExecutor
    with ThreadPoolExecutor(a.workers) as ex:
        for msg in ex.map(one, a.sets):
            print(msg, flush=True)
    return 0


if __name__ == '__main__':
    sys.exit(main())
