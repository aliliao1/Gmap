import React, { useState } from 'react';
import { RouteGroup, Station } from '../types';
import {
  ExternalLink,
  Copy,
  QrCode,
  MapPin,
  ChevronDown,
  ChevronUp,
  Download,
  ArrowUp,
  ArrowDown,
  Trash2,
  Check,
  Navigation,
  Clock,
  Share2,
} from 'lucide-react';
import { generateGpx, generateKml } from '../utils/routeParser';

interface GroupCardProps {
  group: RouteGroup;
  totalGroups: number;
  colorTheme: { stroke: string; fill: string; bg: string; text: string };
  onMoveStation: (groupIndex: number, stationIndex: number, direction: 'up' | 'down') => void;
  onRemoveStation: (groupIndex: number, stationIndex: number) => void;
  onTransferStation: (fromGroupIndex: number, stationIndex: number, toGroupIndex: number) => void;
  onShowQrCode: (group: RouteGroup) => void;
}

export const GroupCard: React.FC<GroupCardProps> = ({
  group,
  totalGroups,
  colorTheme,
  onMoveStation,
  onRemoveStation,
  onTransferStation,
  onShowQrCode,
}) => {
  const [copied, setCopied] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(group.googleMapsUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadGpx = () => {
    const gpxContent = generateGpx(group);
    const blob = new Blob([gpxContent], { type: 'application/gpx+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Group_${group.groupIndex}_Route.gpx`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadKml = () => {
    const kmlContent = generateKml(group);
    const blob = new Blob([kmlContent], { type: 'application/kml+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Group_${group.groupIndex}_Route.kml`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      id={`group-card-${group.groupIndex}`}
      className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow mb-6"
    >
      {/* Group Card Header */}
      <div className="p-5 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Group Title & Info */}
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span
                className={`text-xs font-extrabold px-2.5 py-1 rounded-lg text-white shadow-xs ${colorTheme.bg}`}
              >
                群組 {group.groupIndex}
              </span>
              <h3 className="text-base font-bold text-slate-900">{group.title}</h3>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mt-2">
              <span className="flex items-center gap-1 font-semibold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md">
                <MapPin className="w-3.5 h-3.5 text-rose-500" />
                包含 {group.stations.length} 個站點
              </span>

              {group.estimatedDistanceKm !== undefined && (
                <span className="flex items-center gap-1 font-medium text-slate-600">
                  <Navigation className="w-3.5 h-3.5 text-blue-500" />
                  預估約 {group.estimatedDistanceKm} 公里
                </span>
              )}

              {group.estimatedDurationMins !== undefined && (
                <span className="flex items-center gap-1 font-medium text-slate-600">
                  <Clock className="w-3.5 h-3.5 text-amber-500" />
                  騎乘時間約 {group.estimatedDurationMins} 分鐘
                </span>
              )}

              <span className="text-slate-400">
                起點: <span className="text-slate-700 font-medium">{group.startLocation}</span>
              </span>
              {group.endLocation && (
                <span className="text-slate-400">
                  終點: <span className="text-emerald-700 font-medium">{group.endLocation}</span>
                </span>
              )}
            </div>

            {group.rationale && (
              <p className="text-xs text-slate-600 bg-blue-50/70 border border-blue-100 rounded-lg p-2.5 mt-3">
                💡 <span className="font-semibold text-blue-900">分組最佳化理由：</span> {group.rationale}
              </p>
            )}
          </div>

          {/* Core Action Button (Google Maps Direct Link) */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <a
              href={group.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-sm shadow-md shadow-blue-500/20 transition-all cursor-pointer group"
              title="直接在 Google Maps 開啟此群組路徑以查看導航或編輯站點"
            >
              <ExternalLink className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <span>開啟 Google Maps 查看與編輯</span>
            </a>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleCopyLink}
                className="p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-medium text-xs flex items-center gap-1 transition-colors cursor-pointer"
                title="複製 Google Maps 導航連結"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-emerald-600" />
                ) : (
                  <Copy className="w-4 h-4 text-slate-600" />
                )}
                <span>{copied ? '已複製' : '複製連結'}</span>
              </button>

              <button
                type="button"
                onClick={() => onShowQrCode(group)}
                className="p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 transition-colors cursor-pointer"
                title="顯示手機掃瞄 QR Code"
              >
                <QrCode className="w-4 h-4 text-slate-600" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Accordion Toggle Bar */}
      <div className="bg-slate-50/70 px-5 py-2 border-b border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-1.5 font-semibold text-slate-700 hover:text-blue-600 transition-colors cursor-pointer"
        >
          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          <span>{isExpanded ? '隱藏站點列表與微調' : `展開顯示全部 ${group.stations.length} 個站點`}</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleDownloadGpx}
            className="text-[11px] text-slate-600 hover:text-blue-600 flex items-center gap-1 cursor-pointer"
          >
            <Download className="w-3 h-3" />
            GPX
          </button>
          <span className="text-slate-300">|</span>
          <button
            type="button"
            onClick={handleDownloadKml}
            className="text-[11px] text-slate-600 hover:text-blue-600 flex items-center gap-1 cursor-pointer"
          >
            <Download className="w-3 h-3" />
            KML
          </button>
        </div>
      </div>

      {/* Station List Table */}
      {isExpanded && (
        <div className="p-4 sm:p-5">
          <div className="space-y-2">
            {/* Start location line */}
            <div className="flex items-center gap-3 p-2.5 rounded-xl bg-rose-50/60 border border-rose-100 text-xs">
              <span className="w-6 h-6 rounded-full bg-rose-600 text-white flex items-center justify-center font-bold text-xs shrink-0">
                🚩
              </span>
              <div className="flex-1 min-w-0">
                <span className="font-bold text-rose-950">起點站：{group.startLocation}</span>
              </div>
              <span className="text-[11px] text-rose-700 bg-rose-100 px-2 py-0.5 rounded font-medium">
                路徑出發點
              </span>
            </div>

            {/* Stations in sequence */}
            {group.stations.map((s, idx) => (
              <div
                key={s.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-2.5 rounded-xl border border-slate-200/80 bg-white hover:bg-slate-50/80 transition-colors text-xs"
              >
                <div className="flex items-start sm:items-center gap-2.5 min-w-0 flex-1">
                  <span
                    className={`w-6 h-6 rounded-full text-white flex items-center justify-center font-bold text-xs shrink-0 ${colorTheme.bg}`}
                  >
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="font-bold text-slate-900 truncate">{s.cleanName}</p>
                    <p className="text-[11px] text-slate-400 truncate font-mono">{s.name}</p>
                  </div>
                </div>

                {/* Micro management controls */}
                <div className="flex items-center justify-between sm:justify-end gap-1 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                  {/* Reorder Buttons */}
                  <div className="flex items-center gap-0.5">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => onMoveStation(group.groupIndex, idx, 'up')}
                      className="p-1 rounded text-slate-400 hover:text-slate-700 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                      title="往上移"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === group.stations.length - 1}
                      onClick={() => onMoveStation(group.groupIndex, idx, 'down')}
                      className="p-1 rounded text-slate-400 hover:text-slate-700 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                      title="往下移"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Transfer to another group dropdown */}
                  {totalGroups > 1 && (
                    <select
                      value=""
                      onChange={(e) => {
                        if (e.target.value) {
                          onTransferStation(group.groupIndex, idx, Number(e.target.value));
                        }
                      }}
                      className="text-[11px] bg-slate-50 border border-slate-200 rounded px-1.5 py-1 text-slate-600 hover:bg-slate-100 cursor-pointer"
                    >
                      <option value="" disabled>
                        移至其他群組...
                      </option>
                      {Array.from({ length: totalGroups }, (_, i) => i + 1)
                        .filter((gNo) => gNo !== group.groupIndex)
                        .map((gNo) => (
                          <option key={gNo} value={gNo}>
                            移到群組 {gNo}
                          </option>
                        ))}
                    </select>
                  )}

                  {/* Remove station */}
                  <button
                    type="button"
                    onClick={() => onRemoveStation(group.groupIndex, idx)}
                    className="p-1 rounded text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                    title="移除此站點"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}

            {/* End location line or continuity notice */}
            {group.endLocation ? (
              <div className="flex items-center gap-3 p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs mt-2">
                <span className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs shrink-0">
                  🏁
                </span>
                <div className="flex-1 min-w-0">
                  <span className="font-bold text-emerald-950">終點站：{group.endLocation}</span>
                </div>
                <span className="text-[11px] text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded font-medium">
                  路線最終指定點
                </span>
              </div>
            ) : (
              group.stations.length > 0 && (
                <div className="flex items-center gap-2 p-2 rounded-lg bg-blue-50/50 border border-blue-100 text-[11px] text-blue-800 mt-2">
                  <span className="font-bold text-blue-600">🔗 連貫接續：</span>
                  <span>本群組最後一站「{group.stations[group.stations.length - 1].cleanName}」即為下一群組 (群組 {group.groupIndex + 1}) 的起始出發站。</span>
                </div>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
};
