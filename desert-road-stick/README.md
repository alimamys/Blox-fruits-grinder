# The Girl on the Desert Road (فتاة الطريق الصحراوي) - stick-figure film

A 6:38 horror short in the code-drawn stick-figure style of the stick Mr. Widemouth, Goatman, 3:06, Frame 240, The
Rake and The Jinn Wedding films. It is an original story built on the vanishing-hitchhiker legend and set in the Gulf
(`SCRIPT.md`). All the characters, places and events are invented.

Faisal sits in a dim room with an old woman and says: "I have to tell you something. And when I've finished, you can
decide what to do with me." Last night the new highway was closed, so he took the old desert road he hadn't driven in
twenty years. At the bend by the broken pylon, a barefoot girl in a thin white dress asked for a lift home: Mariam.
He gave her his jacket. At the petrol station the attendant looked into the back seat: "Sir... which girl?" In the
mirror the seat was empty, the jacket folded on it; when he turned round she was there. He took her to a small old
house with one light on. In the morning the house is older, and the woman who opens the door points at a photograph:
her daughter died twenty years ago that night, hit at the bend by a driver who never stopped. On Mariam's grave lies
his jacket, folded, and a date he knows. Twenty years ago he was nineteen, took that bend too fast, heard a thump,
saw a crack in the glass, and told himself it was a dog. Only now do we see that the dim room is her mother's majlis
and the whole film has been his confession. "She forgave me on the road. Her mother hasn't. And I still don't know
which one I deserve."

## How it is made

- **Voices:** Fish Audio with generic library voices (no cloned real people), cast in `src/data/voiceConfig.ts`
  (Faisal, Mariam, her mother, the attendant), 56 lines in `src/data/voiceLines.ts`, checked with Whisper
  (`scripts/voice/qa_voices.py --provider fish`). Timing comes from the real audio (`speechTiming.json`).
- **Backgrounds:** eight sets (the desert road, the bend by the pylon, the car at night from inside, the petrol
  station, the old house by night and by day, the mother's majlis, the cemetery) drawn as rough code layouts
  (`scripts/images/stick_sets.py`) and repainted by `gpt-image-2.5-flare` at medium quality
  (`scripts/images/stick_plates.py`, ledger `logs/image_costs.jsonl`).
- **Cast in code:** Faisal (now and at nineteen), Mariam, her mother and the attendant
  (`src/components/characters/Cast.tsx`, on `StickPerson`, which now also draws a beard and sits side-on in a car
  seat: `pose="sit"` with `turn` >= 0.5, `seatH`, `reach` and `headTurn`). The car has an opening
  back door and brake lights; the folded jacket and the windscreen crack are in `src/stick/props.tsx`.
- **Scenes:** `src/scenes/*.tsx`, one per chapter, built with the stick kit (`src/stick/kit.tsx`): a shot list per
  scene cut on the real voice lines. The car interior (both seated side-on facing the windscreen, feet on the floor,
  the desert passing in the windows), the mirror close-ups, the photograph, the gravestone date and the
  title are in `src/scenes/common.tsx`.
- **Sound:** the brakes, the car door, the petrol pump, the knock, the impact, the station hum and the desert wind
  are built from CC0 / CC-BY recordings by `scripts/sfx/build_road_sfx.py`; the other sounds are the shared ones from
  the earlier films. `python3 scripts/sfx/road_credits.py` writes `public/audio/sfx/CREDITS.md`.
- **Frame QA:** every character registers its box; `node scripts/qa.mjs --every=2` reports heads cut off, bodies cut
  by the frame edges, people hidden behind each other or too small.
- **Thumbnails:** compositions `ThumbA/B/C` (`src/dev/Thumbs.tsx`), rendered by `node scripts/thumbs.mjs`.

## Commands

```bash
npx remotion bundle src/index.ts --out-dir=build/bundle --log=warn   # bundle for the review / QA scripts
```

```bash
node scripts/sheet.mjs station,grave --every=30 && python3 scripts/tile.py station,grave   # review sheets
```

```bash
node scripts/qa.mjs --every=2      # frame QA over the whole film (uses build/bundle)
```

```bash
REMOTION_BROWSER_EXECUTABLE=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell node scripts/render.mjs --concurrency=4 && sh scripts/post_render.sh
```

The render needs `REMOTION_BROWSER_EXECUTABLE` on this machine: without it the Remotion CLI tries to download a
browser and fails. `node_modules`, `.venv`, `.venv-chatterbox` and `.voice-models` are symlinks to
`../frame240-horror`. API keys are read from the git-ignored `.env`.
