import { Station, RouteGroup, OptimizationMethod } from '../types';
import { getStationCoords } from '../data/taipeiStations';
import { buildGoogleMapsUrl, calculateGroupDistance, haversineKm } from './routeParser';

export interface OptimizationMethodConfig {
  value: OptimizationMethod;
  label: string;
  category: string;
  description: string;
}

export const OPTIMIZATION_METHODS_CONFIG: OptimizationMethodConfig[] = [
  // 智慧與最短路徑
  {
    value: 'spatial',
    label: '空間 2-Opt 演算法 (建議)',
    category: '智慧與最佳化',
    description: '依地理方位切分扇形區域，並於各組內利用 2-Opt 演算法消除交叉路徑，總行車距離最適化。',
  },
  {
    value: 'nearest',
    label: '逐站最近 (Nearest Neighbor)',
    category: '智慧與最佳化',
    description: '從起點出發，依序優先前往距離當前位置直線最近的下一個未造訪站點，連貫前進。',
  },
  {
    value: 'shortest',
    label: '最短直線距離 (Global Shortest)',
    category: '智慧與最佳化',
    description: '對全部站點進行全域 TSP 2-Opt 計算，找到總直線累積行車距離最短的整體排序。',
  },
  {
    value: 'ai',
    label: 'Gemini AI 智慧規劃',
    category: '智慧與最佳化',
    description: '結合 Google Gemini 大語言模型判斷路況、生活圈語意與騎行順暢度進行智慧規劃。',
  },
  // 畫面空間方向
  {
    value: 'west_east',
    label: '畫面左右 (西 → 東)',
    category: '畫面方向掃描',
    description: '依據站點經度座標，由畫面左側 (西) 往右側 (東) 依序掃描排列與切分群組。',
  },
  {
    value: 'north_south',
    label: '畫面上下 (北 → 南)',
    category: '畫面方向掃描',
    description: '依據站點緯度座標，由畫面上方 (北) 往下方 (南) 依序掃描排列與切分群組。',
  },
  {
    value: 'east_west',
    label: '畫面右左 (東 → 西)',
    category: '畫面方向掃描',
    description: '依據站點經度座標，由畫面右側 (東) 往左側 (西) 依序掃描排列與切分群組。',
  },
  {
    value: 'south_north',
    label: '畫面下上 (南 → 北)',
    category: '畫面方向掃描',
    description: '依據站點緯度座標，由畫面下方 (南) 往上方 (北) 依序掃描排列與切分群組。',
  },
  // 幾何與特殊掃描
  {
    value: 'spiral',
    label: '中心螺旋擴散 (Spiral Outward)',
    category: '幾何與特殊路徑',
    description: '先計算所有站點的地理中心點，再以同心圓順時針方向由內而外螺旋狀掃描排列。',
  },
  {
    value: 'snake',
    label: 'S型蛇行掃描 (Snake Scan)',
    category: '幾何與特殊路徑',
    description: '將站點由北至南切分為橫向層次，並於各層間交替以「西→東」與「東→西」呈 S 型蛇行掃描。',
  },
  {
    value: 'radial',
    label: '環狀扇形切分 (Radial Sectors)',
    category: '幾何與特殊路徑',
    description: '以地理中心為圓心，按方位角 0°~360° 順時針扇形分組，各組由內向外輻射排列。',
  },
  // 原始順序
  {
    value: 'original',
    label: '原始清單順序 (Original Order)',
    category: '原始清單',
    description: '維持您輸入的 Google Maps 連結或文字清單中站點之原始先後順序，僅進行人數/站點上限切分。',
  },
];

/**
 * Helper to cluster and sequence stations based on the chosen algorithm
 */
