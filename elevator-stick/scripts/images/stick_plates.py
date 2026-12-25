#!/usr/bin/env python3
"""Background plates for the stick-figure "The Elevator Game": a rough code layout of the empty set is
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
    'lift_inside': 'The inside of a small, plain apartment lift in Seoul, seen straight-on from the open doorway like the inside of a box: a '
                   'brushed stainless steel back wall in the middle with faint vertical panel seams and a steel handrail across it; the steel '
                   'side walls slanting in on the left and right; a pale ceiling with one flat white light panel; a grey speckled floor; on the '
                   'RIGHT side wall a steel button panel with two columns of plain round buttons (no numbers on them) and a small, BLANK, dark '
                   'floor display above it. Cold, clean, ordinary, a little sinister.' + EMPTY,
    'lift_doors': 'Inside a small apartment lift, looking straight at its front wall: brushed stainless steel all across the picture, two closed '
                  'steel sliding doors in the middle inside a steel frame, a small BLANK dark floor display above the doors, a steel button '
                  'panel on the right with two columns of plain round buttons (no numbers), a grey speckled floor along the bottom, a strip of '
                  'white ceiling light along the top. Cold and ordinary.' + EMPTY,
    'corridor_night': 'The long open-air corridor of a Korean apartment tower at night, in one-point perspective going away into the distance: '
                      'on the LEFT a long wall of identical plain brown front doors; on the RIGHT a waist-high concrete parapet with square '
                      'pillars, open to the night sky and a few distant towers with lit windows; a concrete ceiling with small round lights '
                      'glowing; a pale tiled floor. Quiet, late, ordinary.' + EMPTY,
    'corridor_red': 'The SAME long open-air corridor of a Korean apartment tower, in one-point perspective: on the LEFT the long wall of identical '
                    'front doors, but EVERY door is standing wide open onto pitch-black empty flats; on the RIGHT the waist-high concrete parapet '
                    'with square pillars, open to a huge, deep, blood-red sky and dark distant towers with NO lit windows; the round ceiling '
                    'lights are all off; the pale tiled floor lit dull red by the sky. Utterly silent and wrong.' + EMPTY,
    'tower_day': 'An ordinary apartment complex in Seoul on a grey-blue afternoon, seen straight-on: one tall, plain, cream-white apartment tower '
                 'big in the middle-left with rows of small windows and balconies and a wide, plain, EMPTY painted band high up on its side '
                 '(nothing written on it); taller grey towers behind; a car park along the bottom with three parked cars; a small corner shop '
                 'with a green awning on the right; a few small trees. Ordinary, a little drab.' + EMPTY,
    'flat_kitchen': 'A small, plain Korean apartment: the kitchen and front hall seen straight-on like a stage set: a tall white fridge on the '
                    'left (its doors plain and empty); a counter with a sink and a white electric rice cooker in the middle and a small window '
                    'above it; a plain white bedroom door between the counter and the front door; the brown front door of the flat on the '
                    'right with a single EMPTY coat hook on the wall beside it; a cream wall; a wood-look vinyl floor. Modest, tidy, '
                    'lived-in.' + EMPTY,
    'lobby': 'The ground-floor lift lobby of a Korean apartment tower, seen straight-on: a pale tiled back wall with ONE closed steel lift door '
             'in the middle, a small BLANK dark floor display above it and a single call button beside it; a guard\'s wooden desk on the LEFT '
             'with a small, dark, switched-off CCTV monitor on it and an office chair behind it; a big, EMPTY cork notice board on the RIGHT '
             'wall (nothing pinned to it); a glass entrance door at the far right; a shiny pale tiled floor; ceiling lights.' + EMPTY,
    'stairs_red': 'A bare concrete stairwell in an apartment tower, seen side-on like a cutaway: one long flight of plain concrete stairs '
                  'going DOWN from a landing at the upper left to a landing at the lower right, a dark metal handrail along it; a tall narrow '
                  'window in the back wall glowing deep red with the sky outside; bare grey concrete walls lit red; no lamps on. Silent and '
                  'wrong.' + EMPTY,
    'city_red': 'A huge city of apartment towers seen from high up, straight-on: rows and rows of tall plain apartment towers going back to the '
                'horizon, EVERY window dark, a wide empty road below with no cars and no street lights, all under a vast, deep blood-red sky '
                'with no sun and no clouds; the top of a concrete parapet runs along the very bottom of the picture. Dead silent, empty, '
                'wrong.' + EMPTY,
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
