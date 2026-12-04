// SINGLE SOURCE OF TRUTH. All timestamps are seconds from episode start.
// Five connected 5-second clips form one 25-second vertical Short.
export const score = {
  meta: {
    title: "The Banana Trap — Five 5-Second Clips",
    series: "Stickman Chronicles: The Comedy of Chaos",
    format: "9:16",
    width: 1080,
    height: 1920,
    fps: 30,
    duration: 25,
    background: "#f5f1e8"
  },
  characters: {
    alex: { name: "Alex", color: "#277da1", x: 0.30, y: 0.70, scale: 1.0 },
    lily: { name: "Lily", color: "#f28482", x: 0.70, y: 0.70, scale: 1.0 },
    max:  { name: "Max", color: "#43aa8b", x: 0.50, y: 0.70, scale: 1.0 }
  },
  scenes: [
    { id: "clip-1", start: 0, end: 5, title: "Clip 1 — Too Confident", background: "#f5f1e8" },
    { id: "clip-2", start: 5, end: 10, title: "Clip 2 — Lily Spots Trouble", background: "#eaf4f4" },
    { id: "clip-3", start: 10, end: 15, title: "Clip 3 — The Warning", background: "#fff1e6" },
    { id: "clip-4", start: 15, end: 20, title: "Clip 4 — Banana Disaster", background: "#fce8e6" },
    { id: "clip-5", start: 20, end: 25, title: "Clip 5 — The Laughing Twist", background: "#f5f1e8" }
  ],
  actions: [
    { id: "alex-enter", character: "alex", type: "enter", start: 0, duration: 1.2, fromX: -0.2, toX: 0.30 },
    { id: "alex-wave", character: "alex", type: "wave", start: 1.2, duration: 1.5 },
    { id: "lily-wave", character: "lily", type: "wave", start: 5.5, duration: 1.2 },
    { id: "max-enter", character: "max", type: "enter", start: 10.2, duration: 1.0, fromX: 1.2, toX: 0.50 },
    { id: "alex-slip", character: "alex", type: "slip", start: 15.4, duration: 2.2 },
    { id: "lily-jump", character: "lily", type: "jump", start: 16.0, duration: 1.4 },
    { id: "max-laugh", character: "max", type: "laugh", start: 20.3, duration: 3.5 },
    { id: "lily-laugh", character: "lily", type: "laugh", start: 21.0, duration: 2.5 }
  ],
  dialogue: [
    { id: "d1", speaker: "alex", start: 1.5, duration: 2.5, text: "Watch this! I never lose my balance." },
    { id: "d2", speaker: "lily", start: 6.0, duration: 2.5, text: "Alex, wait! There's a banana peel!" },
    { id: "d3", speaker: "max", start: 11.0, duration: 2.5, text: "Stop! It's right behind you!" },
    { id: "d4", speaker: "alex", start: 16.0, duration: 2.0, text: "Whoa—WHOA!" },
    { id: "d5", speaker: "max", start: 21.0, duration: 2.5, text: "So... still got your balance?" }
  ],
  music: [
    { id: "music-main", type: "light-comedy", start: 0, end: 25, bpm: 118, rootHz: 220, volume: 0.12 }
  ],
  sfx: [
    { id: "sfx-pop", type: "pop", start: 5.2, duration: 0.25, volume: 0.4 },
    { id: "sfx-warning", type: "pop", start: 10.8, duration: 0.25, volume: 0.4 },
    { id: "sfx-slip", type: "slide-whistle", start: 15.5, duration: 1.0, volume: 0.58 },
    { id: "sfx-boing", type: "boing", start: 17.2, duration: 0.55, volume: 0.5 },
    { id: "sfx-laugh", type: "comic-laugh", start: 20.8, duration: 1.2, volume: 0.35 }
  ]
};
