#!/usr/bin/env python3
"""Audition Fish Audio library voices for each character.

    .venv-chatterbox/bin/python scripts/voice/fish_cast.py            # all characters
    .venv-chatterbox/bin/python scripts/voice/fish_cast.py narrator hana

Every candidate reads two real lines of its character. Each take is transcribed with
Whisper and measured (accuracy, words per second, median pitch). Results go to
build/fish_cast/<character>.json plus one WAV reel per character (candidates in order,
1 s apart) so the casting can be heard and compared. Only generic library voices are
listed - no celebrity or film-character clones.
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

import numpy as np  # noqa: E402

import dsp  # noqa: E402
from generate_voices import build_job, load_env  # noqa: E402
from providers import FishProvider  # noqa: E402
from qa_voices import norm, similarity  # noqa: E402

ROOT = HERE.parent.parent
OUT = ROOT / 'build' / 'fish_cast'

CANDIDATES: dict[str, list[tuple[str, str]]] = {
    'kenta': [
        ('45c5d3723c9c42f598e4776dcfd5f02d', 'Calm man (young, conversational)'),
        ('bb3bf6a073cb48c1a5b6c436053ce243', 'Male narrator (deep, calm, measured)'),
        ('6daf5fa1876149899323e17f07245d2f', 'Narration (middle-aged, deep, calm)'),
    ],
    'boy': [
        ('7b057c33b9b241b282954ee216af9906', 'Child (soft, friendly, clear)'),
        ('1a34b4b871514a0da95f79fe39016757', 'Child voice (high, bright)'),
        ('08d89c99284e48179053d371f4525dd4', 'Cheeky child voice'),
    ],
    'grandpa': [
        ('7faafa05bd614072823c2f3dfdf852fb', 'Old man (calm, warm, measured)'),
        ('2265288faf484ff99d61c67569647521', 'Old man 13 (warm, gentle, husky)'),
        ('bdc72c8b34064c20813d0aa329511738', 'Grandfatherly (raspy, storytelling)'),
    ],
    'grandma': [
        ('702e924a7d20448baf1fbe0d225e9f69', 'Grandmother (old, calm, warm storyteller)'),
        ('25440debb9344b7483b542d5a8a774f4', 'Bright storyteller (old woman, warm)'),
    ],
    'her': [
        ('e6254fc9204c4dd09c5925ae49261411', 'Deep man (low, resonant)'),
        ('9600581739c44a9c8bd1401faae802ae', 'Deep man (cinematic, serious)'),
        ('ae42ac05a4694478b190fc46982199c4', 'Narration 4 (very low)'),
    ],
}

SAMPLE_LINES = {
    'kenta': ['kenta_013_hat', 'kenta_040_rule'],
    'boy': ['boy_001_taller', 'boy_002_no'],
    'grandpa': ['grandpa_009_open', 'grandpa_004_woman'],
    'grandma': ['grandma_001_where', 'grandma_002_look'],
    'her': ['her_001_po'],
}

def median_f0(x: np.ndarray, sr: int) -> float:
    import librosa

    y = librosa.resample(x.astype(np.float32), orig_sr=sr, target_sr=16000)
    f0 = librosa.yin(y, fmin=60, fmax=500, sr=16000)
    rms = librosa.feature.rms(y=y, frame_length=2048, hop_length=512)[0]
    n = min(len(f0), len(rms))
    voiced = f0[:n][rms[:n] > np.percentile(rms[:n], 60)]
    return float(np.median(voiced)) if len(voiced) else 0.0


def main() -> int:
    load_env()
    data = json.loads((ROOT / 'build' / 'voice-data.json').read_text())
    lines = {l['id']: l for l in data['VOICE_LINES']}
    chars = sys.argv[1:] or list(CANDIDATES)
    from asr import load

    asr = load('openai/whisper-base.en')
    fish = FishProvider()
    OUT.mkdir(parents=True, exist_ok=True)
    for ch in chars:
        report = []
        reel = []
        for vid, label in CANDIDATES[ch]:
            row = {'id': vid, 'label': label, 'takes': []}
            for lid in SAMPLE_LINES[ch]:
                job = build_job(lines[lid], data, 0, 'fish')
                job['providers']['fish'] = {'referenceId': vid}
                x, sr = fish.synthesize(job)
                x16 = dsp.resample(x, sr, 16000).astype(np.float32)
                heard = asr({'raw': x16, 'sampling_rate': 16000})['text'].strip()
                want = norm(lines[lid].get('spokenText') or lines[lid]['text'])
                words = max(1, len(want))
                # speaking time without leading/trailing silence
                env = np.abs(x) > 0.02 * np.max(np.abs(x))
                idx = np.where(env)[0]
                spoken = (idx[-1] - idx[0]) / sr if len(idx) else len(x) / sr
                row['takes'].append({
                    'line': lid,
                    'similarity': round(similarity(want, norm(heard)), 2),
                    'wps': round(words / max(0.3, spoken), 2),
                    'f0': round(median_f0(x, sr), 1),
                    'heard': heard,
                })
                y = dsp.resample(x, sr, 24000)
                reel.append(y / (np.max(np.abs(y)) + 1e-9) * 0.7)
                reel.append(np.zeros(int(0.35 * 24000)))
            reel.append(np.zeros(int(1.0 * 24000)))
            row['similarity'] = round(float(np.mean([t['similarity'] for t in row['takes']])), 2)
            row['wps'] = round(float(np.mean([t['wps'] for t in row['takes']])), 2)
            row['f0'] = round(float(np.mean([t['f0'] for t in row['takes']])), 1)
            report.append(row)
            print(f"{ch:9s} {label:32s} sim {row['similarity']:.2f}  wps {row['wps']:.2f}  f0 {row['f0']:6.1f}  | {row['takes'][0]['heard'][:60]}", flush=True)
        (OUT / f'{ch}.json').write_text(json.dumps(report, indent=1))
        dsp.write_wav(str(OUT / f'{ch}_reel.wav'), np.concatenate(reel), 24000)
    return 0


if __name__ == '__main__':
    sys.exit(main())
