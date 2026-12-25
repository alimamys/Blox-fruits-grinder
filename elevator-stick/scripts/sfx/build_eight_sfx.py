#!/usr/bin/env python3
"""Sounds for "Eight Feet Tall", built from REAL recordings (FSD50K CC0 / CC-BY clips), with the machinery of
build_real_sfx.py (normalising, seamless bed loops, credits):

  cicadas       - bed: a wall of summer cicadas in the trees by day
  summer_night  - bed: a country night in summer: frogs in the paddies, crickets
  chopsticks    - chopsticks laid down on a wooden table
  bowl_drop     - a rice bowl dropped on the table: the knock and the rocking rattle
  dog_whine     - the dog in the yard whining
  tree_split    - a huge old pine splitting down the middle: a deep wooden crack and the groan of the two halves
  salt_hiss     - the salt in the bowls hissing as it goes black

    .venv/bin/python scripts/sfx/build_eight_sfx.py            # build all of them
    .venv/bin/python scripts/sfx/build_eight_sfx.py cicadas
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

import build_real_sfx as B  # noqa: E402
import sfxlib as L  # noqa: E402
from sfxlib import (SR, fade, hits, hp, lp, mix, place, reverb, secs, semis, src, vari, zeros)  # noqa: E402

META = L.CACHE / 'meta'

# FSD50K clips used here (all CC0 or CC-BY); registered in sources.json on first run
FSD_IDS = [
    268958,  # cicada insects, morning (CC0)
    58498,   # cicada solo, close (CC-BY)
    344118,  # cicadas and frogs, summer night (CC0)
    33794,   # vineyard at night, crickets (CC-BY)
    406272,  # hit - wooden 02 (CC0)
    406273,  # hit - wooden 01 (CC0)
    406276,  # hit - wooden 06 (CC0)
    435557,  # cup put down on a table (CC-BY)
    417724,  # plate and bowl rocking, clatter (CC0)
    127111,  # dog crying for a hug (CC0)
    415289,  # stick breaking (CC-BY)
    405755,  # water into a hot pan, sizzle (CC0)
]


def register_sources() -> None:
    """Add the FSD50K clips above to sources.json (title, author, licence) from the dataset metadata."""
    srcs = json.loads((HERE / 'sources.json').read_text())
    need = [i for i in FSD_IDS if f'fsd:{i}' not in srcs]
    if not need:
        return
    info = {}
    for split in ('dev', 'eval'):
        d = json.loads((META / f'{split}_clips_info_FSD50K.json').read_text())
        for k, v in d.items():
            v['split'] = split
            info[int(k)] = v
    for i in need:
        v = info[i]
        lic = v['license']
        if 'publicdomain/zero' in lic:
            name = 'CC0-1.0'
        elif '/by/' in lic:
            name = f"CC-BY-{lic.rstrip('/').split('/')[-1]}"
        else:
            raise SystemExit(f'{i}: licence not allowed: {lic}')
        srcs[f'fsd:{i}'] = {
            'author': v.get('uploader', ''),
            'dataset': 'FSD50K (Fonseca et al. 2022), file mirror huggingface.co/datasets/Fhrozen/FSD50k',
            'freesound_id': i,
            'license': name,
            'split': v['split'],
            'title': v.get('title', ''),
            'url': f'https://freesound.org/s/{i}/',
        }
    (HERE / 'sources.json').write_text(json.dumps(srcs, indent=1, sort_keys=True))
    L.SOURCES.update(srcs)


register_sources()

sfx = B.sfx


def first_hit(key: str, max_len=1.5, thr=-34.0) -> np.ndarray:
    hs = hits(src(key), thr_db=thr, max_len=max_len)
    return hs[0] if hs else src(key, 0, max_len)


def tile(x: np.ndarray, T: float) -> np.ndarray:
    return np.concatenate([x] * max(1, int(np.ceil((T + 3.5) * SR / max(1, len(x))))))


@sfx('cicadas', 'bed', -29.0, None, 'a wall of summer cicadas in the trees by day')
def cicadas():
    T = 20.0
    a = L.loop(tile(src('fsd:268958'), T), T, 3.0)
    b = L.loop(tile(src('fsd:58498'), T), T, 3.0)
    x = mix((hp(a, 500), 0.0, 1.0), (hp(b, 900), 0.0, 0.35), length=T)
    return lp(x, 11000)


@sfx('summer_night', 'bed', -31.0, None, 'a country night in summer: frogs in the paddies, crickets')
def summer_night():
    T = 20.0
    a = L.loop(tile(src('fsd:344118'), T), T, 3.0)
    b = L.loop(tile(src('fsd:33794'), T), T, 3.0)
    x = mix((hp(a, 90), 0.0, 1.0), (hp(b, 400), 0.0, 0.5), length=T)
    return lp(x, 9000)


@sfx('chopsticks', 'oneshot', -3.0, 1.0, 'chopsticks laid down on a wooden table')
def chopsticks():
    a = hp(vari(first_hit('fsd:406273', 0.25), semis(7)), 700)
    b = hp(vari(first_hit('fsd:406272', 0.25), semis(9)), 700)
    c = hp(vari(first_hit('fsd:406276', 0.25), semis(8)), 700)
    out = zeros(1.0)
    place(out, a, 0.02, 1.0)
    place(out, b, 0.075, 0.7)
    place(out, c, 0.21, 0.35)
    return fade(reverb(out, 'bedroom', wet=0.1), 0.0, 0.3)


@sfx('bowl_drop', 'oneshot', -4.0, 2.4, 'a rice bowl dropped on the table: the knock and the rocking rattle')
def bowl_drop():
    knock = first_hit('fsd:435557', 0.8, thr=-40)
    rat = src('fsd:417724')
    on = L.onsets(rat, thr_db=-38)
    t0 = on[0] / SR if on else 0.0
    rat = vari(rat[secs(max(0.0, t0 - 0.01)): secs(t0 + 1.9)], semis(2))
    x = mix((lp(knock, 6000), 0.0, 1.0), (fade(rat, 0.0, 0.8), 0.07, 0.6), length=2.4)
    x = reverb(x, 'bedroom', wet=0.12)
    return fade(x, 0.0, 0.6)


@sfx('dog_whine', 'oneshot', -10.0, 3.2, 'the dog in the yard whining, a little way off')
def dog_whine():
    x = src('fsd:127111')
    on = L.onsets(x, thr_db=-40)
    t0 = on[0] / SR if on else 0.0
    x = x[secs(max(0.0, t0 - 0.05)): secs(t0 + 3.1)]
    x = lp(hp(x, 250), 6500)
    return fade(reverb(x, 'bedroom', wet=0.2), 0.02, 0.9)


@sfx('tree_split', 'oneshot', -5.0, 3.0, 'a huge old pine splitting down the middle')
def tree_split():
    snap = first_hit('fsd:415289', 0.6, thr=-36)
    deep = vari(snap, semis(-14))   # the trunk: a deep, slow crack
    mid = vari(snap, semis(-7))     # the split running up through it
    hi = vari(snap, semis(-2))      # splinters
    groan = lp(vari(snap, semis(-24)), 900)  # the two halves leaning apart
    x = mix((lp(deep, 3000), 0.0, 1.0), (lp(mid, 5000), 0.07, 0.75), (lp(hi, 8000), 0.16, 0.4), (groan, 0.35, 0.9), length=3.0)
    x = reverb(x, 'bedroom', wet=0.1)
    return fade(x, 0.0, 1.2)


@sfx('salt_hiss', 'oneshot', -7.0, 2.6, 'the salt in the bowls hissing as it goes black')
def salt_hiss():
    x = src('fsd:405755')
    on = L.onsets(x, thr_db=-40)
    t0 = on[0] / SR if on else 0.0
    x = vari(x[secs(t0): secs(t0 + 3.2)], semis(-5))
    x = lp(hp(x, 300), 5000)
    return fade(x[: secs(2.6)], 0.5, 1.0)


EIGHT = ['cicadas', 'summer_night', 'chopsticks', 'bowl_drop', 'dog_whine', 'tree_split', 'salt_hiss']

if __name__ == '__main__':
    names = sys.argv[1:] or EIGHT
    out = B.OUT_DEFAULT
    print(f'building {len(names)} sounds -> {out}')
    B.build(names, out)
    used = L.credits_used()
    (HERE.parent.parent / 'build').mkdir(exist_ok=True)
    (HERE.parent.parent / 'build' / 'eight_sfx_sources.json').write_text(json.dumps({k: sorted(v) for k, v in used.items()}, indent=1))
    print('sources used -> build/eight_sfx_sources.json')
