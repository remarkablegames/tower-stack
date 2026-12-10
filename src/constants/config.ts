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
  MAX: 520,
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
    TOP_START: 0x14214d,
    TOP_END: 0x03040c,
    BOTTOM_START: 0xf7846f,
    BOTTOM_END: 0x16204a,
  },
  MOON: 0xfff2cc,
  GROUND: 0x111731,
  TEXT: '#f7f5ff',
  MUTED: '#aab6dc',
  GOLD: '#ffd166',
  MISS: '#ff8a8a',
  PANEL: 0x101936,
} as const;

export const FONT = '"Avenir Next", "Segoe UI", Helvetica, Arial, sans-serif';
