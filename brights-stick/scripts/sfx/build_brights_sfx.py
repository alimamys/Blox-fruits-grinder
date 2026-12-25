#!/usr/bin/env python3
"""Sounds for "The Brights", built from REAL recordings (FSD50K CC0 / CC-BY clips), with the machinery of
build_real_sfx.py (normalising, seamless bed loops, credits):

  rain_drive        - bed: inside a small car in heavy rain at night: rain on the roof, the wipers
  truck_horn        - a big truck's horn right behind you
  truck_brake       - a truck pulling in: the air brakes

    .venv/bin/python scripts/sfx/build_brights_sfx.py            # build all of them
    .venv/bin/python scripts/sfx/build_brights_sfx.py truck_horn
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
from sfxlib import (SR, fade, hp, lp, mix, place, reverb, secs, semis, src, vari, zeros)  # noqa: E402

META = L.CACHE / 'meta'

# FSD50K clips used here (CC0 / CC-BY); registered in sources.json on first run
FSD_IDS = [
    58488,   # windshield wipers, heavy rain, inside a car (CC-BY)
    425848,  # van horn, outside (CC-BY)
    393663,  # truck air brakes blast (CC0)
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


def from_onset(key: str, length: float, thr=-40.0, pre=0.02) -> np.ndarray:
    x = src(key)
    on = L.onsets(x, thr_db=thr)
    t0 = on[0] / SR if on else 0.0
    return x[secs(max(0.0, t0 - pre)): secs(t0 + length)]


def tile(x: np.ndarray, T: float) -> np.ndarray:
    return np.concatenate([x] * max(1, int(np.ceil((T + 3.5) * SR / max(1, len(x))))))


@sfx('rain_drive', 'bed', -27.0, None, 'inside a small car in heavy rain at night: the rain on the roof, the wipers')
def rain_drive():
    T = 24.0
    x = L.loop(tile(src('fsd:58488'), T), T, 3.0)
    return lp(hp(x, 40), 7000)


@sfx('truck_horn', 'oneshot', -8.0, 3.0, 'a big truck\'s horn right behind you (a van horn, pitched down, with the road around it)')
def truck_horn():
    x = from_onset('fsd:425848', 2.2, thr=-40)
    a = vari(x, semis(-5.0))
    b = vari(x, semis(-12.0))
    y = mix((a, 0.0, 1.0), (b, 0.0, 0.55), length=2.6)
    y = reverb(lp(hp(y, 60), 6000), 'hall', wet=0.25, dry=0.9)
    return fade(y[: secs(3.0)], 0.01, 0.6)


@sfx('truck_brake', 'oneshot', -10.0, 3.5, 'a truck pulling in: the air brakes')
def truck_brake():
    x = from_onset('fsd:393663', 3.2, thr=-40)
    return fade(lp(hp(x, 50), 9000), 0.01, 0.8)


BRIGHTS = ['rain_drive', 'truck_horn', 'truck_brake']

if __name__ == '__main__':
    names = sys.argv[1:] or BRIGHTS
    out = B.OUT_DEFAULT
    print(f'building {len(names)} sounds -> {out}')
    B.build(names, out)
    used = L.credits_used()
    (HERE.parent.parent / 'build').mkdir(exist_ok=True)
    rec = HERE.parent.parent / 'build' / 'brights_sfx_sources.json'
    # merge with the record of earlier runs: drop the sounds rebuilt now, then add what they used this time
    old = json.loads(rec.read_text()) if rec.exists() else {}
    merged: dict[str, set] = {k: set(v) - set(names) for k, v in old.items()}
    for k, v in used.items():
        merged.setdefault(k, set()).update(v)
    rec.write_text(json.dumps({k: sorted(v) for k, v in merged.items() if v}, indent=1))
    print('sources used -> build/brights_sfx_sources.json')