function clusterAndSequenceByMethod(
  allStations: Station[],
  maxPerGroup: number,
  originCoords: { lat: number; lng: number },
  method: OptimizationMethod
): { clusters: Station[][]; methodLabel: string; rationaleText: string } {
  const n = allStations.length;
  if (n === 0) {
    return { clusters: [], methodLabel: '', rationaleText: '' };
  }

  // Calculate centroid for geometric/spiral/radial methods
  const centerLat =
    allStations.reduce((sum, s) => sum + (s.lat || 25.05), 0) / n;
  const centerLng =
    allStations.reduce((sum, s) => sum + (s.lng || 121.55), 0) / n;

  // Helper to chunk an ordered array of stations into size maxPerGroup
  const chunkStations = (list: Station[]): Station[][] => {
    const res: Station[][] = [];
    for (let i = 0; i < list.length; i += maxPerGroup) {
      res.push(list.slice(i, i + maxPerGroup));
    }
    return res;
  };

  switch (method) {
    case 'nearest': {
      // 逐站最近 (Nearest Neighbor)
      const unvisited = [...allStations];
      const sequenced: Station[] = [];
      let curLat = originCoords.lat;
      let curLng = originCoords.lng;

      while (unvisited.length > 0) {
        let bestIdx = 0;
        let minDist = Infinity;
        for (let i = 0; i < unvisited.length; i++) {
          const s = unvisited[i];
          const d = haversineKm(curLat, curLng, s.lat || 25.05, s.lng || 121.55);
          if (d < minDist) {
            minDist = d;
            bestIdx = i;
          }
        }
        const next = unvisited.splice(bestIdx, 1)[0];
        sequenced.push(next);
        curLat = next.lat || 25.05;
        curLng = next.lng || 121.55;
      }

      return {
        clusters: chunkStations(sequenced),
        methodLabel: '逐站最近',
        rationaleText:
          '逐站最近演算法自起點出發，依序優先選擇直線距離最短之下一未造訪站點，連貫前進。',
      };
    }

    case 'shortest': {
      // 最短直線距離 (Global Shortest Linear Distance)
      const globallyOptimized = solveTsp2Opt(originCoords, allStations);
      return {
        clusters: chunkStations(globallyOptimized),
        methodLabel: '最短直線距離',
        rationaleText:
          '最短直線距離演算法對全體站點進行全域 TSP 2-Opt 計算，消除交叉路徑並達成直線總行車距離最適化。',
      };
    }

    case 'west_east': {
      // 畫面左右 (西→東)
      const sorted = [...allStations].sort(
        (a, b) => (a.lng || 0) - (b.lng || 0)
      );
      return {
        clusters: chunkStations(sorted),
        methodLabel: '畫面左右 (西→東)',
        rationaleText:
          '依據畫面經度座標由西往東方向掃描排列，建立自西側往東側順暢行進的群組。',
      };
    }

    case 'north_south': {
      // 畫面上下 (北→南)
      const sorted = [...allStations].sort(
        (a, b) => (b.lat || 0) - (a.lat || 0)
      );
      return {
        clusters: chunkStations(sorted),
        methodLabel: '畫面上下 (北→南)',
        rationaleText:
          '依據畫面緯度座標由北往南方向掃描排列，建立自北側往南側推進的縱向群組。',
      };
    }

    case 'east_west': {
      // 畫面右左 (東→西)
      const sorted = [...allStations].sort(
        (a, b) => (b.lng || 0) - (a.lng || 0)
      );
      return {
        clusters: chunkStations(sorted),
        methodLabel: '畫面右左 (東→西)',
        rationaleText:
          '依據畫面經度座標由東往西方向掃描排列，建立自東側向西側行進的群組。',
      };
    }

    case 'south_north': {
      // 畫面下上 (南→北)
      const sorted = [...allStations].sort(
        (a, b) => (a.lat || 0) - (b.lat || 0)
      );
      return {
        clusters: chunkStations(sorted),
        methodLabel: '畫面下上 (南→北)',
        rationaleText:
          '依據畫面緯度座標由南往北方向掃描排列，建立自南向北推進的群組。',
      };
    }

    case 'original': {
      // 原始清單順序
      const sorted = [...allStations].sort(
        (a, b) => a.originalIndex - b.originalIndex
      );
      return {
        clusters: chunkStations(sorted),
        methodLabel: '原始清單順序',
        rationaleText:
          '維持您於輸入欄位填貼的 Google Maps 連結或文字清單之原始順序，依數量上限切分群組。',
      };
    }

    case 'spiral': {
      // 中心螺旋擴散
      const scored = allStations.map((s) => {
        const r = haversineKm(
          centerLat,
          centerLng,
          s.lat || 25.05,
          s.lng || 121.55
        );
        const theta =
          ((Math.atan2(
            (s.lng || 121.55) - centerLng,
            (s.lat || 25.05) - centerLat
          ) *
            180) /
            Math.PI +
            360) %
          360;
        const ring = Math.floor(r / 0.4);
        const score = ring * 360 + theta;
        return { s, score };
      });
      scored.sort((a, b) => a.score - b.score);
      return {
        clusters: chunkStations(scored.map((item) => item.s)),
        methodLabel: '中心螺旋擴散',
        rationaleText:
          '先計算全體站點之地理中心點，再以同心圓順時針方向由內而外螺旋狀掃描排列。',
      };
    }

    case 'snake': {
      // S型蛇行掃描
      const sortedNS = [...allStations].sort(
        (a, b) => (b.lat || 0) - (a.lat || 0)
      );
      const numBands = Math.ceil(sortedNS.length / maxPerGroup);
      const snakeOrdered: Station[] = [];

      for (let band = 0; band < numBands; band++) {
        const slice = sortedNS.slice(
          band * maxPerGroup,
          (band + 1) * maxPerGroup
        );
        if (band % 2 === 0) {
          slice.sort((a, b) => (a.lng || 0) - (b.lng || 0));
        } else {
          slice.sort((a, b) => (b.lng || 0) - (a.lng || 0));
        }
        snakeOrdered.push(...slice);
      }

      return {
        clusters: chunkStations(snakeOrdered),
        methodLabel: 'S型蛇行掃描',
        rationaleText:
          '將站點由北至南切分為橫向層次，並於各層間交替以「西→東」與「東→西」方向呈 S 型蛇行接駁。',
      };
    }

    case 'radial': {
      // 環狀扇形切分
      const scored = allStations.map((s) => {
        const theta =
          ((Math.atan2(
            (s.lng || 121.55) - centerLng,
            (s.lat || 25.05) - centerLat
          ) *
            180) /
            Math.PI +
            360) %
          360;
        const r = haversineKm(
          centerLat,
          centerLng,
          s.lat || 25.05,
          s.lng || 121.55
        );
        return { s, theta, r };
      });
      scored.sort((a, b) => a.theta - b.theta);

      const sectorClusters: Station[][] = [];
      for (let i = 0; i < scored.length; i += maxPerGroup) {
        const sectorSlice = scored.slice(i, i + maxPerGroup);
        sectorSlice.sort((a, b) => a.r - b.r);
        sectorClusters.push(sectorSlice.map((item) => item.s));
      }

      return {
        clusters: sectorClusters,
        methodLabel: '環狀扇形切分',
        rationaleText:
          '以地理中心為圓心按方位角 0°~360° 順時針扇形分組，各扇形區域內由中心向外輻射排列。',
      };
    }

    case 'spatial':
    default: {
      // 空間 2-Opt 演算法 (建議)
      const stationsWithAngles = allStations.map((s) => {
        const sCoords = { lat: s.lat || 25.05, lng: s.lng || 121.55 };
        const dLat = sCoords.lat - originCoords.lat;
        const dLng = sCoords.lng - originCoords.lng;
        const angle = Math.atan2(dLat, dLng);
        return { station: s, angle };
      });

      stationsWithAngles.sort((a, b) => a.angle - b.angle);

      const clusters: Station[][] = [];
      let currentCluster: Station[] = [];

      for (const item of stationsWithAngles) {
        if (currentCluster.length >= maxPerGroup) {
          clusters.push(currentCluster);
          currentCluster = [];
        }
        currentCluster.push(item.station);
      }
      if (currentCluster.length > 0) {
        clusters.push(currentCluster);
      }

      // Apply 2-Opt TSP within each cluster
      const optClusters = clusters.map((c) => solveTsp2Opt(originCoords, c));

      return {
        clusters: optClusters,
        methodLabel: '空間 2-Opt 演算法',
        rationaleText:
          '地理空間分群演算法已將區域鄰近站點歸類於同一群組，並以 2-Opt TSP 優化順序。',
      };
    }
  }
}

