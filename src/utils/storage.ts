import { KEY } from '../constants';

export function loadBestScore(): number {
  try {
    const value = Number(localStorage.getItem(KEY.STORAGE.BEST));
    return Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;
  } catch {
    return 0;
  }
}

export function saveBestScore(score: number): void {
  try {
    localStorage.setItem(KEY.STORAGE.BEST, String(score));
  } catch {
    // Storage can be unavailable in private or restricted browser contexts.
  }
}
