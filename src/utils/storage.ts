import { Station, RouteGroup, OptimizationMethod, OptimizationParams } from '../types';
import { EXAMPLE_GOOGLE_MAPS_URL, DEFAULT_START_LINK } from './routeParser';

export const AUTOSAVE_STORAGE_KEY = 'youbike_route_autosave_v1';

export interface AutoSaveData {
  inputUrl: string;
  startLocation: string;
  endLocation: string;
  maxPerGroup: number;
  chainMode: boolean;
  method: OptimizationMethod;
  stations?: Station[];
  groups?: RouteGroup[];
  aiSummary?: string;
  lastSavedAt: string; // ISO String
}

/**
 * 載入本地儲存之自動儲存紀錄
 */
export function loadAutoSaveData(): AutoSaveData | null {
  try {
    const raw = localStorage.getItem(AUTOSAVE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AutoSaveData;
    if (parsed && typeof parsed === 'object' && parsed.lastSavedAt) {
      return parsed;
    }
    return null;
  } catch (error) {
    console.error('Failed to load auto-save data:', error);
    return null;
  }
}

/**
 * 將使用者操作與規劃結果寫入本地儲存
 */
export function saveAutoSaveData(data: Partial<AutoSaveData>): AutoSaveData {
  const current = loadAutoSaveData() || {
    inputUrl: EXAMPLE_GOOGLE_MAPS_URL,
    startLocation: DEFAULT_START_LINK,
    endLocation: DEFAULT_START_LINK,
    maxPerGroup: 25,
    chainMode: true,
    method: 'spatial' as OptimizationMethod,
    lastSavedAt: new Date().toISOString(),
  };

  const updated: AutoSaveData = {
    ...current,
    ...data,
    lastSavedAt: new Date().toISOString(),
  };

  try {
    localStorage.setItem(AUTOSAVE_STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Failed to save auto-save data to localStorage:', error);
  }

  return updated;
}

/**
 * 清除本地自動儲存暫存
 */
export function clearAutoSaveData(): void {
  try {
    localStorage.removeItem(AUTOSAVE_STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear auto-save data:', error);
  }
}

/**
 * 將 ISO 時間轉換為簡短的易讀時間字串 (如 14:25:03 或 2026/08/02 14:25:03)
 */
export function formatLastSavedTime(isoString?: string): string {
  if (!isoString) return '';
  try {
    const date = new Date(isoString);
    if (isNaN(date.getTime())) return '';
    const now = new Date();
    const isToday =
      date.getFullYear() === now.getFullYear() &&
      date.getMonth() === now.getMonth() &&
      date.getDate() === now.getDate();

    const timeStr = date.toLocaleTimeString('zh-TW', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });

    if (isToday) {
      return `今天 ${timeStr}`;
    }
    const dateStr = date.toLocaleDateString('zh-TW', {
      month: '2-digit',
      day: '2-digit',
    });
    return `${dateStr} ${timeStr}`;
  } catch {
    return '';
  }
}
