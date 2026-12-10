#!/usr/bin/env python3
"""Vertical Shorts (1080x1920) from "The Girl on the Desert Road" (Daddy Tales), in the same look as make_rake_shorts.py:
the frame big in the middle over a blurred copy of itself, a two-line hook at the top (white + red), the film's own
subtitles and sound, the channel name at the bottom - plus a "full story" line over the last seconds. A Short can join
two moments of the film (a short dip to black between them).

    python3 make_road_shorts.py            (from desert-road-stick/out/road_1080p_upload.mp4)
    FILM=path/to/other.mp4 python3 make_road_shorts.py
"""
import os
import subprocess
from pathlib import Path

from PIL import Image, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = Path(os.environ.get('OUT', Path(__file__).resolve().parent / 'shorts'))
FILM = Path(os.environ.get('FILM', ROOT / 'desert-road-stick/out/road_1080p_upload.mp4'))
BLACK = '/usr/share/fonts/opentype/inter/Inter-Black.otf'
SEMI = '/usr/share/fonts/opentype/inter/Inter-SemiBold.otf'
CHANNEL = 'DADDY TALES'
CTA = 'Full story: The Girl on the Desert Road'
DIP = 0.17  # seconds of fade to / from black where two moments are joined

SHORTS = [
    # name, [(start, end) in the film, s], hook line 1 (white), hook line 2 (red), crop x (0..200 in the 1280-wide
    # frame; 100 = centred)
    # opens on the girl in white by the road at midnight, lit by his headlights: "Please, uncle. My mother is waiting
    # for me." - she gets in - then the petrol station: "a hot tea for the girl in the back", the attendant looks in,
    # "Sir... which girl?", the empty seat in the mirror, she is sitting right there: "Please, uncle. She's waiting."
    ('road_1_which_girl', [(65.5, 72.75), (121.85, 159.45)], 'He gave a girl a ride at midnight.', '"Sir... which girl?"', 100),
    # opens on her at the door of the lonely house: "Thank you for stopping." - she runs inside in his jacket - the next
    # morning he knocks, an old woman opens the door, the photograph on the wall, "My daughter died twenty years ago.
    # Last night was twenty years exactly." ... "The driver never stopped." ... "I leave the light on."
    ('road_2_jacket', [(169.96, 180.95), (194.3, 237.3)], 'He went back for his jacket.', 'She died 20 years ago.', 100),
]


def fit(text: str, size: int = 84, width: int = 980, font: str = BLACK) -> int:
    """the largest font size (up to `size`) at which the line fits the frame"""
    w = ImageFont.truetype(font, size).getlength(text)
    return size if w <= width else int(size * width / w)


def shade(path: Path) -> None:
    """a soft dark band behind the hook (top) and the end line (bottom), so they read over bright daytime shots"""
    im = Image.new('RGBA', (1080, 1920))
    px = im.load()
    for y in range(1920):
        if y < 580:
            a = 0.5
        elif y < 665:
            a = 0.5 * (665 - y) / 85
        elif y < 1385:
            a = 0.0
        elif y < 1460:
            a = 0.4 * (y - 1385) / 75
        else:
            a = 0.4
        for x in range(1080):
            px[x, y] = (0, 0, 0, int(255 * a))
    im.save(path)


def main() -> None:
    OUT.mkdir(exist_ok=True)
    grad = OUT / '.shade.png'
    shade(grad)
    for name, segs, l1, l2, cx in SHORTS:
        durs = [b - a for a, b in segs]
        dur = sum(durs)
        t1, t2, cta = OUT / f'.{name}_1.txt', OUT / f'.{name}_2.txt', OUT / f'.{name}_3.txt'
        t1.write_text(l1)
        t2.write_text(l2)
        cta.write_text(CTA)
        args = []
        for a, b in segs:
            args += ['-ss', f'{a}', '-t', f'{b - a}', '-i', str(FILM)]
        n = len(segs)
        args += ['-i', str(grad)]
        pre = ''
        for i, d in enumerate(durs):
            vf = ['scale=1920:1080']
            af = []
            if i > 0:
                vf.append(f'fade=t=in:d={DIP}')
                af.append('afade=t=in:d=0.08')
            if i < n - 1:
                vf.append(f'fade=t=out:st={d - DIP:.3f}:d={DIP}')
                af.append(f'afade=t=out:st={d - 0.12:.3f}:d=0.12')
            pre += f"[{i}:v]{','.join(vf)}[v{i}];[{i}:a]{','.join(af) or 'anull'}[a{i}];"
        pre += ''.join(f'[v{i}][a{i}]' for i in range(n)) + f'concat=n={n}:v=1:a=1[cv][ca];'
        fc = (
            pre + '[cv]split=2[a][b];'
            '[a]crop=iw:ih*0.8:0:0,scale=-2:1920,crop=1080:1920,gblur=sigma=30,eq=brightness=-0.20:saturation=1.15[bg0];'
            f'[bg0][{n}:v]overlay=0:0[bg];'
            f'[b]scale=1280:720,crop=1080:720:{cx}:0[fg];'
            '[bg][fg]overlay=0:665[v];'
            f"[v]drawtext=fontfile={BLACK}:textfile={t1}:fontsize={fit(l1)}:fontcolor=white:borderw=7:bordercolor=black@0.85:x=(w-text_w)/2:y=330,"
            f"drawtext=fontfile={BLACK}:textfile={t2}:fontsize={fit(l2)}:fontcolor=0xFF3B30:borderw=7:bordercolor=black@0.85:x=(w-text_w)/2:y=440,"
            f"drawtext=fontfile={SEMI}:textfile={cta}:fontsize={fit(CTA, 44, 1000, SEMI)}:fontcolor=white:borderw=4:bordercolor=black@0.8:x=(w-text_w)/2:y=1480:"
            f"alpha='min(1,max(0,(t-{dur - 3.0:.2f})/0.4))':enable='gte(t,{dur - 3.0:.2f})',"
            f"drawtext=fontfile={SEMI}:text='{CHANNEL}':fontsize=36:fontcolor=white@0.75:x=(w-text_w)/2:y=1580[out];"
            f'[ca]loudnorm=I=-14:TP=-1.5:LRA=11,afade=t=in:d=0.01,afade=t=out:st={dur - 0.5:.2f}:d=0.5[aout]'
        )
        out = OUT / f'short_{name}.mp4'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', *args, '-filter_complex', fc, '-map', '[out]', '-map', '[aout]',
                        '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-r', '24',
                        '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', str(out)], check=True)
        for t in (t1, t2, cta):
            t.unlink()
        print(f'{out.name}: {dur:.1f} s')
    grad.unlink()


if __name__ == '__main__':
    main()
