#!/usr/bin/env python3
"""Background plates for the stick-figure "Can We Come In?": a rough code layout of the empty set is
repainted by the image model in the look of the earlier stick-figure films (The Missing Passenger).
Characters are NOT in the plates - they are drawn and animated in code on top.

    .venv/bin/python scripts/images/stick_plates.py <set> [--model gpt-image-2.5-flare] [--quality low|medium|high] [--tag x]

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
    'kitchen_night': 'An old American farmhouse kitchen at night in winter, seen straight-on like a stage set, lit by warm yellow lamplight from '
                     'one ceiling lamp: on the far LEFT a plain wooden panelled door to the rest of the house, with an old beige wall telephone '
                     'with a coiled cord beside it; in the middle a worn worktop with a sink and wooden cupboards under a window that is black '
                     'with night, with snow piled on the outside sill; an old rounded white fridge; on the RIGHT an old wooden back door whose '
                     'upper half is four panes of milky FROSTED glass, with nothing visible through them but darkness; a worn wooden floor. '
                     'Cosy, old, isolated.' + EMPTY,
    'kitchen_day': 'The SAME old American farmhouse kitchen, straight-on like a stage set, in the early morning: cold pale daylight through the '
                   'window, deep white snow outside; on the far LEFT the plain wooden panelled door with the old beige wall telephone beside it; '
                   'the worktop, sink and wooden cupboards under the window in the middle; the old rounded white fridge; on the RIGHT the old '
                   'wooden back door with four panes of milky FROSTED glass in its upper half; a worn wooden floor; the ceiling lamp off. '
                   'Quiet, cold, the morning after.' + EMPTY,
    'glass_close': 'A close-up, straight-on, of the upper half of an old wooden kitchen door: four big panes of milky, frosted glass in a worn '
                   'wooden frame fill most of the picture, and beyond the glass there is only deep murky darkness (no snow, no sky, no shapes); '
                   'the wooden lower panel and an old brass knob at the bottom; a strip of warm yellow kitchen wall at the left and right edges. '
                   'Warm light on this side, dark on the other.' + EMPTY,
    'farm_day': 'A lonely white two-storey farmhouse in Montana on a grey winter afternoon, seen straight-on from the yard: deep snow on the '
                'ground and the roof, a small porch, a brick chimney, flat white fields going to the horizon, a few bare black trees, a low '
                'wooden fence, a pale grey sky; a dark red family car parked on the LEFT in the snow. Isolated, cold, quiet.' + EMPTY,
    'farm_night': 'The SAME lonely white two-storey farmhouse at night, straight-on from the yard: a deep dark-blue sky, the house grey and dark, '
                  'every window black except ONE - the kitchen window at the lower right of the house, glowing warm yellow; deep snow, bare '
                  'black trees, a low fence, snow falling. Isolated, cold, watched.' + EMPTY,
    'farm_dawn': 'The SAME lonely white two-storey farmhouse at dawn the morning after a snowfall, straight-on from the yard: a pale pink and '
                 'grey sky, smooth, perfectly untouched snow all around the house with NOT ONE footprint, bare black trees, a low fence; a '
                 'county sheriff patrol car (white, with a dark stripe and a light bar on the roof, no writing) parked on the LEFT. Still and '
                 'cold.' + EMPTY,
    'hallway_dark': 'A narrow, dark, old farmhouse hallway seen from an open doorway, in one-point perspective going away from us: faded, '
                    'peeling flowery wallpaper, a row of old-fashioned coats hanging on hooks and a few pairs of old boots along the LEFT wall, '
                    'bare wooden floorboards, a thin old telephone wire running along the bottom of the wall, and at the far end a steep wooden '
                    'staircase going up into total black; the only light is a little warm light spilling in from behind us. Cold, dusty, '
                    'forgotten, frightening.' + EMPTY,
    'kitchen_now': 'A small, modern kitchen in a city apartment late at night, seen straight-on: a little round wooden table with two chairs in '
                   'the middle under one low pendant lamp that gives a pool of warm light, a dark window behind with a few distant city lights, '
                   'plain modern grey cupboards and a kettle on the left, a pale wall; everything else dim and quiet.' + EMPTY,
}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument('sets', nargs='+')
    ap.add_argument('--workers', type=int, default=4)
    ap.add_argument('--model', default='gpt-image-2.5-flare')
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
