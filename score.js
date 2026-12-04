// SINGLE SOURCE OF TRUTH. All timestamps are seconds from episode start.
export const score = {
  meta: {
    title: "The Great Banana Disaster",
    series: "Stickman Chronicles: The Comedy of Chaos",
    format: "9:16",
    width: 1080,
    height: 1920,
    fps: 30,
    duration: 32,
    background: "#f5f1e8"
  },
  characters: {
    alex: { name: "Alex", color: "#277da1", x: 0.30, y: 0.70, scale: 1.0 },
    lily: { name: "Lily", color: "#f28482", x: 0.70, y: 0.70, scale: 1.0 },
    max:  { name: "Max", color: "#43aa8b", x: 0.50, y: 0.70, scale: 1.0 }
  },
  scenes: [
    { id: "setup", start: 0, end: 8, title: "A slippery surprise", background: "#f5f1e8" },
    { id: "discovery", start: 8, end: 16, title: "The banana appears", background: "#eaf4f4" },
    { id: "chaos", start: 16, end: 25, title: "Disaster!", background: "#fff1e6" },
    { id: "payoff", start: 25, end: 32, title: "The unexpected ending", background: "#f5f1e8" }
  ],
  actions: [
    { id: "alex-enter", character: "alex", type: "enter", start: 0.5, duration: 2.0, fromX: -0.2, toX: 0.30 },
    { id: "lily-wave", character: "lily", type: "wave", start: 2.0, duration: 2.0 },
    { id: "max-enter", character: "max", type: "enter", start: 8.0, duration: 1.5, fromX: 1.2, toX: 0.50 },
    { id: "alex-slip", character: "alex", type: "slip", start: 17.0, duration: 2.0 },
    { id: "lily-jump", character: "lily", type: "jump", start: 19.0, duration: 1.5 },
    { id: "max-laugh", character: "max", type: "laugh", start: 21.0, duration: 3.0 }
  ],
  dialogue: [
    { id: "d1", speaker: "alex", start: 3.0, duration: 2.0, text: "Easy day. Nothing can go wrong!" },
    { id: "d2", speaker: "lily", start: 10.0, duration: 2.0, text: "Alex... what's that on the floor?" },
    { id: "d3", speaker: "alex", start: 14.0, duration: 1.5, text: "A banana? I can handle a banana." },
    { id: "d4", speaker: "max", start: 25.5, duration: 2.5, text: "You said nothing could go wrong!" }
  ],
  music: [
    { id: "music-main", type: "light-comedy", start: 0, end: 32, bpm: 112, rootHz: 220, volume: 0.12 }
  ],
  sfx: [
    { id: "sfx-pop", type: "pop", start: 8.2, duration: 0.25, volume: 0.45 },
    { id: "sfx-slip", type: "slide-whistle", start: 17.1, duration: 0.8, volume: 0.55 },
    { id: "sfx-boing", type: "boing", start: 19.1, duration: 0.4, volume: 0.5 },
    { id: "sfx-laugh", type: "comic-laugh", start: 21.2, duration: 1.0, volume: 0.35 }
  ]
};
