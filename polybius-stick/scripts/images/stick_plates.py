#!/usr/bin/env python3
"""Background plates for the stick-figure "Polybius": a rough code layout of the empty set is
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
    'arcade_day': 'Inside a small, shabby 1981 American video arcade in the daytime, seen straight-on like a stage set: a row of six '
                  'upright arcade cabinets along the back wall with glowing screens showing only abstract coloured shapes, their '
                  'marquees completely BLANK (no logos, no titles, no words), a wooden change counter with a coin-change machine on '
                  'the LEFT, an EMPTY dim back corner on the RIGHT with bare wall, a pinball machine at the front, a purple carpet '
                  'with a busy space pattern, fluorescent ceiling lights; lively and cheap.' + EMPTY,
    'arcade_night': 'The SAME small 1981 arcade after closing time, at night, seen straight-on: the lights off, the row of six upright '
                    'cabinets along the back wall glowing faintly blue from their screens (abstract shapes only, BLANK marquees, no '
                    'words), the change counter on the LEFT in shadow, the EMPTY dark back corner on the RIGHT, the pinball machine '
                    'at the front, the patterned carpet barely visible; still and eerie.' + EMPTY,
    'kev_bedroom': "A boy's small bedroom in 1981, at night, seen straight-on like a stage set: a single bed with a striped blanket on "
                   'the RIGHT, a window on the LEFT with a streetlight glowing outside, a wooden desk with a model rocket and a desk lamp '
                   '(off), blank posters on the wall, a braided rug; dark blue moonlight.' + EMPTY,
    'bus_stop': 'A bus stop on a quiet street in Portland, Oregon in 1981 at dusk, seen side-on: a small glass bus shelter with a '
                'wooden bench on the LEFT half, a plain bus-stop sign on a pole with a BLANK plate, a wide sidewalk, the empty street '
                'along the bottom, low brick shops with BLANK signs and tall trees behind, a pink and purple evening sky; lonely.' + EMPTY,
    'house_day': 'A small one-storey American house on a quiet tree-lined street on a bright September morning in 1981, seen '
                 'straight-on: a covered porch with steps on the LEFT, a front lawn, a sidewalk, the empty street along the bottom, a '
                 'big tree on the RIGHT, blue sky; ordinary and pleasant.' + EMPTY,
    'white_room': 'A bare, clinical white room, seen straight-on like a stage set: white walls and floor, a small plain white desk in '
                  'the middle with nothing on it, a white chair, and a long dark observation window of one-way glass across the back '
                  'wall showing a dim, shadowy room behind it; cold, even light; unsettling.' + EMPTY,
    'office_night': 'A modern grey corporate office at night, seen straight-on like a stage set: a huge window across the back wall '
                    'showing a city skyline lit up at night, a long grey desk across the front with nothing on it, a black office chair, '
                    'a grey filing cabinet on the LEFT, cold blue light; quiet and expensive.' + EMPTY,
    'boy_bedroom': "A boy's bedroom today, at night, seen straight-on like a stage set: a bed with a dark duvet on the RIGHT, a window "
                   'with blinds on the LEFT and a streetlight outside, a desk with a dark computer monitor (switched off), blank posters, '
                   'a beanbag; dark blue, lit only by the streetlight.' + EMPTY,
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
