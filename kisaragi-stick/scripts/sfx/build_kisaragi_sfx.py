#!/usr/bin/env python3
"""Sounds for "Kisaragi Station", built from REAL recordings (FSD50K CC0 / CC-BY clips), with the machinery of
build_real_sfx.py (normalising, seamless bed loops, credits):

  train_ride        - bed: inside a late train: the wheels, the rails, the carriage
  train_brake       - the train slowing and screeching to a halt
  train_doors       - the carriage doors sliding open (with their hiss)
  drums_far         - slow drums, very far away, across the fields (a kick drum, slowed, filtered, given distance)
  bell_small        - a little bell, far off (a glass bell, given distance)
  tunnel_pass       - the car going into a tunnel: the engine swelling and booming off the walls

    .venv/bin/python scripts/sfx/build_kisaragi_sfx.py            # build all of them
    .venv/bin/python scripts/sfx/build_kisaragi_sfx.py drums_far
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

# FSD50K clips used here (all CC0); registered in sources.json on first run
FSD_IDS = [
    160536,  # subway operator ambience, interior 05 (CC0)
    160538,  # subway operator ambience, interior 03 (CC0)
    187304,  # NYC subway train, in transit, screeching (CC0)
    187313,  # NYC subway train, screeching to a halt (CC0)
    388568,  # train air brake 01 (CC0)
    418494,  # opening a subway door from the inside (CC0)
    132584,  # kick drum E-1 (CC0)
    396423,  # glass bell (CC0)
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


@sfx('train_ride', 'bed', -28.0, None, 'inside a late train: the wheels, the rails, the carriage')
def train_ride():
    T = 24.0
    a = L.loop(tile(src('fsd:160536'), T), T, 3.0)
    b = L.loop(tile(src('fsd:160538'), T), T, 3.0)
    x = mix((a, 0.0, 1.0), (b, 0.0, 0.7), length=T)
    # no screeches or announcements in the bed: keep the body of the rumble
    return lp(hp(x, 35), 3800)


@sfx('train_brake', 'oneshot', -9.0, 6.0, 'the train slowing and screeching to a halt')
def train_brake():
    a = src('fsd:187313')
    a = a[: secs(5.2)]
    b = from_onset('fsd:388568', 2.5, thr=-40)
    x = mix((lp(hp(a, 50), 8000), 0.0, 1.0), (lp(hp(b, 80), 7000), 4.6, 0.5), length=6.0)
    return fade(x, 0.8, 0.9)


@sfx('train_doors', 'oneshot', -8.0, 3.0, 'the carriage doors sliding open, with their hiss')
def train_doors():
    x = from_onset('fsd:418494', 3.0, thr=-40)
    return fade(lp(hp(x, 70), 9000), 0.01, 0.8)


def drum_hit() -> np.ndarray:
    k = from_onset('fsd:132584', 1.2, thr=-40)
    return vari(k, semis(-7))  # bigger, slower drum


@sfx('drums_far', 'oneshot', -10.0, 9.0, 'slow drums, very far away across the fields')
def drums_far():
    T = 9.0
    h = drum_hit()
    out = zeros(T)
    # a slow, uneven festival rhythm: DON . . DON-DON . . . DON . DON-DON
    times = [0.3, 1.5, 1.85, 3.3, 4.1, 4.45, 5.9, 7.1, 7.45]
    gains = [1.0, 0.8, 0.65, 1.0, 0.85, 0.7, 0.95, 0.8, 0.6]
    for t, g in zip(times, gains):
        place(out, h, t, g)
    x = lp(hp(out, 45), 420)  # distance: only the low thud carries
    x = reverb(x, 'hull', wet=0.55, dry=0.6, lo_cut=40, hi_cut=1200)
    return fade(x, 0.3, 1.5)


@sfx('bell_small', 'oneshot', -18.0, 4.0, 'a little bell, far off')
def bell_small():
    x = from_onset('fsd:396423', 3.0, thr=-40)
    x = lp(hp(x, 600), 6000)
    x = reverb(x, 'hall', wet=0.45, dry=0.5)
    return fade(x[: secs(4.0)], 0.01, 1.2)


@sfx('tunnel_pass', 'oneshot', -12.0, 7.0, 'the car going into a tunnel: the engine swelling and booming off the walls')
def tunnel_pass():
    T = 7.0
    eng = L.loop(tile(src('fsd:187304'), T), T, 1.0)
    x = lp(hp(eng, 40), 900)
    env = np.interp(np.arange(len(x)) / SR, [0, 1.2, 2.0, 5.5, T], [0.2, 0.6, 1.0, 1.0, 0.3])
    x = x * env[:, None]
    x = reverb(x, 'hull', wet=0.6, dry=0.7)
    return fade(x[: secs(T)], 0.5, 1.2)


KISARAGI = ['train_ride', 'train_brake', 'train_doors', 'drums_far', 'bell_small', 'tunnel_pass']

if __name__ == '__main__':
    names = sys.argv[1:] or KISARAGI
    out = B.OUT_DEFAULT
    print(f'building {len(names)} sounds -> {out}')
    B.build(names, out)
    used = L.credits_used()
    (HERE.parent.parent / 'build').mkdir(exist_ok=True)
    rec = HERE.parent.parent / 'build' / 'kisaragi_sfx_sources.json'
    # merge with the record of earlier runs: drop the sounds rebuilt now, then add what they used this time
    old = json.loads(rec.read_text()) if rec.exists() else {}
    merged: dict[str, set] = {k: set(v) - set(names) for k, v in old.items()}
    for k, v in used.items():
        merged.setdefault(k, set()).update(v)
    rec.write_text(json.dumps({k: sorted(v) for k, v in merged.items() if v}, indent=1))
    print('sources used -> build/kisaragi_sfx_sources.json')
