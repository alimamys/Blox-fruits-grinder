# The Elevator Game (Daddy Tales, stick-figure style)

Film 1 of the five-film batch (see ../five-films/README.md). 6:50, 1920x1080, 24 fps.
Min-jun, seventeen, plays the elevator game one night when his mum is at work. The woman who gets in at floor five is
his mother - six years older, playing the game every night at one to come and find him. Neither may look or speak.

## Build
    npm run generate-voices -- --provider fish        # FISH_API_KEY (proxy-injected here); free model s2.1-pro-free
    .venv/bin/python scripts/sfx/build_elevator_sfx.py && .venv/bin/python scripts/sfx/elevator_credits.py
    .venv/bin/python scripts/images/stick_sets.py && .venv/bin/python scripts/images/stick_plates.py <sets>   # OPENAI_API_KEY
    .venv-chatterbox/bin/python scripts/voice/speech_timing.py && npm run retime && node scripts/check.mjs
    SCALE=0.5 node scripts/stills.mjs <marker[:fraction]> ...                # stills -> out/stills
    npx remotion bundle src/index.ts --out-dir=build/bundle && node scripts/qa.mjs --every=2   # frame QA
    node scripts/render.mjs && bash scripts/post_render.sh                    # out/elevator_1080p_upload.mp4
    node scripts/thumbs.mjs                                                   # youtube/thumbnail_*.jpg
    python3 ../channel-branding/make_elevator_shorts.py                       # Shorts

## Where things are
- story and lines: SCRIPT.md (generated from src/data/voiceLines.ts), timeline: src/data/timeline.ts
- sets: 9 painted plates in public/plates (layouts in scripts/images/stick_sets.py; $0.30 of images)
- scenes: src/scenes/*.tsx, shared staging src/scenes/common.tsx, props src/stick/lift.tsx
- sounds: public/audio/sfx (credits in CREDITS.md), upload text: youtube/UPLOAD.txt
