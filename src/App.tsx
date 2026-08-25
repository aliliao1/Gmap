import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { UrlInputSection } from './components/UrlInputSection';
import { MapView } from './components/MapView';
import { GroupCard } from './components/GroupCard';
import { QrCodeModal } from './components/QrCodeModal';
import { AiAdviceCard } from './components/AiAdviceCard';
import { RouteGroup, Station, OptimizationParams } from './types';
import {
  parseStationsFromInput,
  buildGoogleMapsUrl,
  calculateGroupDistance,
  EXAMPLE_GOOGLE_MAPS_URL,
  DEFAULT_START_LINK,
} from './utils/routeParser';
import { optimizeRouteSpatial } from './utils/tspOptimizer';
import { getStationCoords } from './data/taipeiStations';
import { geocodeUnknownStations } from './utils/geocoder';
import { loadAutoSaveData, saveAutoSaveData } from './utils/storage';
import {
  Sparkles,
  Copy,
  ListFilter,
  Check,
} from 'lucide-react';

const GROUP_COLORS = [
  { stroke: '#2563eb', fill: '#3b82f6', bg: 'bg-blue-600', text: 'text-blue-600' },
  { stroke: '#059669', fill: '#10b981', bg: 'bg-emerald-600', text: 'text-emerald-600' },
  { stroke: '#9333ea', fill: '#a855f7', bg: 'bg-purple-600', text: 'text-purple-600' },
  { stroke: '#d97706', fill: '#f59e0b', bg: 'bg-amber-600', text: 'text-amber-600' },
  { stroke: '#e11d48', fill: '#f43f5e', bg: 'bg-rose-600', text: 'text-rose-600' },
];

