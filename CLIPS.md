# Five-Clip Episode: The Banana Trap

**Series:** Stickman Chronicles: The Comedy of Chaos  
**Episode length:** 25 seconds  
**Clip length:** 5 seconds each  
**Format:** 9:16 vertical, 1080 × 1920, 30 fps  
**Cast:** Alex, Lily, Max

## Story premise
Alex boasts that he never loses his balance. Lily spots a banana peel and warns him, while Max tries to get his attention. Alex slips, and Max cannot resist teasing him.

## Clip-by-clip storyboard

| Clip | Time | Visual action | Dialogue / audio |
|---|---:|---|---|
| 1 — Too Confident | 0–5s | Alex enters confidently and waves. Lily and Max watch. | Alex: “Watch this! I never lose my balance.” Light playful music. |
| 2 — Lily Spots Trouble | 5–10s | A banana peel is visible on the floor. Lily waves urgently toward Alex. | Lily: “Alex, wait! There's a banana peel!” Pop cue. |
| 3 — The Warning | 10–15s | Max rushes into view and gestures a warning. Alex remains distracted. | Max: “Stop! It's right behind you!” Warning pop cue. |
| 4 — Banana Disaster | 15–20s | Alex slips with an exaggerated slide; Lily jumps in surprise. | Alex: “Whoa—WHOA!” Slide-whistle and boing cues. |
| 5 — The Laughing Twist | 20–25s | Max and Lily laugh while Alex recovers from the slip. | Max: “So... still got your balance?” Comic laugh cue. |

## Production notes
- `score.js` is the only source of truth for clip boundaries, actions, dialogue, music, and sound-effect timestamps.
- `film.js` draws frames deterministically from the score.
- `song.js` generates instrumental music and a dialogue cue manifest. It does **not** generate spoken voices; record or synthesize the dialogue separately and sync it to the timestamps in `score.js`.
- Each five-second segment is a storyboard clip within one continuous 25-second episode, not five separately exported MP4 files.

## Run
```bash
npm run audio
npm run serve
```

Open the local URL printed in the terminal and preview the full 25-second sequence. To capture frames for video assembly, use `npm run render` after installing dependencies.