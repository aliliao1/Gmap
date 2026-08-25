import React from 'react';
import { MapPin, Navigation, Sparkles, Layers, Flag, Save } from 'lucide-react';

interface HeaderProps {
  totalStations: number;
  totalGroups: number;
  maxPerGroup: number;
  startLocation: string;
  endLocation?: string;
}

export const Header: React.FC<HeaderProps> = ({
  totalStations,
  totalGroups,
  maxPerGroup,
  startLocation,
  endLocation,
}) => {
  return (
    <header id="app-header" className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Brand & Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
              <Navigation className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                  Google Maps 多站點最佳化分組器
                </h1>
                <span className="inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 font-medium border border-blue-200">
                  <Sparkles className="w-3 h-3 text-blue-500" />
                  連續性全路徑最佳化
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                自動分組與連貫銜接 (每組 ≤ 26 站)，首組起點與尾組終點可隨時自訂
              </p>
            </div>
          </div>

          {/* Quick Info Badges */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <div className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 flex items-center gap-1.5 text-slate-700">
              <MapPin className="w-3.5 h-3.5 text-rose-500" />
              <span>起點：</span>
              <span className="font-semibold text-slate-900 max-w-[100px] truncate" title={startLocation}>
                {startLocation || '未設定'}
              </span>
            </div>

            {endLocation && (
              <div className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 flex items-center gap-1.5 text-slate-700">
                <Flag className="w-3.5 h-3.5 text-emerald-600" />
                <span>終點：</span>
                <span className="font-semibold text-slate-900 max-w-[100px] truncate" title={endLocation}>
                  {endLocation}
                </span>
              </div>
            )}

            <div className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 flex items-center gap-1.5 text-slate-700">
              <Layers className="w-3.5 h-3.5 text-indigo-500" />
              <span>總站點：</span>
              <span className="font-semibold text-slate-900">{totalStations} 站</span>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg px-2.5 py-1.5 flex items-center gap-1.5 text-blue-800">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span>已分拆：</span>
              <span className="font-bold">{totalGroups} 個群組連結</span>
            </div>

            <div
              className="bg-emerald-50 border border-emerald-200/80 rounded-lg px-2.5 py-1.5 flex items-center gap-1.5 text-emerald-700 font-medium"
              title="所有輸入、設定與分組結果會自動儲存於瀏覽器，重開或跳離網頁也能自動復原"
            >
              <Save className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
              <span>自動記憶還原</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
