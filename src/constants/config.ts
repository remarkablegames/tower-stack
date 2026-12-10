export const GAME = {
  WIDTH: 540,
  HEIGHT: 720,
} as const;

export const BLOCK = {
  START_WIDTH: 180,
  MAX_WIDTH: 240,
  HEIGHT: 38,
  RADIUS: 9,
  START_TOP: 658,
  MIN_WIDTH: 6,
  PERFECT_TOLERANCE: 4,
  PERFECT_REGROW: 4,
  HOVER_GAP: 78,
} as const;

export const SPEED = {
  BASE: 200,
  INCREASE: 8,
  MAX: 800, // 200 + 8 * 75
} as const;

export const CAMERA = {
  FOCUS_Y: 420,
  FOLLOW_MS: 260,
} as const;

export const COLORS = {
  BLOCKS: [
    0xf25f5c, 0xffb347, 0x62c370, 0x4cc9f0, 0x7b8cff, 0xc77dff, 0xff8fab,
  ],
  BASE: 0x45507a,
  SKY: {
    PHASE_FLOORS: 12,
    HORIZON_GLOW: 0xffc7a8,
    PHASES: [
      // Day, blue sky and gold sun
      {
        TOP: 0x3d7edb,
        BOTTOM: 0xbfe3ff,
        STARS: 0,
        GLOW: 0,
        ORB: 0xffd166,
        HALO: 0,
      },

      // dusk
      {
        TOP: 0x14214d,
        BOTTOM: 0xf7846f,
        STARS: 0.12,
        GLOW: 0.15,
        ORB: 0xfff2cc,
        HALO: 0.1,
      },

      // full night, stars out
      {
        TOP: 0x03040c,
        BOTTOM: 0x16204a,
        STARS: 1,
        GLOW: 0,
        ORB: 0xfff2cc,
        HALO: 0.1,
      },

      // dawn
      {
        TOP: 0x2a3268,
        BOTTOM: 0xffa07a,
        STARS: 0.25,
        GLOW: 0.12,
        ORB: 0xffedc4,
        HALO: 0.12,
      },
    ],
  },
  GROUND: 0x111731,
  TEXT: '#f7f5ff',
  MUTED: '#aab6dc',
  GOLD: '#ffd166',
  MISS: '#ff8a8a',
  PANEL: 0x101936,
} as const;

export const FONT =
  'Figtree, "Avenir Next", "Segoe UI", Helvetica, Arial, sans-serif';
