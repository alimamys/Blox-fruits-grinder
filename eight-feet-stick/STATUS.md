# Eight Feet Tall - status

Finished and delivered (13 Dec 2026). Re-cut 14 Dec 2026 with no prayer, statues, Buddha or religion: huge old
pines on every road in (one splits as the van passes), Grandpa shows the boy how to bar the door, and the uncles sit
in silence with their eyes shut. The salt bowls stay (Grandma's warning sign, needed for the twist).

## The film
- `out/eight_1080p_send.mp4` - 1920x1080, 24 fps, 7:21.2, 344 MB (sent; upload this one)
- `out/eight_1080p_upload.mp4` - same at a higher bitrate, 860 MB (build machine only; `out/` is not in git)
- `previews/eight_stick_720p.mp4` - 26 MB preview; `previews/check_contact_0*.jpg` - one frame every 4 s

## Checks
- Frame QA (`node scripts/qa.mjs --every=2`): 10 findings over all 10,589 frames, all the boy leaving the
  left edge as the camera pans to the old pine (now an allowed edge exit); re-check of the village: 0.
- Audio (`sh scripts/audiocheck.sh`): -15.0 LUFS integrated, LRA 5.5 LU, peak -3.1 dBFS; the only stretch of 2 s
  or more below -50 dBFS is the planned 2.5 s of black at the end (7:18.7-7:21.2).
- Send copy: all 10,589 frames, decodes without errors, -15.0 LUFS.
- Timeline (`node scripts/check.mjs`): 0 warnings, no missing sounds.

## Package
- `youtube/UPLOAD.txt` - title, alternatives, description with chapters, CC-BY credits, tags, settings, pinned comment.
- `youtube/thumbnail_A_po_po_po.jpg`, `thumbnail_B_came_back_wrong.jpg`, `thumbnail_C_dont_look.jpg`.
- Shorts (`../channel-branding/shorts/`): `short_eight_1_hedge.mp4` (44.6 s), `short_eight_2_door.mp4` (58.0 s),
  1080x1920, about -13.7 LUFS; made by `../channel-branding/make_eight_shorts.py`.

## Cost
- Backgrounds: 9 images, $0.30 (`logs/image_costs.jsonl`).
- Voices: Fish Audio free model, $0 (`logs/fish_usage.jsonl`).
- Total $0.30 (estimate was about $0.40, cap $1.00).
