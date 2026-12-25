#!/usr/bin/env python3
"""Sounds for "The Girl on the Desert Road", built from REAL recordings (FSD50K CC0 / CC-BY clips), with the
machinery of build_real_sfx.py (normalising, seamless bed loops, credits):

  car_door     - a car door shutting, outdoors at night
  car_brake    - a car slowing to a stop on the sand at the road's edge: tyres and gravel
  petrol_pump  - the nozzle taken off the pump, the pump running
  door_knock   - three slow knocks on an old wooden door
  car_impact   - the flashback: a heavy thump on the car and the windscreen cracking
  station_hum  - bed: a desert petrol station at night (fridges, a fan, the lights)
  desert_wind  - bed: the wind over the sand by day

    .venv/bin/python scripts/sfx/build_road_sfx.py            # build all of them
    .venv/bin/python scripts/sfx/build_road_sfx.py car_door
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
from sfxlib import (SR, fade, hits, hp, lp, mix, pan, place, reverb, secs, semis, src, vari, zeros)  # noqa: E402

META = L.CACHE / 'meta'

# FSD50K clips used here (all CC0 or CC-BY); registered in sources.json on first run
FSD_IDS = [
    369051,  # car door close (CC0)
    425861,  # car brakes and tyres friction (CC-BY)
    422758,  # footsteps on gravel (CC0)
    117420,  # replacing a petrol nozzle (CC-BY)
    219247,  # humming of a fan (CC0)
    342551,  # door knock, slow (CC0)
    346695,  # body fall (CC0)
    434438,  # glass smash (CC-BY)
    434344,  # buzzing old fridge (CC0)
    344887,  # strong wind (CC0)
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
RNG = np.random.default_rng(2019)


def first_hit(key: str, max_len=1.5, thr=-34.0) -> np.ndarray:
    hs = hits(src(key), thr_db=thr, max_len=max_len)
    return hs[0] if hs else src(key, 0, max_len)


@sfx('car_door', 'oneshot', -4.0, 1.4, 'a car door shutting, outdoors at night')
def car_door():
    x = first_hit('fsd:369051', 1.2)
    x = hp(x, 60)
    out = zeros(1.4)
    place(out, x, 0.02)
    return fade(out, 0.0, 0.25)


@sfx('car_brake', 'oneshot', -6.0, 2.8, 'a car slowing to a stop on sand and gravel')
def car_brake():
    br = src('fsd:425861')
    on = L.onsets(br, thr_db=-38)
    t0 = on[0] / SR if on else 0.0
    br = br[secs(t0): secs(t0 + 2.4)]
    gr = vari(src('fsd:422758', 0, 3.0), semis(-5))
    x = mix((br, 0.0, 1.0), (hp(gr, 200), 0.25, 0.45), length=2.8)
    return fade(lp(x, 7000), 0.03, 0.7)


@sfx('petrol_pump', 'oneshot', -8.0, 4.5, 'the nozzle taken off the pump, the pump running')
def petrol_pump():
    noz = first_hit('fsd:117420', 1.4, thr=-40)
    fan = lp(hp(src('fsd:219247', 0, 4.0), 80), 1800)
    fan = vari(fan, semis(4))
    x = mix((noz, 0.0, 1.0), (fade(fan, 0.4, 0.6), 0.7, 0.55), length=4.5)
    return fade(x, 0.0, 0.5)


@sfx('door_knock', 'oneshot', -4.0, 2.6, 'three slow knocks on an old wooden door')
def door_knock():
    x = src('fsd:342551')
    on = L.onsets(x, thr_db=-36)
    t0 = on[0] / SR if on else 0.0
    x = x[secs(max(0.0, t0 - 0.02)): secs(t0 + 2.4)]
    x = reverb(x, 'bedroom', wet=0.12)
    return fade(x, 0.005, 0.4)


@sfx('car_impact', 'oneshot', -2.0, 3.2, 'a heavy thump on the car and the windscreen cracking')
def car_impact():
    thud = vari(first_hit('fsd:346695', 1.5), semis(-3))
    glass = first_hit('fsd:434438', 1.2, thr=-36)
    glass = lp(hp(glass, 900), 9000)
    x = mix((lp(thud, 2500), 0.0, 1.0), (glass, 0.03, 0.55), length=3.2)
    x = reverb(x, 'bedroom', wet=0.15)
    return fade(x, 0.0, 0.8)


@sfx('station_hum', 'bed', -32.0, None, 'a desert petrol station at night: fridges, a fan, the lights buzzing')
def station_hum():
    T = 16.0
    a = src('fsd:434344')
    b = src('fsd:219247')
    a = np.concatenate([a] * max(1, int(np.ceil((T + 2.5) * SR / max(1, len(a))))))
    b = np.concatenate([b] * max(1, int(np.ceil((T + 2.5) * SR / max(1, len(b))))))
    la = L.loop(a, T, 2.0)
    lb = L.loop(b, T, 2.0)
    x = mix((lp(la, 3000), 0.0, 1.0), (lp(lb, 1500), 0.0, 0.6), length=T)
    return hp(x, 50)


@sfx('desert_wind', 'bed', -30.0, None, 'the wind over the sand by day')
def desert_wind():
    T = 20.0
    a = src('fsd:344887')
    a = np.concatenate([a] * max(1, int(np.ceil((T + 2.5) * SR / max(1, len(a))))))
    x = L.loop(a, T, 3.0)
    return lp(hp(x, 70), 4500)


ROAD = ['car_door', 'car_brake', 'petrol_pump', 'door_knock', 'car_impact', 'station_hum', 'desert_wind']

if __name__ == '__main__':
    names = sys.argv[1:] or ROAD
    out = B.OUT_DEFAULT
    print(f'building {len(names)} sounds -> {out}')
    B.build(names, out)
    used = L.credits_used()
    (HERE.parent.parent / 'build').mkdir(exist_ok=True)
    (HERE.parent.parent / 'build' / 'road_sfx_sources.json').write_text(json.dumps({k: sorted(v) for k, v in used.items()}, indent=1))
    print('sources used -> build/road_sfx_sources.json')
