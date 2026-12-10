import type { LeaderboardId, WavedashSDK } from '@wvdsh/sdk-js';

import { WAVEDASH } from '../constants';
import { loadBestScore, saveBestScore } from './storage';

interface WavedashProgress {
  score: number;
  perfectStreak: number;
  perfect: boolean;
}

let leaderboardId: LeaderboardId | null = null;
const unlockedAchievements = new Set<string>();

function getSdk(): WavedashSDK | undefined {
  return window.Wavedash;
}

async function getLeaderboardId(
  sdk: WavedashSDK,
): Promise<typeof leaderboardId> {
  if (leaderboardId) {
    return leaderboardId;
  }

  try {
    const response = await sdk.getOrCreateLeaderboard(
      WAVEDASH.LEADERBOARD,
      sdk.LeaderboardSortOrder.DESC,
      sdk.LeaderboardDisplayType.NUMERIC,
    );

    return (leaderboardId = response.success ? response.data.id : null);
  } catch {
    return null;
  }
}

async function uploadBestScore(
  sdk: WavedashSDK,
  leaderboardId: LeaderboardId,
  score: number,
): Promise<void> {
  if (score <= 0) {
    return;
  }

  try {
    await sdk.uploadLeaderboardScore(leaderboardId, Math.floor(score), true);
  } catch {
    // Leaderboard updates are best-effort.
  }
}

function unlockAchievements(identifiers: string[]): void {
  const sdk = getSdk();
  if (!sdk) {
    return;
  }

  for (const identifier of identifiers) {
    if (unlockedAchievements.has(identifier)) {
      continue;
    }

    try {
      if (sdk.setAchievement(identifier, true)) {
        unlockedAchievements.add(identifier);
      }
    } catch {
      // Retried on the next progress update.
    }
  }
}

export function recordWavedashProgress({
  score,
  perfectStreak,
  perfect,
}: WavedashProgress): void {
  if (!getSdk()) {
    return;
  }

  const achievements: string[] = [];

  if (score >= 1) {
    achievements.push(WAVEDASH.ACHIEVEMENTS.FIRST_STACK);
  }

  if (perfect) {
    achievements.push(WAVEDASH.ACHIEVEMENTS.FIRST_PERFECT);
  }

  if (perfectStreak >= 5) {
    achievements.push(WAVEDASH.ACHIEVEMENTS.PERFECT_5);
  }

  if (perfectStreak >= 10) {
    achievements.push(WAVEDASH.ACHIEVEMENTS.PERFECT_10);
  }

  if (perfectStreak >= 15) {
    achievements.push(WAVEDASH.ACHIEVEMENTS.PERFECT_15);
  }

  for (const milestone of WAVEDASH.SCORE_MILESTONES) {
    if (score >= milestone.score) {
      achievements.push(milestone.id);
    }
  }

  unlockAchievements(achievements);
}

/**
 * Only sync Wavedash best score to localStorage and not vice-versa to prevent cheating.
 */
export async function syncWavedashBest(): Promise<number | null> {
  const sdk = getSdk();
  if (!sdk) {
    return null;
  }

  try {
    const leaderboardId = await getLeaderboardId(sdk);
    if (!leaderboardId) {
      return null;
    }

    const response = await sdk.getMyLeaderboardEntries(leaderboardId);
    if (!response.success) {
      return null;
    }

    const wavedashBest = response.data.reduce(
      (best, entry) => Math.max(best, Math.floor(entry.score)),
      0,
    );
    const localBest = loadBestScore();

    if (wavedashBest > localBest) {
      saveBestScore(wavedashBest);
      return wavedashBest;
    } else {
      return localBest;
    }
  } catch {
    return null;
  }
}

export async function submitWavedashScore(score: number): Promise<void> {
  const sdk = getSdk();
  if (score <= 0 || !sdk) {
    return;
  }

  const leaderboardId = await getLeaderboardId(sdk);
  if (!leaderboardId) {
    return;
  }

  await uploadBestScore(sdk, leaderboardId, score);
}
