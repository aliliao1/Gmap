import React, { useState, useEffect } from 'react';
import {
  Link as LinkIcon,
  MapPin,
  Sparkles,
  Zap,
  RotateCcw,
  CheckCircle2,
  ArrowRight,
  Flag,
  Compass,
  Save,
  RefreshCw,
} from 'lucide-react';
import { EXAMPLE_GOOGLE_MAPS_URL, DEFAULT_START_LINK } from '../utils/routeParser';
import { OptimizationParams, OptimizationMethod } from '../types';
import { OPTIMIZATION_METHODS_CONFIG } from '../utils/tspOptimizer';
import {
  saveAutoSaveData,
  loadAutoSaveData,
  clearAutoSaveData,
  formatLastSavedTime,
} from '../utils/storage';

interface UrlInputSectionProps {
  onOptimize: (params: OptimizationParams) => void;
  onReset?: () => void;
  isLoading: boolean;
  stationCount: number;
}

const POPULAR_LOCATIONS = [
  { label: '板橋區和平路14巷5號', value: '板橋區和平路14巷5號' },
  { label: '新莊區中平路439號', value: '新莊區中平路439號' },
  { label: '蘆洲區仁愛街168號', value: '蘆洲區仁愛街168號' },
  { label: '五股區五權路69號', value: '五股區五權路69號' },
  { label: '內湖區港墘路221巷2號', value: '內湖區港墘路221巷2號' },
];

