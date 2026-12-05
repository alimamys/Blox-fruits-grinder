# The Girl on the Desert Road (stick-figure film): status

**Done.** The whole film is rendered, checked and packaged for YouTube (`youtube/UPLOAD.txt`, Daddy Tales).

- **Story:** an original story on the vanishing-hitchhiker legend, set in the Gulf (`SCRIPT.md`). Three turns: the girl
  died twenty years ago; Faisal is the driver who hit her and never stopped; and the whole film is his confession to
  her mother, which we only see at the end. It ends on the open question: "She forgave me on the road. Her mother
  hasn't. And I still don't know which one I deserve." All characters, places and events are invented.
- **Length:** 6:38.6 (9567 frames at 24 fps), 56 voice lines (Faisal, Mariam, her mother, the attendant), all passing
  Whisper QA.
- **Frame QA:** `node scripts/qa.mjs --every=2`: 0 findings over all frames (`logs/qa.txt`). Review sheets of every
  scene were checked by eye and fixed (the seated figures in the car, the attendant's scale, the photograph, the
  mirror close-ups, the jacket, the flashback car); the final contact sheets (`previews/check_contact_*.jpg`, every 4 s)
  were checked again after the render.
- **Sound:** the audio manifest lists every bed and effect (`npm run check`: 0 warnings). Master: -15.0 LUFS
  integrated, LRA 4.3 LU, true peak -2.9 dBFS. The only run of exact silence is the 2.5 s of black at the end. The
  effects sit above the bed (about -40 dBFS): the brake builds to about -11 dBFS RMS, the impact -12, the car doors
  -18 to -26, the knock -18, the petrol pump -17, the night door closing -26.
- **Files:** `out/road_1080p_send.mp4` (6.8 Mb/s, 350 MB, the copy to upload), `out/road_1080p_upload.mp4`
  (393 MB), `previews/road_stick_720p.mp4` (23 MB), three thumbnails in `youtube/`.
- **After review (v2):** in the car, Faisal and Mariam now sit side-on facing the windscreen, on the seat cushions,
  with their legs down to the floor of the footwell (a new side-on seated pose in `StickPerson`: thighs forward, shins
  to the floor, arms reaching forward to the wheel or resting on the lap, long robes falling over the knees; `headTurn`
  lets Faisal look back at her while his body faces the road). The seat-front cut-outs that hid their legs are gone.
  Everyone is now sized against the car, the pumps and the door: Mariam about 1.2x the car's height (s 1.05 -> 0.77 at
  the bend, 0.82 -> 0.62 at the house), the attendant about pump height (0.88 -> 0.7), and Faisal and her mother
  shorter than the doorway in the morning (1.0 -> 0.72, 0.84 -> 0.66). Close shots were re-aimed to keep the faces in
  frame. Frame QA: 0 findings again.
- **After review (v3):** the outside shots used to show Faisal in the car as a tiny head (scale 0.55), which made
  Mariam and the attendant look like giants next to him. The car is now a taller SUV with bigger windows, and Faisal
  (and Mariam, when she is in the back) are drawn at full scale in the windows - head and shoulders, clipped by the
  glass - so they match the people standing outside. Mariam is now smaller than Faisal everywhere: 0.72 at the bend
  (was 0.77), 0.58 at the house (was 0.62), and in the back seat 2.15 against his 2.6 (was 2.4). The attendant at 0.7
  matches Faisal in the window. Thumbnails A and B were re-rendered. Frame QA: 0 findings in frames 0-9566.
- **Costs:** images $0.23 (8 plates with gpt-image-2.5-flare, medium) and Fish voices about $0.09 - about $0.32,
  within the $0.35 estimate.
