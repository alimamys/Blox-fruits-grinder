#!/usr/bin/env python3
"""Background plates for the stick-figure "Eight Feet Tall": a rough code layout of the empty set is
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
    'apartment_night': 'A small, plain city apartment room in Japan at night, seen straight-on like a stage set: a LOW plain ceiling across the '
                       'top of the picture with a clear edge where it meets the wall; a bare, pale, empty back wall across the left and middle '
                       '(nothing hanging on it - it must stay plain, a shadow will fall on it); a window on the right with a night city of '
                       'tall buildings and a few lit windows; a plain wooden desk in the middle with a small drawer and a bent-arm desk lamp '
                       '(switched off); a simple wooden chair on the left of the desk; a wooden floor. Quiet, lonely, late at night.' + EMPTY,
    'village_day': 'A small mountain village in rural Japan on a bright summer day, seen straight-on: green rice paddies in the foreground and '
                   'the middle, a narrow pale country road crossing the whole picture from left to right, three old wooden farmhouses with '
                   'dark grey tiled roofs in the middle distance, a wooden electricity pole with wires on the right, steep forested green '
                   'mountains behind, a blue summer sky with big white clouds. Peaceful, hot, green.' + EMPTY,
    'river_day': 'A shallow mountain river in rural Japan on a summer morning, seen straight-on: the near bank of grass and round grey stones '
                 'across the bottom, the clear river across the middle with gentle ripples, the FAR bank covered in a thick band of tall '
                 'reeds and pampas grasses, green trees and a forested mountain behind, a soft pale morning sky.' + EMPTY,
    'yard_day': 'The yard of an old Japanese farmhouse on a hot summer afternoon, seen straight-on: on the LEFT the old wooden house with a dark '
                'grey tiled roof, paper sliding doors and a raised wooden porch (engawa) with a dark low space underneath it; a yard of '
                'packed pale earth across the bottom; along the back on the right a very TALL, thick, neatly trimmed green hedge, far taller '
                'than a grown man, with ONE narrow dark gap in it; a bright summer sky above the hedge.' + EMPTY,
    'yard_night': 'The same yard of the old Japanese farmhouse at night, seen straight-on: on the LEFT the old wooden house, its paper sliding '
                  'doors glowing warm yellow from inside, the raised wooden porch with a black space underneath; the yard of packed earth '
                  'across the bottom; along the back on the right the very TALL thick hedge, black-green in the dark, far taller than a man, '
                  'with one narrow pitch-black gap in it; a deep blue night sky with stars above the hedge. Still and eerie.' + EMPTY,
    'kitchen_evening': 'The old kitchen and dining room of a Japanese farmhouse in the evening, seen straight-on like a stage set: dark wooden '
                       'ceiling beams, a plain plaster back wall, a LOW wooden doorway on the left opening into a dark corridor, a stone sink '
                       'counter and wooden shelves of white rice bowls at the back, glass sliding doors on the right open onto the porch and '
                       'an orange dusk sky, a round paper lamp hanging in the middle, tatami mats on the floor. Warm, old, homely.' + EMPTY,
    'backroom_night': 'A small, empty back room of an old Japanese house at night, seen straight-on like the inside of a box: the back wall in '
                      'the middle, the side walls slanting in on the left and right, a dark wooden ceiling, a tatami mat floor, a paper sliding '
                      'door (shoji) in the RIGHT part of the back wall, faintly lit yellow from the corridor behind it; a small alcove on the '
                      'left of the back wall with a blank hanging scroll; a small dim paper lamp on the floor in the front left corner. '
                      'Dark, quiet, frightening.' + EMPTY,
    'van_inside': 'Inside an old Japanese family van at dawn, drawn as a side cutaway like a doll\'s house (we see in through the missing side): '
                  'the van faces RIGHT; the dashboard and steering wheel on the right, the driver\'s seat in the middle-right, a long back '
                  'bench seat on the left and middle, big side windows across the top half showing a grey-blue dawn sky and green rice '
                  'paddies outside, the roof along the top. Cold grey morning light.' + EMPTY,
    'station_day': 'A small country railway station in the mountains of Japan on a summer morning, seen straight-on: a low concrete platform '
                   'across the bottom with a yellow safety line along its edge, a small wooden shelter with a bench on the left, a plain '
                   'white sign board on two posts with NOTHING written on it, the rails beyond the platform, green forested mountains and '
                   'a hazy sky behind. Quiet and empty.' + EMPTY,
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
