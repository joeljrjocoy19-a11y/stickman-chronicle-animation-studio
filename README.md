# Stickman Chronicles – AI Animation Studio

A small, score-driven 2D animation starter kit for creating Stickman Chronicles episodes with Claude.

## Requirements
- Node.js 18+
- A modern browser
- Optional: install Playwright for automated frame capture (`npm install`)

## Quick start
```bash
npm install
npm run audio
npm run serve
```
Open the local URL printed by the server. Press **Play** to preview the episode.

## Project structure
- `score.js`: the single source of truth for duration, scenes, characters, dialogue, music cues and sound effects.
- `song.js`: reads `score.js`, writes `out/music.wav` and `out/voice.json`.
- `film.js`: draws a frame for timestamp `t`; animation positions are calculated from time, not accumulated frame state.
- `index.html`: browser preview and playback controls.
- `engine/`: reusable renderer and drawing helpers.
- `scripts/`: project creation and optional rendering utilities.

## Customize an episode
Edit `score.js` first. Keep all event times in seconds. Add dialogue to `dialogue`, sound effects to `sfx`, and scene timing to `scenes`. Add or change character entries in `characters`.

The included soundtrack generator creates a simple synthesized backing track and a voice cue JSON file. It does **not** generate spoken speech. Connect a TTS provider or record voice audio separately, then map the resulting audio files to dialogue cues in `voice.json`.

## Render
The browser preview is the baseline. For automated screenshots, install Playwright and run:
```bash
npm run render
```
This captures timestamped PNG frames into `out/frames/`. A video encoder such as FFmpeg can then assemble frames into MP4:
```bash
ffmpeg -framerate 30 -i out/frames/frame-%06d.png -c:v libx264 -pix_fmt yuv420p out/episode.mp4
```
The starter does not bundle FFmpeg or a TTS service.

## Design rules
1. `score.js` is authoritative. Never maintain a second timeline in `film.js` or `song.js`.
2. `film.js` must derive the same image for the same `t`.
3. Do not edit `engine/` for individual episodes. Extend the score or add episode-level drawing in `film.js`.
4. Use stable character IDs and seconds-based timestamps.
5. Keep dialogue, music, SFX and visual action aligned on the same timeline.

## Starter episode
**The Banana Trap** — a 25-second vertical comedy short made of five connected 5-second clips featuring Alex, Lily, and Max. See `CLIPS.md` for the storyboard.