export const UrlInputSection: React.FC<UrlInputSectionProps> = ({
  onOptimize,
  onReset,
  isLoading,
  stationCount,
}) => {
  const [inputUrl, setInputUrl] = useState<string>(() => {
    const saved = loadAutoSaveData();
    return saved?.inputUrl !== undefined ? saved.inputUrl : EXAMPLE_GOOGLE_MAPS_URL;
  });
  const [startLocation, setStartLocation] = useState<string>(() => {
    const saved = loadAutoSaveData();
    return saved?.startLocation || DEFAULT_START_LINK;
  });
  const [endLocation, setEndLocation] = useState<string>(() => {
    const saved = loadAutoSaveData();
    return saved?.endLocation || DEFAULT_START_LINK;
  });
  const [maxPerGroup, setMaxPerGroup] = useState<number>(() => {
    const saved = loadAutoSaveData();
    return saved?.maxPerGroup || 25;
  });
  const [chainMode, setChainMode] = useState<boolean>(() => {
    const saved = loadAutoSaveData();
    return saved?.chainMode ?? true;
  });
  const [method, setMethod] = useState<OptimizationMethod>(() => {
    const saved = loadAutoSaveData();
    return saved?.method || 'spatial';
  });
  const [lastSavedText, setLastSavedText] = useState<string>(() => {
    const saved = loadAutoSaveData();
    return saved?.lastSavedAt ? formatLastSavedTime(saved.lastSavedAt) : '';
  });

  const currentMethodConfig = OPTIMIZATION_METHODS_CONFIG.find(
    (item) => item.value === method
  );

  // 當使用者編輯任何參數或網址時，自動儲存至 localStorage
  useEffect(() => {
    const timer = setTimeout(() => {
      const saved = saveAutoSaveData({
        inputUrl,
        startLocation,
        endLocation,
        maxPerGroup,
        chainMode,
        method,
      });
      setLastSavedText(formatLastSavedTime(saved.lastSavedAt));
    }, 400);

    return () => clearTimeout(timer);
  }, [inputUrl, startLocation, endLocation, maxPerGroup, chainMode, method]);

  const handleLoadExample = () => {
    setInputUrl(EXAMPLE_GOOGLE_MAPS_URL);
    if (!startLocation) setStartLocation(DEFAULT_START_LINK);
    if (!endLocation) setEndLocation(DEFAULT_START_LINK);
  };

  const handleClear = () => {
    setInputUrl('');
  };

  const handleResetAutoSave = () => {
    clearAutoSaveData();
    setInputUrl(EXAMPLE_GOOGLE_MAPS_URL);
    setStartLocation(DEFAULT_START_LINK);
    setEndLocation(DEFAULT_START_LINK);
    setMaxPerGroup(25);
    setChainMode(true);
    setMethod('spatial');
    setLastSavedText('');
    onReset?.();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputUrl.trim()) return;

    onOptimize({
      inputUrl,
      startLocation,
      endLocation,
      maxPerGroup,
      chainMode,
      method,
    });
  };

  return (
    <div id="url-input-card" className="bg-white rounded-2xl border border-slate-200 p-5 md:p-6 shadow-xs mb-6">
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Top Control Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div className="flex items-center flex-wrap gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-100 text-blue-700 text-xs font-bold">
              1
            </span>
            <h2 className="text-base font-bold text-slate-900">
              設定站點連結與連貫起終點 (可隨時更新)
            </h2>
            <div
              className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 shadow-2xs"
              title="您的輸入與設定將即時自動儲存於瀏覽器，網頁重新載入或跳掉時會自動復原"
            >
              <Save className="w-3 h-3 text-emerald-600 animate-pulse" />
              <span>自動儲存啟用</span>
              {lastSavedText && <span className="text-emerald-600/80 ml-0.5">({lastSavedText})</span>}
            </div>
          </div>

          <div className="flex items-center flex-wrap gap-2">
            <button
              type="button"
              onClick={handleLoadExample}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
              title="載入使用者提供的 52 個 YouBike 站點測試連結"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              帶入您的 52 站測試連結
            </button>
            <button
              type="button"
              onClick={handleResetAutoSave}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 border border-slate-200 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
              title="清除瀏覽器自動儲存紀錄並還原預設"
            >
              <RefreshCw className="w-3 h-3 text-slate-500" />
              重設與清除暫存
            </button>
            {inputUrl && (
              <button
                type="button"
                onClick={handleClear}
                className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-700 px-2 py-1 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                清空
              </button>
            )}
          </div>
        </div>

        {/* Start & End Location Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50/80 p-4 rounded-xl border border-slate-200/80">
          {/* First Group Start Location */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-800 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-rose-500" />
                第一個群組的「起始位置」
              </span>
              <span className="text-[11px] font-normal text-rose-600 bg-rose-50 border border-rose-200 px-1.5 py-0.5 rounded">
                Group 1 起點
              </span>
            </label>
            <div className="relative">
              <input
                type="text"
                value={startLocation}
                onChange={(e) => setStartLocation(e.target.value)}
                placeholder="請輸入起點站名或 Google Maps 短網址..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all font-mono"
                required
              />
              <MapPin className="w-4 h-4 text-rose-500 absolute left-2.5 top-2.5" />
            </div>
            {/* Quick start selections */}
            <div className="flex flex-wrap items-center gap-1 pt-0.5">
              {POPULAR_LOCATIONS.map((loc) => (
                <button
                  key={`start-${loc.label}`}
                  type="button"
                  onClick={() => setStartLocation(loc.value)}
                  className={`text-[10px] px-2 py-0.5 rounded border transition-all cursor-pointer ${
                    startLocation === loc.value
                      ? 'bg-rose-50 text-rose-700 border-rose-300 font-bold'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {loc.label}
                </button>
              ))}
            </div>
          </div>

          {/* Last Group End Location */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-800 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Flag className="w-4 h-4 text-emerald-600" />
                最後一個群組的「結束位置」
              </span>
              <span className="text-[11px] font-normal text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded">
                最終 Group 終點
              </span>
            </label>
            <div className="relative">
              <input
                type="text"
                value={endLocation}
                onChange={(e) => setEndLocation(e.target.value)}
                placeholder="請輸入終點站名或 Google Maps 短網址..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all font-mono"
              />
              <Flag className="w-4 h-4 text-emerald-600 absolute left-2.5 top-2.5" />
            </div>
            {/* Quick end selections */}
            <div className="flex flex-wrap items-center gap-1 pt-0.5">
              {POPULAR_LOCATIONS.map((loc) => (
                <button
                  key={`end-${loc.label}`}
                  type="button"
                  onClick={() => setEndLocation(loc.value)}
                  className={`text-[10px] px-2 py-0.5 rounded border transition-all cursor-pointer ${
                    endLocation === loc.value
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-300 font-bold'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {loc.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Input grid for Google Maps URL */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-slate-700 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <LinkIcon className="w-4 h-4 text-blue-600" />
              Google Maps 多站點連結或名稱列表
            </span>
            {stationCount > 0 && (
              <span className="text-xs text-blue-600 font-medium bg-blue-50 px-2 py-0.5 rounded">
                已辨識出 {stationCount} 個站點
              </span>
            )}
          </label>
          <div className="relative">
            <textarea
              value={inputUrl}
              onChange={(e) => setInputUrl(e.target.value)}
              rows={3}
              placeholder="請黏貼 Google Maps 導航連結 (例如 https://www.google.com/maps/dir/...) 或換行輸入多個站點..."
              className="w-full p-3 text-xs font-mono bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none text-slate-800"
              required
            />
          </div>
        </div>

        {/* Options Bar */}
        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/80 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Max size constraint (<= 26 per Google Maps limit) */}
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                <span>每群組最大站點數 (不含起點)</span>
                <span className="text-blue-600 font-bold">{maxPerGroup} 站 (Google 限制 ≤26)</span>
              </div>
              <input
                type="range"
                min={5}
                max={26}
                value={maxPerGroup}
                onChange={(e) => setMaxPerGroup(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
                <span>5 站 (小群組)</span>
                <span>15 站</span>
                <span>25-26 站 (最大化)</span>
              </div>
            </div>

            {/* Optimization Engine selection */}
            <div>
              <div className="flex justify-between items-center text-xs font-semibold text-slate-700 mb-1">
                <span className="flex items-center gap-1">
                  <Compass className="w-3.5 h-3.5 text-blue-600" />
                  分組與最佳化演算法 (12 種模式)
                </span>
                <span className="text-[10px] bg-blue-100 text-blue-700 font-bold px-1.5 py-0.5 rounded">
                  {currentMethodConfig?.category || '最佳化'}
                </span>
              </div>
              <select
                value={method}
                onChange={(e) => setMethod(e.target.value as OptimizationMethod)}
                className="w-full px-3 py-2 text-xs font-bold bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-slate-800 cursor-pointer shadow-2xs"
              >
                <optgroup label="智慧與最短路徑">
                  <option value="spatial">空間 2-Opt 演算法 (建議)</option>
                  <option value="nearest">逐站最近 (Nearest Neighbor)</option>
                  <option value="shortest">最短直線距離 (Global Shortest)</option>
                  <option value="ai">Gemini AI 智慧規劃</option>
                </optgroup>
                <optgroup label="畫面空間方向">
                  <option value="west_east">畫面左右 (西 → 東)</option>
                  <option value="north_south">畫面上下 (北 → 南)</option>
                  <option value="east_west">畫面右左 (東 → 西)</option>
                  <option value="south_north">畫面下上 (南 → 北)</option>
                </optgroup>
                <optgroup label="幾何與特殊路徑">
                  <option value="spiral">中心螺旋擴散 (Spiral Outward)</option>
                  <option value="snake">S型蛇行掃描 (Snake Scan)</option>
                  <option value="radial">環狀扇形切分 (Radial Sectors)</option>
                </optgroup>
                <optgroup label="原始順序">
                  <option value="original">原始清單順序 (Original Order)</option>
                </optgroup>
              </select>
              {currentMethodConfig && (
                <div className="mt-1 text-[11px] text-slate-600 bg-blue-50/70 border border-blue-100/80 rounded-md p-1.5 leading-snug">
                  {currentMethodConfig.description}
                </div>
              )}
            </div>

            {/* Route chaining mode */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                無縫連貫接續 (Chaining)
              </label>
              <div className="flex items-center justify-between bg-white border border-slate-300 rounded-lg p-2">
                <span className="text-[11px] text-slate-700 font-medium">
                  {chainMode ? '前一組終點 = 後一組起點 (連貫路線)' : '獨立出發 (每組都獨立開頭)'}
                </span>
                <button
                  type="button"
                  onClick={() => setChainMode(!chainMode)}
                  className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-hidden ${
                    chainMode ? 'bg-blue-600' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                      chainMode ? 'translate-x-4' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            起始與結束站點皆可隨時調整更新，自動生成連續 Google Maps 連結
          </p>

          <button
            type="submit"
            disabled={isLoading || !inputUrl.trim()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold text-sm shadow-md shadow-blue-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>AI 計算的最佳路徑群組中...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>開始連貫分組與最佳化路徑</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