/**
 * Multi-Algorithm Spatial & TSP Optimizer
 */
export function optimizeRouteSpatial(
  startLocation: string,
  allStations: Station[],
  maxPerGroup: number = 25,
  chainMode: boolean = true,
  endLocation?: string,
  method: OptimizationMethod = 'spatial'
): RouteGroup[] {
  if (allStations.length === 0) return [];

  const originCoords = getStationCoords(startLocation || '捷運忠孝敦化站');

  const { clusters, methodLabel, rationaleText } = clusterAndSequenceByMethod(
    allStations,
    maxPerGroup,
    originCoords,
    method
  );

  const routeGroups: RouteGroup[] = [];
  let previousEndLocation = startLocation;

  clusters.forEach((sequencedStations, idx) => {
    const groupIndex = idx + 1;
    const isLastGroup = idx === clusters.length - 1;

    const groupStartLoc = chainMode && idx > 0 ? previousEndLocation : startLocation;
    const groupEndLoc = isLastGroup ? endLocation : undefined;

    const groupStartCoords = getStationCoords(groupStartLoc);

    if (sequencedStations.length > 0) {
      previousEndLocation = sequencedStations[sequencedStations.length - 1].cleanName;
    }

    const distKm = calculateGroupDistance(groupStartLoc, sequencedStations);
    const durationMins = Math.round((distKm / 12) * 60 + sequencedStations.length * 1.5);

    const mapsUrl = buildGoogleMapsUrl(groupStartLoc, sequencedStations, groupEndLoc);

    // Determine region name
    const sampleStation = sequencedStations[0]?.cleanName || '';
    let regionName = `共 ${sequencedStations.length} 個站點`;
    if (sampleStation.includes('松山') || sampleStation.includes('饒河')) {
      regionName = `松山與饒河周邊 (${sequencedStations.length} 站)`;
    } else if (sampleStation.includes('南京') || sampleStation.includes('小巨蛋')) {
      regionName = `南京復興與小巨蛋周邊 (${sequencedStations.length} 站)`;
    } else if (sampleStation.includes('民生') || sampleStation.includes('新東')) {
      regionName = `民生社區周邊 (${sequencedStations.length} 站)`;
    } else if (sampleStation.includes('敦化') || sampleStation.includes('光復')) {
      regionName = `敦化南北路與光復周邊 (${sequencedStations.length} 站)`;
    } else if (sampleStation.includes('大安') || sampleStation.includes('森林')) {
      regionName = `大安森林公園與信義安和 (${sequencedStations.length} 站)`;
    } else if (sampleStation.includes('板橋') || sampleStation.includes('府中') || sampleStation.includes('新埔')) {
      regionName = `板橋新埔生活圈 (${sequencedStations.length} 站)`;
    } else if (sampleStation.includes('市政府') || sampleStation.includes('101')) {
      regionName = `市政府與信義計畫區 (${sequencedStations.length} 站)`;
    } else if (sampleStation.includes('忠孝') || sampleStation.includes('復興')) {
      regionName = `忠孝商圈周邊 (${sequencedStations.length} 站)`;
    }

    const title = `群組 ${groupIndex}：[${methodLabel}] ${regionName}`;

    const rationale = `${rationaleText} ${
      chainMode && idx > 0 ? `出發點承接自前一群組終點 (${groupStartLoc})。` : ''
    }${isLastGroup && groupEndLoc ? `終點連至指定結束位置。` : ''}`;

    routeGroups.push({
      id: `group-${groupIndex}-${Date.now()}`,
      groupIndex,
      title,
      rationale,
      startLocation: groupStartLoc,
      endLocation: groupEndLoc,
      startCoords: groupStartCoords,
      stations: sequencedStations,
      googleMapsUrl: mapsUrl,
      estimatedDistanceKm: distKm,
      estimatedDurationMins: durationMins,
    });
  });

  return routeGroups;
}

