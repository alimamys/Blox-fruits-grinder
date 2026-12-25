# Can We Come In? (Daddy Tales, stick-figure style)

Film 2 of the five-film batch (see ../five-films/). 6:46, 1920x1080, 24 fps.
Sarah, sixteen, babysits baby Lily alone in a farmhouse in the snow. At twenty to midnight two children with black
eyes knock on the old back door and ask to come in, all night; she says no. In the morning the snow around the house
is unbroken, and the back door turns out not to lead outside at all: it opens into the old, dark part of the house,
where the Harlan children went to play twenty years ago and were never found. They weren't asking to come into the
house. They were asking to come into the light. Twenty years later a new family moves in.

## Build
    npm run generate-voices -- --provider fish        # FISH_API_KEY (proxy-injected here); free model s2.1-pro-free
    .venv/bin/python scripts/sfx/canwe_credits.py     # all sounds are shared with the earlier films
    .venv/bin/python scripts/images/stick_sets.py && .venv/bin/python scripts/images/stick_plates.py <sets>   # OPENAI_API_KEY
    .venv-chatterbox/bin/python scripts/voice/speech_timing.py && npm run retime && node scripts/check.mjs
    SCALE=0.5 node scripts/stills.mjs <marker[:fraction]> ...                # stills -> out/stills
    npx remotion bundle src/index.ts --out-dir=build/bundle && node scripts/qa.mjs --every=2   # frame QA
    node scripts/render.mjs && bash scripts/post_render.sh                    # out/canwe_1080p_upload.mp4
    node scripts/thumbs.mjs                                                   # youtube/thumbnail_*.jpg
    python3 ../channel-branding/make_canwe_shorts.py                          # Shorts

## Where things are
- story and lines: SCRIPT.md (generated from src/data/voiceLines.ts), timeline: src/data/timeline.ts
- sets: 8 painted plates in public/plates (layouts in scripts/images/stick_sets.py; $0.27 of images)
- scenes: src/scenes/*.tsx, shared staging src/scenes/common.tsx, props src/stick/canwe.tsx (frost, clock, bouncer,
  handprints, the tall thing, the news alert, the title card)
- sounds: public/audio/sfx (credits in CREDITS.md), upload text: youtube/UPLOAD.txt
