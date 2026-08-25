export interface Station {
  id: string;
  name: string;
  cleanName: string;
  lat?: number;
  lng?: number;
  originalIndex: number;
  isExact?: boolean;
  isGeocoded?: boolean;
}

export interface RouteGroup {
  id: string;
  groupIndex: number;
  title: string;
  rationale?: string;
  startLocation: string;
  endLocation?: string;
  startCoords?: { lat: number; lng: number };
  stations: Station[];
  googleMapsUrl: string;
  estimatedDistanceKm?: number;
  estimatedDurationMins?: number;
}

export type OptimizationMethod =
  | 'spatial'      // 空間 2-Opt 演算法
  | 'nearest'      // 逐站最近
  | 'shortest'     // 最短直線距離
  | 'west_east'    // 畫面左右 (西→東)
  | 'north_south'  // 畫面上下 (北→南)
  | 'east_west'    // 畫面右左 (東→西)
  | 'south_north'  // 畫面下上 (南→北)
  | 'original'     // 原始清單順序
  | 'spiral'       // 中心螺旋擴散
  | 'snake'        // S型蛇行掃描
  | 'radial'       // 環狀扇形切分
  | 'ai';          // Gemini AI 智慧規劃

export interface OptimizationParams {
  inputUrl: string;
  startLocation: string;
  endLocation?: string;
  maxPerGroup: number;
  chainMode: boolean; // whether Group N starts at end of Group N-1
  method: OptimizationMethod;
}

export interface AiOptimizationResponse {
  summary: string;
  totalGroups: number;
  groups: {
    groupIndex: number;
    title: string;
    rationale?: string;
    stationIndices: number[];
    estimatedDistanceKm?: number;
    estimatedDurationMins?: number;
  }[];
}
