# Eight Feet Tall (stick-figure film)

An original horror story built on the Japanese internet legend of Hachishakusama, made in the same pipeline as the
other stick films (Remotion, 24 fps, 1920x1080). Script: `SCRIPT.md`. Upload text, chapters, tags and credits:
`youtube/UPLOAD.txt`.

## What is where
- `src/data/` - the script as data (lines, scenes, sound cues); `src/data/generated/` is written by `npm run retime`
  from the real voice durations.
- `src/components/characters/Cast.tsx` - Kenta, the boy, Grandpa, Grandma, the uncles, Dad, her.
- `src/stick/eight.tsx` - her (stretched to eight feet, the white hat), the old pine (and its split), salt bowls, door bar,
  carp, blanket and the other props. `src/stick/kit.tsx` - sets, lights, camera, set geometry (`GEO`).
- `src/scenes/` - one file per scene; `common.tsx` holds the shared set-ups (desk and lamp shadow, back room, van, hat
  over the hedge).
- `public/plates/` - the nine painted backgrounds (`scripts/images/stick_plates.py`, costs in `logs/image_costs.jsonl`).
- `public/audio/` - voices (Fish Audio) and sounds (`scripts/sfx/build_eight_sfx.py`; credits in
  `public/audio/sfx/CREDITS.md`).
- `src/dev/Thumbs.tsx` - the three thumbnails (`node scripts/thumbs.mjs` -> `youtube/`).

## Commands
```bash
npm run retime                 # timeline from the voice files
node scripts/check.mjs         # timeline report (length, chapters, missing sounds)
node scripts/qa.mjs --every=2  # frame QA (heads cut, people hidden) - needs build/bundle
node scripts/render.mjs        # render + loudness master -> out/eight.mp4
sh scripts/post_render.sh      # upload copy, 720p preview, loudness numbers, contact sheets
python3 ../channel-branding/make_eight_shorts.py   # the two Shorts
```
Set `REMOTION_BROWSER_EXECUTABLE` to a local Chrome headless shell if Remotion can't download one.
