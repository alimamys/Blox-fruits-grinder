#!/usr/bin/env python3
"""Sounds for "Polybius". The arcade tones are SYNTHESISED here from scratch (square and triangle waves, noise) so no
real game's sounds are used; the people and machines are REAL recordings (FSD50K CC0 / CC-BY clips), with the
machinery of build_real_sfx.py (normalising, seamless bed loops, credits):

  arcade_bed    - bed: a small 1981 arcade: kids talking, and a wall of electronic bleeps from ten cabinets
  game_spin     - bed: the black cabinet: a slow, spinning, hypnotic two-note tone with a soft pulse under it
  crt_hum       - bed: a dark arcade after closing: the cabinets' mains hum and the thin whine of the screens
  game_flash    - one hard electronic tick with a short tail: the flash in between the pictures
  coin_insert   - a quarter going into a coin slot
  printout      - a dot-matrix-style printout being pulled out of the back of the cabinet

    .venv/bin/python scripts/sfx/build_polybius_sfx.py            # build all of them
    .venv/bin/python scripts/sfx/build_polybius_sfx.py game_spin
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
    269584,  # ambient pool hall / school background: people and kids talking (CC-BY)
    372608,  # people talking on a guided tour, with children (CC0)
    423340,  # a silver quarter dropped (CC0)
    166234,  # a printer mechanism (CC0)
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


RNG = np.random.default_rng(1981)


def tone(f: float, dur: float, kind: str = 'square', duty: float = 0.5) -> np.ndarray:
    t = np.arange(secs(dur)) / SR
    ph = (t * f) % 1.0
    if kind == 'square':
        y = np.where(ph < duty, 1.0, -1.0)
    elif kind == 'tri':
        y = 4 * np.abs(ph - 0.5) - 1
    else:
        y = np.sin(2 * np.pi * ph)
    return y


def blip(f0: float, f1: float, dur: float, kind='square') -> np.ndarray:
    # a pitch sweep from f0 to f1 (phase-continuous), with a fast decay
    n = secs(dur)
    f = np.geomspace(f0, f1, n)
    ph = np.cumsum(f) / SR % 1.0
    y = np.where(ph < 0.5, 1.0, -1.0) if kind == 'square' else 4 * np.abs(ph - 0.5) - 1
    return y * np.exp(-np.linspace(0, 5, n))


def cabinet_noise(T: float, seed: int, base: float) -> np.ndarray:
    # one cabinet's attract-mode bleeps: random little arpeggios and sweeps
    r = np.random.default_rng(seed)
    buf = zeros(T)
    t = r.uniform(0, 0.8)
    scale = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3, 2]
    while t < T - 1:
        k = r.integers(0, 3)
        if k == 0:
            for j in range(r.integers(3, 7)):
                f = base * scale[r.integers(0, len(scale))] * (2 if r.random() < 0.3 else 1)
                place(buf, tone(f, 0.07, 'square', 0.25) * np.exp(-np.linspace(0, 3, secs(0.07))), t + j * 0.08, 0.5)
        elif k == 1:
            place(buf, blip(base * 4, base * 0.5, r.uniform(0.15, 0.4)), t, 0.4)
        else:
            place(buf, blip(base * 0.7, base * 3, r.uniform(0.1, 0.25), 'tri'), t, 0.5)
        t += r.uniform(0.4, 2.2)
    return buf


@sfx('arcade_bed', 'bed', -26.0, None, 'a small 1981 arcade: kids talking, and a wall of electronic bleeps from ten cabinets (bleeps synthesised)')
def arcade_bed():
    T = 30.0
    talk = mix((L.loop(tile(src('fsd:269584'), T), T, 3.0), 0.0, 1.0), (L.loop(tile(src('fsd:372608'), T), T, 3.0), 0.0, 0.5), length=T)
    talk = lp(hp(talk, 120), 6000)
    cabs = sum(cabinet_noise(T, 10 + i, b) for i, b in enumerate([220, 262, 330, 196, 392, 247, 294, 175]))
    cabs = reverb(lp(hp(cabs, 150), 5000) * 0.12, 'hall', wet=0.35, dry=0.7)
    x = mix((talk, 0.0, 1.0), (cabs[: secs(T)], 0.0, 0.55), length=T)
    return L.loop(np.concatenate([x, x]), T, 2.0)


@sfx('game_spin', 'bed', -28.0, None, 'the black cabinet: a slow, spinning, hypnotic two-note tone with a soft pulse under it (synthesised)')
def game_spin():
    T = 16.0
    t = np.arange(secs(T)) / SR
    a = tone(110, T, 'tri') * 0.5 + tone(110 * 1.498, T, 'tri') * 0.35
    lfo = 0.6 + 0.4 * np.sin(2 * np.pi * 0.5 * t)  # one turn every 2 s (16 s loop holds 8 whole turns)
    arp = np.zeros_like(t)
    notes = [440, 523.25, 659.25, 523.25]
    for i in range(int(T / 0.25)):
        seg = tone(notes[i % 4], 0.22, 'square', 0.125) * np.exp(-np.linspace(0, 4, secs(0.22)))
        s0 = secs(i * 0.25)
        arp[s0: s0 + len(seg)] += seg[: len(arp) - s0]
    pulse = np.sin(2 * np.pi * 55 * t) * (0.5 + 0.5 * np.sin(2 * np.pi * 1.0 * t)) ** 4
    y = a * lfo + arp * 0.12 + pulse * 0.4
    return reverb(lp(hp(y, 40), 4000), 'hall', wet=0.3, dry=0.8)[: secs(T)]


@sfx('crt_hum', 'bed', -32.0, None, "a dark arcade after closing: the cabinets' mains hum and the thin whine of the screens (synthesised)")
def crt_hum():
    T = 12.0
    t = np.arange(secs(T)) / SR
    hum = sum(np.sin(2 * np.pi * 60 * k * t) / k for k in (1, 2, 3, 5))
    whine = np.sin(2 * np.pi * 15734 * t) * 0.02
    noise = L.mono(lp(RNG.standard_normal(len(t)), 900)) * 0.15
    return lp(hp(hum * 0.5 + whine + noise, 40), 16000)


@sfx('game_flash', 'oneshot', -12.0, 1.2, 'one hard electronic tick with a short tail: the flash in between the pictures (synthesised)')
def game_flash():
    x = blip(2400, 300, 0.09) * 0.9 + tone(880, 0.09, 'square', 0.1) * np.exp(-np.linspace(0, 8, secs(0.09))) * 0.4
    y = np.concatenate([x, np.zeros(secs(1.0))])
    return fade(reverb(hp(y, 200), 'hall', wet=0.45, dry=0.9)[: secs(1.1)], 0.0, 0.5)


@sfx('coin_insert', 'oneshot', -14.0, 1.0, 'a quarter going into a coin slot')
def coin_insert():
    x = from_onset('fsd:423340', 0.8, thr=-40)
    return fade(lp(hp(x, 200), 10000), 0.002, 0.3)


@sfx('printout', 'oneshot', -16.0, 3.0, 'a dot-matrix-style printout being pulled from the back of the cabinet')
def printout():
    x = from_onset('fsd:166234', 2.8, thr=-45)
    return fade(lp(hp(x, 120), 9000), 0.01, 0.6)


POLY = ['arcade_bed', 'game_spin', 'crt_hum', 'game_flash', 'coin_insert', 'printout']

if __name__ == '__main__':
    names = sys.argv[1:] or POLY
    out = B.OUT_DEFAULT
    print(f'building {len(names)} sounds -> {out}')
    B.build(names, out)
    used = L.credits_used()
    (HERE.parent.parent / 'build').mkdir(exist_ok=True)
    rec = HERE.parent.parent / 'build' / 'polybius_sfx_sources.json'
    # merge with the record of earlier runs: drop the sounds rebuilt now, then add what they used this time
    old = json.loads(rec.read_text()) if rec.exists() else {}
    merged: dict[str, set] = {k: set(v) - set(names) for k, v in old.items()}
    for k, v in used.items():
        merged.setdefault(k, set()).update(v)
    rec.write_text(json.dumps({k: sorted(v) for k, v in merged.items() if v}, indent=1))
    print('sources used -> build/polybius_sfx_sources.json')