export default function App() {
  const [startLocation, setStartLocation] = useState<string>(DEFAULT_START_LINK);
  const [endLocation, setEndLocation] = useState<string>(DEFAULT_START_LINK);
  const [stations, setStations] = useState<Station[]>([]);
  const [groups, setGroups] = useState<RouteGroup[]>([]);
  const [maxPerGroup, setMaxPerGroup] = useState<number>(25);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [aiSummary, setAiSummary] = useState<string>('');
  const [selectedGroupIndex, setSelectedGroupIndex] = useState<number | null>(null);
  const [activeModalGroup, setActiveModalGroup] = useState<RouteGroup | null>(null);
  const [copyAllStatus, setCopyAllStatus] = useState<boolean>(false);

  // 網頁掛載時自動讀取本地儲存紀錄（或還原範例資料）
  useEffect(() => {
    const saved = loadAutoSaveData();
    if (saved) {
      if (saved.startLocation) setStartLocation(saved.startLocation);
      if (saved.endLocation) setEndLocation(saved.endLocation);
      if (saved.maxPerGroup) setMaxPerGroup(saved.maxPerGroup);
      if (saved.aiSummary) setAiSummary(saved.aiSummary);

      if (saved.stations && saved.stations.length > 0 && saved.groups && saved.groups.length > 0) {
        setStations(saved.stations);
        setGroups(saved.groups);
        return;
      }

      const inputToParse = saved.inputUrl || EXAMPLE_GOOGLE_MAPS_URL;
      const initialStations = parseStationsFromInput(inputToParse);
      setStations(initialStations);

      const initialGroups = optimizeRouteSpatial(
        saved.startLocation || DEFAULT_START_LINK,
        initialStations,
        saved.maxPerGroup || 25,
        saved.chainMode ?? true,
        saved.endLocation || DEFAULT_START_LINK,
        saved.method || 'spatial'
      );
      setGroups(initialGroups);

      geocodeUnknownStations(initialStations).then(({ updatedStations, geocodedCount }) => {
        if (geocodedCount > 0) {
          setStations(updatedStations);
          const refinedGroups = optimizeRouteSpatial(
            saved.startLocation || DEFAULT_START_LINK,
            updatedStations,
            saved.maxPerGroup || 25,
            saved.chainMode ?? true,
            saved.endLocation || DEFAULT_START_LINK,
            saved.method || 'spatial'
          );
          setGroups(refinedGroups);
        }
      });
      return;
    }

    // 當沒有儲存紀錄時，預設初始化
    const initialStations = parseStationsFromInput(EXAMPLE_GOOGLE_MAPS_URL);
    setStations(initialStations);

    const initialGroups = optimizeRouteSpatial(
      DEFAULT_START_LINK,
      initialStations,
      25,
      true,
      DEFAULT_START_LINK
    );
    setGroups(initialGroups);

    geocodeUnknownStations(initialStations).then(({ updatedStations, geocodedCount }) => {
      if (geocodedCount > 0) {
        setStations(updatedStations);
        const refinedGroups = optimizeRouteSpatial(
          DEFAULT_START_LINK,
          updatedStations,
          25,
          true,
          DEFAULT_START_LINK
        );
        setGroups(refinedGroups);
      }
    });
  }, []);

  // 當站點或群組規劃更新時，自動保存至本地儲存 localStorage
  useEffect(() => {
    if (stations.length > 0 && groups.length > 0) {
      saveAutoSaveData({
        startLocation,
        endLocation,
        maxPerGroup,
        stations,
        groups,
        aiSummary,
      });
    }
  }, [stations, groups, startLocation, endLocation, maxPerGroup, aiSummary]);

  // 重設為預設狀態
  const handleResetAll = () => {
    setStartLocation(DEFAULT_START_LINK);
    setEndLocation(DEFAULT_START_LINK);
    setMaxPerGroup(25);
    setAiSummary('');
    const initialStations = parseStationsFromInput(EXAMPLE_GOOGLE_MAPS_URL);
    setStations(initialStations);
    const initialGroups = optimizeRouteSpatial(
      DEFAULT_START_LINK,
      initialStations,
      25,
      true,
      DEFAULT_START_LINK
    );
    setGroups(initialGroups);
  };

  // Main optimization handler
  const handleOptimize = async (params: OptimizationParams) => {
    setIsLoading(true);
    setStartLocation(params.startLocation);
    setEndLocation(params.endLocation || params.startLocation);
    setMaxPerGroup(params.maxPerGroup);

    const parsedRaw = parseStationsFromInput(params.inputUrl);
    const { updatedStations: parsed } = await geocodeUnknownStations(parsedRaw);
    setStations(parsed);

    if (parsed.length === 0) {
      setIsLoading(false);
      return;
    }

    const currentEndLocation = params.endLocation || params.startLocation;

    if (params.method === 'ai') {
      try {
        const response = await fetch('/api/optimize-route', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            startLocation: params.startLocation,
            endLocation: currentEndLocation,
            stations: parsed.map((s) => s.cleanName),
            maxPerGroup: params.maxPerGroup,
            chainMode: params.chainMode,
          }),
        });

        const resData = await response.json();

        if (resData.success && resData.data) {
          const aiData = resData.data;
          setAiSummary(aiData.summary || '');

          // Map AI indices to RouteGroups with chaining
          let prevEnd = params.startLocation;
          const totalAiGroups = aiData.groups.length;

          const newGroups: RouteGroup[] = aiData.groups.map((g: any, gIdx: number) => {
            const groupIndex = gIdx + 1;
            const isLastGroup = gIdx === totalAiGroups - 1;

            const groupStartLoc = params.chainMode && gIdx > 0 ? prevEnd : params.startLocation;
            const groupEndLoc = isLastGroup ? currentEndLocation : undefined;

            const groupStations: Station[] = (g.stationIndices || [])
              .map((idx: number) => parsed[idx])
              .filter(Boolean);

            if (groupStations.length > 0) {
              prevEnd = groupStations[groupStations.length - 1].cleanName;
            }

            const mapsUrl = buildGoogleMapsUrl(groupStartLoc, groupStations, groupEndLoc);
            const distKm = g.estimatedDistanceKm || calculateGroupDistance(groupStartLoc, groupStations);
            const durationMins = g.estimatedDurationMins || Math.round((distKm / 12) * 60 + groupStations.length * 1.5);

            return {
              id: `group-ai-${groupIndex}-${Date.now()}`,
              groupIndex,
              title: g.title || `群組 ${groupIndex}`,
              rationale: g.rationale,
              startLocation: groupStartLoc,
              endLocation: groupEndLoc,
              startCoords: getStationCoords(groupStartLoc),
              stations: groupStations,
              googleMapsUrl: mapsUrl,
              estimatedDistanceKm: distKm,
              estimatedDurationMins: durationMins,
            };
          });

          setGroups(newGroups);
          setIsLoading(false);
          return;
        }
      } catch (err) {
        console.warn('Fallback to spatial algorithm due to API error:', err);
      }
    }

    // Selected algorithm or spatial fallback
    setAiSummary('');
    const spatialGroups = optimizeRouteSpatial(
      params.startLocation,
      parsed,
      params.maxPerGroup,
      params.chainMode,
      currentEndLocation,
      params.method === 'ai' ? 'spatial' : params.method
    );
    setGroups(spatialGroups);
    setIsLoading(false);
  };

  // Re-build group URLs after manual reordering/editing maintaining continuity
  const updateGroupInState = (updatedGroups: RouteGroup[]) => {
    let currentStart = startLocation;
    const totalG = updatedGroups.length;

    const recalculated = updatedGroups.map((g, idx) => {
      const isLastGroup = idx === totalG - 1;
      const groupStartLoc = idx === 0 ? startLocation : currentStart;
      const groupEndLoc = isLastGroup ? endLocation : undefined;

      // Update currentStart to last station of this group for the next group
      if (g.stations.length > 0) {
        currentStart = g.stations[g.stations.length - 1].cleanName;
      }

      const url = buildGoogleMapsUrl(groupStartLoc, g.stations, groupEndLoc);
      const dist = calculateGroupDistance(groupStartLoc, g.stations);

      return {
        ...g,
        startLocation: groupStartLoc,
        endLocation: groupEndLoc,
        startCoords: getStationCoords(groupStartLoc),
        googleMapsUrl: url,
        estimatedDistanceKm: dist,
        estimatedDurationMins: Math.round((dist / 12) * 60 + g.stations.length * 1.5),
      };
    });
    setGroups(recalculated);
  };

  // Move station up/down in group
  const handleMoveStation = (groupIndex: number, stationIndex: number, direction: 'up' | 'down') => {
    const nextGroups = groups.map((g) => {
      if (g.groupIndex !== groupIndex) return g;

      const newStations = [...g.stations];
      const targetIdx = direction === 'up' ? stationIndex - 1 : stationIndex + 1;
      if (targetIdx < 0 || targetIdx >= newStations.length) return g;

      const temp = newStations[stationIndex];
      newStations[stationIndex] = newStations[targetIdx];
      newStations[targetIdx] = temp;

      return { ...g, stations: newStations };
    });

    updateGroupInState(nextGroups);
  };

  // Remove station from group
  const handleRemoveStation = (groupIndex: number, stationIndex: number) => {
    const nextGroups = groups.map((g) => {
      if (g.groupIndex !== groupIndex) return g;
      const newStations = g.stations.filter((_, idx) => idx !== stationIndex);
      return { ...g, stations: newStations };
    });

    updateGroupInState(nextGroups);
  };

  // Transfer station between groups
  const handleTransferStation = (fromGroupIndex: number, stationIndex: number, toGroupIndex: number) => {
    let movedStation: Station | null = null;

    const nextGroups = groups.map((g) => {
      if (g.groupIndex === fromGroupIndex) {
        movedStation = g.stations[stationIndex];
        return { ...g, stations: g.stations.filter((_, idx) => idx !== stationIndex) };
      }
      return g;
    });

    if (movedStation) {
      const finalGroups = nextGroups.map((g) => {
        if (g.groupIndex === toGroupIndex) {
          return { ...g, stations: [...g.stations, movedStation!] };
        }
        return g;
      });
      updateGroupInState(finalGroups);
    }
  };

  const handleCopyAllLinks = () => {
    const text = groups
      .map(
        (g) =>
          `📌 ${g.title} (${g.stations.length} 站)\nGoogle Maps 編輯/導航連結:\n${g.googleMapsUrl}\n`
      )
      .join('\n');

    navigator.clipboard.writeText(text);
    setCopyAllStatus(true);
    setTimeout(() => setCopyAllStatus(false), 2500);
  };

  const startCoords = getStationCoords(startLocation);

  return (
    <div className="min-h-screen bg-slate-100/70 font-sans text-slate-800 pb-16">
      {/* App Header */}
      <Header
        totalStations={stations.length}
        totalGroups={groups.length}
        maxPerGroup={maxPerGroup}
        startLocation={startLocation}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {/* URL & Options Form */}
        <UrlInputSection
          onOptimize={handleOptimize}
          onReset={handleResetAll}
          isLoading={isLoading}
          stationCount={stations.length}
        />

        {/* AI Advice Summary Card */}
        {aiSummary && <AiAdviceCard summary={aiSummary} />}

        {/* Map Visualization */}
        {groups.length > 0 && (
          <MapView
            startLocation={startLocation}
            startCoords={startCoords}
            groups={groups}
            selectedGroupIndex={selectedGroupIndex}
            onSelectGroup={setSelectedGroupIndex}
          />
        )}

        {/* Group Cards List Section */}
        {groups.length > 0 && (
          <div className="space-y-4">
            {/* Top Toolbar */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
              <div className="flex items-center gap-2">
                <ListFilter className="w-4 h-4 text-blue-600" />
                <h2 className="text-base font-bold text-slate-900">
                  最佳路徑群組列表 (共 {groups.length} 個 Google Maps 連結)
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyAllLinks}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs transition-colors cursor-pointer"
                >
                  {copyAllStatus ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copyAllStatus ? '全部連結已複製！' : '一鍵複製所有群組連結'}</span>
                </button>
              </div>
            </div>

            {/* Individual Group Cards */}
            {groups.map((group, idx) => (
              <GroupCard
                key={group.id}
                group={group}
                totalGroups={groups.length}
                colorTheme={GROUP_COLORS[idx % GROUP_COLORS.length]}
                onMoveStation={handleMoveStation}
                onRemoveStation={handleRemoveStation}
                onTransferStation={handleTransferStation}

                onShowQrCode={setActiveModalGroup}
              />
            ))}
          </div>
        )}
      </main>

      {/* QR Code Modal */}
      <QrCodeModal group={activeModalGroup} onClose={() => setActiveModalGroup(null)} />
    </div>
  );
}
