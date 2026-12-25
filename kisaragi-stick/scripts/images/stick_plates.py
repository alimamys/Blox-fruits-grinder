#!/usr/bin/env python3
"""Background plates for the stick-figure "Kisaragi Station": a rough code layout of the empty set is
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
    'apt_night': 'A small, plain Japanese apartment at night, seen straight-on like a stage set: a low wooden table on the floor in the middle '
                 'with a flat floor cushion beside it, a big window behind with distant city lights, a small kitchenette with a kettle on the '
                 'LEFT, a plain door on the far LEFT, pale walls, one ceiling light giving a dim warm pool of light; tidy, quiet, lonely.' + EMPTY,
    'bedroom_2004': 'A teenage boy\'s small bedroom in Japan in 2004 at night, seen straight-on like a stage set: a low bed along the RIGHT with a '
                    'rumpled blue duvet and a pillow, a desk on the LEFT with an old boxy beige CRT computer monitor and a stack of textbooks, a '
                    'small desk lamp switched on, a window in the middle showing a night sky over dark rooftops, two plain posters on the wall '
                    'with simple shapes and no writing; lived-in, warm lamplight.' + EMPTY,
    'carriage_night': 'Inside an empty Japanese local commuter train carriage late at night, seen side-on and straight-on: one long padded blue '
                      'bench seat running along the far side, black night windows above it with nothing visible outside, a sliding door in '
                      'the middle of the far wall, a luggage rack and rows of hanging hand-straps, white fluorescent ceiling lights, a grey '
                      'floor in front; cold, empty, too bright.' + EMPTY,
    'carriage_long': 'The SAME empty Japanese commuter train carriage at night, seen lengthways in one-point perspective looking straight down '
                     'the aisle to the far end: long blue bench seats along both sides, black night windows above them, rows of hanging '
                     'hand-straps, fluorescent lights along the ceiling, and at the far end a closed grey metal door to the driver\'s cab with '
                     'one small window glowing with warm light; cold and too bright.' + EMPTY,
    'platform_night': 'A tiny, empty rural Japanese railway platform at night, seen straight-on from across the tracks like a stage set: the '
                      'concrete platform with its edge across the lower part of the picture and the rails in front of it, a small old wooden '
                      'shelter with a bench in the middle, ONE lamp post on the RIGHT with a single white light making a pool of light, a '
                      'completely BLANK white wooden station name board on two posts left of the shelter, a plain round clock face on a post '
                      'with no hands and no numbers, and behind it all dark empty fields and black mountains under a deep blue night sky. '
                      'Isolated, silent, wrong.' + EMPTY,
    'platform_long': 'The SAME tiny empty rural Japanese platform at night, seen lengthways in one-point perspective, standing on it and looking '
                     'along it to its far end: the concrete platform narrowing into the distance with the rails beside it on the RIGHT, the old '
                     'wooden shelter on the LEFT in the foreground, one lamp post halfway along making a pool of white light, and at the far '
                     'end the platform ends in a short ramp down to a narrow country road; dark fields and black mountains under a night sky.' + EMPTY,
    'road_night': 'A narrow country road in rural Japan at night, seen side-on and straight-on, running across the lower third of the picture '
                  'between dark flooded rice fields; low black mountains behind under a deep blue sky with a few faint stars; on the RIGHT the '
                  'road goes into the dark arched mouth of an old concrete tunnel cut into a wooded hillside; no lights anywhere.' + EMPTY,
    'car_inside': 'Inside a small Japanese car at night, seen from the dashboard looking back at the two empty front seats: the driver\'s seat '
                  'on the RIGHT and the passenger seat on the LEFT, black side windows behind them with nothing outside, the grey roof '
                  'lining above, a faint green glow from the dashboard lighting everything from below; cramped and dark.' + EMPTY,
    'station_day': 'An ordinary small Japanese suburban railway platform on a grey afternoon, seen straight-on from across the tracks like a '
                   'stage set: the concrete platform with a yellow tactile strip along its edge, the rails in front, a modern glass and steel '
                   'shelter with a bench, a completely BLANK white station name board, a red drinks vending machine, overhead electric wires, '
                   'low houses and power lines behind; ordinary, empty, a little sad.' + EMPTY,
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
