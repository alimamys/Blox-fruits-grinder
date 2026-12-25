#!/usr/bin/env python3
"""Background plates for the stick-figure "The Brights": a rough code layout of the empty set is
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
    'kitchen_today': 'A warm, ordinary American family kitchen in the evening, seen straight-on like a stage set: a sink and counter with '
                     'wooden cabinets on the LEFT under a dark window, a tall plain white fridge in the middle with nothing on it, and on the '
                     'RIGHT a wide open doorway into a dim living room with a big brown armchair and a lit floor lamp; warm ceiling light, '
                     'lived-in and cosy.' + EMPTY,
    'diner_night': 'Inside a small 1990s American truck-stop diner late at night, seen straight-on like a stage set: a long counter with '
                   'round red stools running across the middle, behind it the back wall with a coffee machine, a pie case and a wide kitchen '
                   'serving hatch at centre-left showing a bright empty kitchen, big windows on the RIGHT wall showing heavy rain and a dark '
                   'parking lot with a payphone on a pole outside, buzzing fluorescent ceiling lights, a black-and-white checkered floor; '
                   'empty and a little lonely.' + EMPTY,
    'diner_outside': 'A small 1990s roadside truck-stop diner at night in heavy rain, seen straight-on like a stage set: a low building with a '
                     'long row of warm glowing windows and a big completely BLANK white sign on a pole on its roof, a wet gravel parking lot '
                     'across the front reflecting the light, a payphone on a pole on the LEFT under one weak lamp, the dark empty highway '
                     'along the bottom; heavy rain everywhere.' + EMPTY,
    'highway_night': 'A long empty two-lane highway across flat American farmland at night in the rain, seen side-on and straight-on, the road '
                     'running across the lower third of the picture with a yellow centre line; dark fields, a cluster of tall grain elevators '
                     'far off on the LEFT, a low line of black trees, a heavy dark sky with low clouds; no other lights anywhere.' + EMPTY,
    'car_back': 'Inside a small 1990s hatchback car at night in the rain, seen from the windshield looking back towards the rear: the empty '
                'driver\'s seat on the LEFT and the empty passenger seat on the RIGHT in the foreground, between them the empty back seat '
                '(a bench), and behind it the rear window, wet with rain, black outside; the grey roof lining above; the dashboard edge '
                'along the bottom; cramped and dark.' + EMPTY,
    'driveway_night': 'A small one-storey American farmhouse at night in the rain, seen straight-on like a stage set: a porch with one yellow '
                      'porch light by the front door, dark windows, a gravel driveway on the RIGHT running in from the road at the bottom, a '
                      'plain mailbox on a post beside the driveway at the front, dark open fields beside the house; lonely.' + EMPTY,
    'ditch_day': 'A grassy roadside ditch beside a flat American field on a grey, misty early morning, seen side-on: the edge of a quiet '
                 'country road at the bottom, a muddy ditch full of long wet grass across the middle, a wire fence and a bare ploughed field '
                 'beyond, a pale grey sky; empty and very quiet.' + EMPTY,
    'barn_day': 'Inside an old wooden barn on a cold, bright winter day, seen straight-on like a stage set: big weathered plank walls, a '
                'tall open doorway on the LEFT with snow and white daylight outside, a hay loft along the top with a wooden ladder on the '
                'RIGHT, a few old tools hanging on hooks, an empty dirt floor in the middle; dusty beams of light.' + EMPTY,
    'car_back_day': 'Inside the SAME small 1990s hatchback car, parked in an old barn on a cold, bright winter day, seen from the windshield '
                    'looking back towards the rear: the empty driver\'s seat on the LEFT and the empty passenger seat on the RIGHT in the '
                    'foreground, the empty back seat between them, and behind it a clean, clear rear window showing the plank wall of the '
                    'barn; dusty, old and cold, soft daylight.' + EMPTY,
    'diner_closed': 'The SAME small roadside truck-stop diner many years later, at night, closed and boarded up, seen straight-on: plywood '
                    'nailed over every window, the big sign on its roof completely BLANK, dark and broken, weeds growing through the cracked '
                    'empty parking lot, the dark empty highway along the bottom, no rain, a few faint stars; abandoned.' + EMPTY,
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