/**
 * Solve TSP using Nearest Neighbor + 2-Opt algorithm
 */
function solveTsp2Opt(startCoords: { lat: number; lng: number }, stations: Station[]): Station[] {
  if (stations.length <= 2) return [...stations];

  const unvisited = [...stations];
  const route: Station[] = [];

  let currentLat = startCoords.lat;
  let currentLng = startCoords.lng;

  // Step 1: Nearest Neighbor
  while (unvisited.length > 0) {
    let bestIdx = 0;
    let minDist = Infinity;

    for (let i = 0; i < unvisited.length; i++) {
      const s = unvisited[i];
      const d = haversineKm(currentLat, currentLng, s.lat || 25.05, s.lng || 121.55);
      if (d < minDist) {
        minDist = d;
        bestIdx = i;
      }
    }

    const nextStation = unvisited.splice(bestIdx, 1)[0];
    route.push(nextStation);
    currentLat = nextStation.lat || 25.05;
    currentLng = nextStation.lng || 121.55;
  }

  // Step 2: 2-Opt Local Search Improvement
  let improved = true;
  let iterations = 0;

  while (improved && iterations < 50) {
    improved = false;
    iterations++;

    for (let i = 0; i < route.length - 1; i++) {
      for (let k = i + 1; k < route.length; k++) {
        const delta = calculate2OptDelta(startCoords, route, i, k);
        if (delta < -0.0001) {
          // Reverse sub-path between i and k
          const sub = route.slice(i, k + 1).reverse();
          route.splice(i, sub.length, ...sub);
          improved = true;
        }
      }
    }
  }

  return route;
}

function calculate2OptDelta(
  startCoords: { lat: number; lng: number },
  route: Station[],
  i: number,
  k: number
): number {
  const pA = i === 0 ? startCoords : { lat: route[i - 1].lat!, lng: route[i - 1].lng! };
  const pB = { lat: route[i].lat!, lng: route[i].lng! };
  const pC = { lat: route[k].lat!, lng: route[k].lng! };
  const pD = k === route.length - 1 ? null : { lat: route[k + 1].lat!, lng: route[k + 1].lng! };

  const currentDist =
    haversineKm(pA.lat, pA.lng, pB.lat, pB.lng) +
    (pD ? haversineKm(pC.lat, pC.lng, pD.lat, pD.lng) : 0);

  const newDist =
    haversineKm(pA.lat, pA.lng, pC.lat, pC.lng) +
    (pD ? haversineKm(pB.lat, pB.lng, pD.lat, pD.lng) : 0);

  return newDist - currentDist;
}
