#!/usr/bin/env python3
"""Sounds for "The Elevator Game", built from REAL recordings (FSD50K CC0 / CC-BY clips), with the machinery of
build_real_sfx.py (normalising, seamless bed loops, credits):

  lift_hum          - bed: inside a lift: the motor and the cable hum
  red_wind          - bed: floor ten - a low, empty wind and nothing else
  lift_ding         - the floor chime
  lift_button       - a lift button pressed
  lift_doors_open   - the doors sliding open
  lift_doors_close  - the doors sliding shut
  footsteps_in      - a woman's slow steps into the lift
  footsteps_out     - her steps away across the lobby
  stair_steps       - a boy going down concrete stairs
  door_slam         - a bedroom door slammed
  soft_sob          - a woman trying not to cry, behind him

    .venv/bin/python scripts/sfx/build_elevator_sfx.py            # build all of them
    .venv/bin/python scripts/sfx/build_elevator_sfx.py lift_ding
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
    433663,  # elevator #7: motor hum (CC-BY)
    433665,  # elevator #5: motor hum (CC-BY)
    393004,  # night wind (CC0)
    413854,  # hollow cold wind (CC0)
    371013,  # elevator door chime (CC0)
    18768,   # elevator bell, doors (CC0)
    233502,  # elevator button, close door (CC0)
    369844,  # telephone button press (CC0)
    257908,  # elevator door open 2a (CC0)
    331218,  # elevator door open 5a (CC0)
    331214,  # elevator door close 5a (CC0)
    257900,  # elevator door close 1 (CC0)
    406678,  # male dress shoes, slow walk, linoleum (CC0)
    406674,  # heels walking (CC0)
    232567,  # indoor stairway footsteps (CC0)
    421487,  # front door slam (CC0)
    196156,  # sobbing and breathing (CC0)
    364481,  # woman crying (CC0)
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


def from_onset(key: str, length: float, thr=-40.0, pre=0.02) -> np.ndarray:
    x = src(key)
    on = L.onsets(x, thr_db=thr)
    t0 = on[0] / SR if on else 0.0
    return x[secs(max(0.0, t0 - pre)): secs(t0 + length)]


def tile(x: np.ndarray, T: float) -> np.ndarray:
    return np.concatenate([x] * max(1, int(np.ceil((T + 3.5) * SR / max(1, len(x))))))


@sfx('lift_hum', 'bed', -30.0, None, 'inside a lift: the motor and the cable hum')
def lift_hum():
    T = 20.0
    a = L.loop(tile(src('fsd:433663'), T), T, 3.0)
    b = L.loop(tile(src('fsd:433665'), T), T, 3.0)
    x = mix((a, 0.0, 1.0), (b, 0.0, 0.6), length=T)
    return lp(hp(x, 45), 4500)


@sfx('red_wind', 'bed', -31.0, None, 'floor ten: a low, empty wind and nothing else')
def red_wind():
    T = 24.0
    a = L.loop(tile(src('fsd:393004'), T), T, 4.0)
    b = L.loop(tile(src('fsd:413854'), T), T, 4.0)
    x = mix((lp(a, 2500), 0.0, 1.0), (lp(vari(b, semis(-5)), 1800), 0.0, 0.5), length=T)
    return hp(x, 40)


def bell(f0: float, length: float, partials=((1.0, 1.0, 1.4), (2.0, 0.35, 0.8), (2.76, 0.18, 0.5), (5.4, 0.06, 0.25))) -> np.ndarray:
    """A soft electronic bell tone: a few partials, each with its own exponential decay; a 4 ms attack."""
    t = np.arange(secs(length)) / SR
    x = np.zeros_like(t)
    for ratio, amp, rt in partials:
        x += amp * np.sin(2 * np.pi * f0 * ratio * t) * np.exp(-t * 6.9 / rt)
    x *= np.minimum(1.0, t / 0.004)
    return np.stack([x, x], axis=1)


@sfx('lift_ding', 'oneshot', -6.0, 2.4, 'the floor chime (a synthesised soft bell tone, like a real lift\'s electronic chime)')
def lift_ding():
    x = bell(1046.5, 2.4)  # C6
    x = lp(x, 6000)
    return fade(reverb(x, 'hall', wet=0.18), 0.0, 0.6)


@sfx('lift_button', 'oneshot', -8.0, 0.4, 'a lift button pressed')
def lift_button():
    x = first_hit('fsd:233502', 0.3, thr=-38)
    x = hp(x, 400)
    return fade(x[: secs(0.4)], 0.0, 0.12)


@sfx('lift_doors_open', 'oneshot', -6.0, 3.0, 'the doors sliding open')
def lift_doors_open():
    x = from_onset('fsd:257908', 3.0, thr=-40)
    return fade(lp(hp(x, 60), 9000), 0.01, 0.8)


@sfx('lift_doors_close', 'oneshot', -6.0, 3.0, 'the doors sliding shut')
def lift_doors_close():
    x = from_onset('fsd:331214', 3.0, thr=-40)
    return fade(lp(hp(x, 60), 9000), 0.01, 0.8)


def step_hits() -> list[np.ndarray]:
    """The four clean single steps in the shoe recording, each peak-matched."""
    hs = hits(src('fsd:406678'), thr_db=-48, max_len=0.34, floor_db=-70)
    hs = [h for h in hs if L.peak(h) > 1e-4][:4]
    return [h / max(1e-6, L.peak(h)) for h in hs]


def walk(times: list[float], gains: list[float], length: float, shift=2) -> np.ndarray:
    hs = step_hits()
    out = zeros(length)
    for i, (t, g) in enumerate(zip(times, gains)):
        h = vari(hs[i % len(hs)], semis(shift + (0.4 if i % 2 else 0.0)))
        place(out, h, t, g)
    return out


@sfx('footsteps_in', 'oneshot', -8.0, 2.6, "a woman's slow steps into the lift")
def footsteps_in():
    x = walk([0.05, 0.62, 1.2, 1.75], [0.55, 0.75, 0.95, 1.0], 2.6)
    x = lp(hp(x, 150), 7000)
    return fade(reverb(x, 'closet', wet=0.15), 0.0, 0.5)


@sfx('footsteps_out', 'oneshot', -9.0, 3.6, 'her steps away across the lobby')
def footsteps_out():
    x = walk([0.05, 0.63, 1.22, 1.8, 2.38, 2.95], [1.0, 0.85, 0.7, 0.55, 0.42, 0.3], 3.6)
    x = lp(hp(x, 150), 6000)
    return fade(reverb(x, 'hall', wet=0.28), 0.0, 0.5)


@sfx('stair_steps', 'oneshot', -8.0, 3.2, 'a boy going down concrete stairs')
def stair_steps():
    x = from_onset('fsd:232567', 3.2, thr=-40)
    x = lp(hp(x, 120), 7000)
    return fade(reverb(x, 'hall', wet=0.2), 0.02, 0.8)


@sfx('door_slam', 'oneshot', -4.0, 2.0, 'a bedroom door slammed')
def door_slam():
    x = first_hit('fsd:421487', 1.6, thr=-36)
    x = lp(hp(x, 55), 7000)
    return fade(reverb(x, 'bedroom', wet=0.15), 0.0, 0.7)


@sfx('soft_sob', 'oneshot', -14.0, 2.6, 'a woman trying not to cry, behind him')
def soft_sob():
    x = src('fsd:196156', 0.22, 2.82)
    x = lp(hp(x, 200), 6000)
    return fade(reverb(x, 'closet', wet=0.2), 0.05, 0.9)


ELEVATOR = ['lift_hum', 'red_wind', 'lift_ding', 'lift_button', 'lift_doors_open', 'lift_doors_close', 'footsteps_in',
            'footsteps_out', 'stair_steps', 'door_slam', 'soft_sob']

if __name__ == '__main__':
    names = sys.argv[1:] or ELEVATOR
    out = B.OUT_DEFAULT
    print(f'building {len(names)} sounds -> {out}')
    B.build(names, out)
    used = L.credits_used()
    (HERE.parent.parent / 'build').mkdir(exist_ok=True)
    (HERE.parent.parent / 'build' / 'elevator_sfx_sources.json').write_text(json.dumps({k: sorted(v) for k, v in used.items()}, indent=1))
    print('sources used -> build/elevator_sfx_sources.json')
