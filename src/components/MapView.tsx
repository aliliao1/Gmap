import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { RouteGroup } from '../types';
import { Layers, MapPin, Eye, EyeOff } from 'lucide-react';

interface MapViewProps {
  startLocation: string;
  startCoords?: { lat: number; lng: number };
  groups: RouteGroup[];
  selectedGroupIndex: number | null;
  onSelectGroup: (index: number | null) => void;
}

const GROUP_COLORS = [
  { stroke: '#2563eb', fill: '#3b82f6', bg: 'bg-blue-600', text: 'text-blue-600' }, // Blue
  { stroke: '#059669', fill: '#10b981', bg: 'bg-emerald-600', text: 'text-emerald-600' }, // Emerald
  { stroke: '#9333ea', fill: '#a855f7', bg: 'bg-purple-600', text: 'text-purple-600' }, // Purple
  { stroke: '#d97706', fill: '#f59e0b', bg: 'bg-amber-600', text: 'text-amber-600' }, // Amber
  { stroke: '#e11d48', fill: '#f43f5e', bg: 'bg-rose-600', text: 'text-rose-600' }, // Rose
];

export const MapView: React.FC<MapViewProps> = ({
  startLocation,
  startCoords,
  groups,
  selectedGroupIndex,
  onSelectGroup,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  // Initialize Leaflet map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const initialLat = startCoords?.lat || 25.0530;
      const initialLng = startCoords?.lng || 121.5560;

      const map = L.map(mapContainerRef.current, {
        zoomControl: true,
        scrollWheelZoom: true,
      }).setView([initialLat, initialLng], 14);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(map);

      layerGroupRef.current = L.layerGroup().addTo(map);
      mapInstanceRef.current = map;
    }

    return () => {
      // Keep map alive across standard React updates
    };
  }, []);

  // Render markers & polylines whenever groups or selection changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    const layerGroup = layerGroupRef.current;

    if (!map || !layerGroup) return;

    layerGroup.clearLayers();

    const bounds: L.LatLngBounds = L.latLngBounds([]);

    // 1. Draw Start Location Marker
    if (startCoords) {
      const startLatLng = L.latLng(startCoords.lat, startCoords.lng);
      bounds.extend(startLatLng);

      const startIcon = L.divIcon({
        className: 'custom-start-marker',
        html: `<div style="background-color: #dc2626; color: white; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 16px; border: 3px solid white; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.3);">🚩</div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });

      L.marker(startLatLng, { icon: startIcon })
        .bindPopup(`<b>🚩 起始位置</b><br/>${startLocation}`)
        .addTo(layerGroup);
    }

    // 2. Render each group's route & markers
    groups.forEach((group, gIdx) => {
      if (selectedGroupIndex !== null && selectedGroupIndex !== group.groupIndex) {
        return; // Filter out if specific group selected
      }

      const color = GROUP_COLORS[gIdx % GROUP_COLORS.length];
      const points: L.LatLngExpression[] = [];

      // Add group start location to path
      if (group.startCoords) {
        points.push([group.startCoords.lat, group.startCoords.lng]);
      }

      group.stations.forEach((s, sIdx) => {
        if (s.lat && s.lng) {
          const latLng = L.latLng(s.lat, s.lng);
          points.push([s.lat, s.lng]);
          bounds.extend(latLng);

          // Station Marker with Number
          const markerIcon = L.divIcon({
            className: 'custom-station-marker',
            html: `<div style="background-color: ${color.fill}; color: white; width: 26px; height: 26px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 12px; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.2);">${sIdx + 1}</div>`,
            iconSize: [26, 26],
            iconAnchor: [13, 13],
          });

          L.marker(latLng, { icon: markerIcon })
            .bindPopup(
              `<div style="font-family: sans-serif;">
                <div style="font-size: 11px; color: ${color.stroke}; font-weight: bold;">群組 ${group.groupIndex} - 第 ${sIdx + 1} 站</div>
                <div style="font-size: 13px; font-weight: bold; margin-top: 2px;">${s.cleanName}</div>
                <div style="font-size: 11px; color: #64748b; margin-top: 2px;">全名: ${s.name}</div>
              </div>`
            )
            .addTo(layerGroup);
        }
      });

      // Draw Polyline for Route
      if (points.length >= 2) {
        L.polyline(points, {
          color: color.stroke,
          weight: 5,
          opacity: 0.85,
          lineCap: 'round',
          lineJoin: 'round',
        }).addTo(layerGroup);
      }
    });

    // Fit map bounds to view all markers
    if (bounds.isValid()) {
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 16 });
    }
  }, [groups, selectedGroupIndex, startCoords, startLocation]);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs mb-6">
      {/* Map Header / Filter Bar */}
      <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-blue-600" />
          <h3 className="text-sm font-bold text-slate-900">路徑地圖視覺化觀測</h3>
          <span className="text-xs text-slate-500">
            ({groups.length} 個群組，共 {groups.reduce((acc, g) => acc + g.stations.length, 0)} 站)
          </span>
        </div>

        {/* Group Selector Chips */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => onSelectGroup(null)}
            className={`text-xs px-3 py-1 rounded-lg border font-medium transition-all cursor-pointer ${
              selectedGroupIndex === null
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
            }`}
          >
            顯示全部群組
          </button>

          {groups.map((g, gIdx) => {
            const color = GROUP_COLORS[gIdx % GROUP_COLORS.length];
            const isSelected = selectedGroupIndex === g.groupIndex;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => onSelectGroup(isSelected ? null : g.groupIndex)}
                className={`text-xs px-2.5 py-1 rounded-lg border font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                  isSelected
                    ? `${color.bg} text-white border-transparent shadow-xs`
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full inline-block"
                  style={{ backgroundColor: color.stroke }}
                />
                <span>群組 {g.groupIndex} ({g.stations.length} 站)</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Leaflet Map Canvas */}
      <div
        ref={mapContainerRef}
        className="w-full h-[400px] md:h-[480px] bg-slate-100 relative z-0"
      />
    </div>
  );
};
