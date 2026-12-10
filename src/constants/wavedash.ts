export const WAVEDASH = {
  LEADERBOARD: 'tower_stack',
  ACHIEVEMENTS: {
    FIRST_STACK: 'FIRST_STACK',
    FIRST_PERFECT: 'FIRST_PERFECT',
    PERFECT_5: 'PERFECT_5',
    PERFECT_10: 'PERFECT_10',
    PERFECT_15: 'PERFECT_15',
    SCORE_10: 'SCORE_10',
    SCORE_25: 'SCORE_25',
    SCORE_50: 'SCORE_50',
    SCORE_75: 'SCORE_75',
    SCORE_100: 'SCORE_100',
  },
  SCORE_MILESTONES: [
    { score: 10, id: 'SCORE_10' },
    { score: 25, id: 'SCORE_25' },
    { score: 50, id: 'SCORE_50' },
    { score: 75, id: 'SCORE_75' },
    { score: 100, id: 'SCORE_100' },
  ],
} as const;
