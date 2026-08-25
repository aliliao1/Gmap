// Built-in database of Taipei YouBike stations and starting locations with coordinates (lat, lng)

export interface StationCoords {
  name: string;
  lat: number;
  lng: number;
}

export const TAIPEI_COORDINATES: Record<string, { lat: number; lng: number }> = {
  // Start Locations / Landmarks
  "板橋區和平路14巷5號": { lat: 24.9982, lng: 121.4585 },
  "新莊區中平路439號": { lat: 25.0538, lng: 121.4465 },
  "蘆洲區仁愛街168號": { lat: 25.0886, lng: 121.4728 },
  "五股區五權路69號": { lat: 25.0645, lng: 121.4562 },
  "內湖區港墘路221巷2號": { lat: 25.0760, lng: 121.5752 },
  "捷運忠孝敦化站": { lat: 25.0416, lng: 121.5512 },
  "捷運國父紀念館站": { lat: 25.0413, lng: 121.5577 },
  "台北市政府": { lat: 25.0375, lng: 121.5637 },
  "台北車站": { lat: 25.0478, lng: 121.5171 },
  "捷運松山站": { lat: 25.0500, lng: 121.5779 },
  "捷運南京復興站": { lat: 25.0526, lng: 121.5438 },
  "捷運小巨蛋站": { lat: 25.0519, lng: 121.5512 },
  "松山車站": { lat: 25.0498, lng: 121.5781 },
  "民生社區": { lat: 25.0592, lng: 121.5610 },

  // Major Hotspot YouBike Stations across Taipei & New Taipei
  "捷運大安森林公園站(1號出口)": { lat: 25.0333, lng: 121.5340 },
  "捷運大安森林公園站(2號出口)": { lat: 25.0332, lng: 121.5348 },
  "捷運大安森林公園站(5號出口)": { lat: 25.0328, lng: 121.5358 },
  "捷運信義安和站(1號出口)": { lat: 25.0331, lng: 121.5518 },
  "捷運信義安和站(4號出口)": { lat: 25.0333, lng: 121.5535 },
  "捷運市政府站(1號出口)": { lat: 25.0410, lng: 121.5658 },
  "捷運市政府站(2號出口)": { lat: 25.0408, lng: 121.5668 },
  "捷運市政府站(3號出口)": { lat: 25.0409, lng: 121.5678 },
  "捷運忠孝敦化站(2號出口)": { lat: 25.0418, lng: 121.5508 },
  "捷運忠孝敦化站(7號出口)": { lat: 25.0414, lng: 121.5518 },
  "捷運忠孝復興站(2號出口)": { lat: 25.0418, lng: 121.5430 },
  "捷運忠孝復興站(5號出口)": { lat: 25.0414, lng: 121.5442 },
  "捷運板橋站(1號出口)": { lat: 25.0138, lng: 121.4628 },
  "捷運板橋站(3號出口)": { lat: 25.0135, lng: 121.4635 },
  "板橋車站": { lat: 25.0136, lng: 121.4632 },
  "捷運新埔站(1號出口)": { lat: 25.0248, lng: 121.4668 },
  "捷運新埔站(2號出口)": { lat: 25.0244, lng: 121.4674 },
  "捷運新埔站(4號出口)": { lat: 25.0246, lng: 121.4680 },
  "捷運頂溪站(1號出口)": { lat: 25.0130, lng: 121.5150 },
  "捷運頂溪站(2號出口)": { lat: 25.0126, lng: 121.5156 },
  "捷運永安市場站": { lat: 25.0030, lng: 121.5110 },
  "捷運西門站(3號出口)": { lat: 25.0425, lng: 121.5085 },
  "捷運西門站(6號出口)": { lat: 25.0420, lng: 121.5080 },
  "捷運中正紀念堂站(5號出口)": { lat: 25.0328, lng: 121.5188 },
  "捷運公館站(1號出口)": { lat: 25.0155, lng: 121.5340 },
  "捷運公館站(2號出口)": { lat: 25.0148, lng: 121.5345 },
  "捷運士林站(2號出口)": { lat: 25.0930, lng: 121.5265 },
  "捷運劍潭站(2號出口)": { lat: 25.0847, lng: 121.5248 },
  "捷運內湖站(1號出口)": { lat: 25.0840, lng: 121.5932 },
  "捷運港墘站(1號出口)": { lat: 25.0798, lng: 121.5750 },
  "捷運港墘站(2號出口)": { lat: 25.0792, lng: 121.5758 },
  "新北市政府(北門)": { lat: 25.0122, lng: 121.4652 },
  "新北市政府(東門)": { lat: 25.0118, lng: 121.4658 },
  "台北市政府(松高路)": { lat: 25.0385, lng: 121.5642 },
  "台北市政府(市府路)": { lat: 25.0375, lng: 121.5637 },
  "大安運動中心": { lat: 25.0215, lng: 121.5460 },
  "信義運動中心": { lat: 25.0345, lng: 121.5710 },
  "中正運動中心": { lat: 25.0385, lng: 121.5188 },
  "板橋體育場": { lat: 25.0145, lng: 121.4688 },
  "新莊體育場": { lat: 25.0388, lng: 121.4488 },
  "台灣大學(新生南路)": { lat: 25.0185, lng: 121.5348 },

  // User's 52 YouBike 2.0 Stations
  "光復南路22巷口": { lat: 25.0440, lng: 121.5575 },
  "YouBike微笑單車 2.0: 光復南路22巷口": { lat: 25.0440, lng: 121.5575 },
  "光復南部22巷口": { lat: 25.0440, lng: 121.5575 },
  "YouBike微笑單車 2.0: 光復南部22巷口": { lat: 25.0440, lng: 121.5575 },

  "復盛公園": { lat: 25.0465, lng: 121.5582 },
  "YouBike微笑單車 2.0: 復盛公園": { lat: 25.0465, lng: 121.5582 },

  "國土管理署": { lat: 25.0483, lng: 121.5458 },
  "YouBike微笑單車 2.0: 國土管理署": { lat: 25.0483, lng: 121.5458 },

  "敦化八德路口": { lat: 25.0490, lng: 121.5495 },
  "YouBike微笑單車 2.0: 敦化八德路口": { lat: 25.0490, lng: 121.5495 },

  "臺北市藝文推廣處": { lat: 25.0482, lng: 121.5522 },
  "YouBike微笑單車 2.0: 臺北市藝文推廣處": { lat: 25.0482, lng: 121.5522 },
  "臺市藝文推廣處": { lat: 25.0482, lng: 121.5522 },
  "YouBike微笑單車 2.0: 臺市藝文推廣處": { lat: 25.0482, lng: 121.5522 },
  "台北市藝文推廣處": { lat: 25.0482, lng: 121.5522 },
  "藝文推廣處": { lat: 25.0482, lng: 121.5522 },
  "YouBike微笑單車 2.0: 藝文推廣處": { lat: 25.0482, lng: 121.5522 },

  "光復北路11巷口": { lat: 25.0496, lng: 121.5583 },
  "YouBike微笑單車 2.0: 光復北路11巷口": { lat: 25.0496, lng: 121.5583 },

  "八德路四段652巷口": { lat: 25.0506, lng: 121.5762 },
  "YouBike微笑單車 2.0: 八德路四段652巷口": { lat: 25.0506, lng: 121.5762 },

  "臺北田徑場": { lat: 25.0498, lng: 121.5516 },
  "YouBike微笑單車 2.0: 臺北田徑場": { lat: 25.0498, lng: 121.5516 },
  "臺市田徑場": { lat: 25.0498, lng: 121.5516 },
  "YouBike微笑單車 2.0: 臺市田徑場": { lat: 25.0498, lng: 121.5516 },
  "台北田徑場": { lat: 25.0498, lng: 121.5516 },
  "臺北市田徑場": { lat: 25.0498, lng: 121.5516 },
  "田徑場": { lat: 25.0498, lng: 121.5516 },
  "YouBike微笑單車 2.0: 田徑場": { lat: 25.0498, lng: 121.5516 },

  "捷運松山站(4號出口)": { lat: 25.0498, lng: 121.5778 },
  "YouBike微笑單車 2.0: 捷運松山站(4號出口)": { lat: 25.0498, lng: 121.5778 },

  "塔悠八德路口": { lat: 25.0505, lng: 121.5742 },
  "YouBike微笑單車 2.0: 塔悠八德路口": { lat: 25.0505, lng: 121.5742 },

  "捷運松山站(2號出口)": { lat: 25.0501, lng: 121.5780 },
  "YouBike微笑單車 2.0: 捷運松山站(2號出口)": { lat: 25.0501, lng: 121.5780 },

  "中崙高中停車場": { lat: 25.0482, lng: 121.5605 },
  "YouBike微笑單車 2.0: 中崙高中停車場": { lat: 25.0482, lng: 121.5605 },

  "松山國小(東北側)": { lat: 25.0510, lng: 121.5788 },
  "YouBike微笑單車 2.0: 松山國小(東北側)": { lat: 25.0510, lng: 121.5788 },

  "南京光復路口": { lat: 25.0518, lng: 121.5578 },
  "YouBike微笑單車 2.0: 南京光復路口": { lat: 25.0518, lng: 121.5578 },

  "饒河疏散門(基四號疏散門)": { lat: 25.0528, lng: 121.5765 },
  "YouBike微笑單車 2.0: 饒河疏散門(基四號疏散門)": { lat: 25.0528, lng: 121.5765 },

  "南京東興路口": { lat: 25.0515, lng: 121.5645 },
  "YouBike微笑單車 2.0: 南京東興路口": { lat: 25.0515, lng: 121.5645 },

  "捷運小巨蛋站(3號出口)": { lat: 25.0520, lng: 121.5510 },
  "YouBike微笑單車 2.0: 捷運小巨蛋站(3號出口)": { lat: 25.0520, lng: 121.5510 },

  "南京東路三段338巷口": { lat: 25.0522, lng: 121.5458 },
  "YouBike微笑單車 2.0: 南京東路三段338巷口": { lat: 25.0522, lng: 121.5458 },

  "捷運南京復興站(5號出口)": { lat: 25.0525, lng: 121.5440 },
  "YouBike微笑單車 2.0: 捷運南京復興站(5號出口)": { lat: 25.0525, lng: 121.5440 },

  "寶清公園": { lat: 25.0545, lng: 121.5695 },
  "YouBike微笑單車 2.0: 寶清公園": { lat: 25.0545, lng: 121.5695 },

  "敦化南京路口(東北側)": { lat: 25.0521, lng: 121.5498 },
  "YouBike微笑單車 2.0: 敦化南京路口(東北側)": { lat: 25.0521, lng: 121.5498 },

  "捷運南京復興站(7號出口)": { lat: 25.0527, lng: 121.5435 },
  "YouBike微笑單車 2.0: 捷運南京復興站(7號出口)": { lat: 25.0527, lng: 121.5435 },

  "松山新城": { lat: 25.0548, lng: 121.5555 },
  "YouBike微笑單車 2.0: 松山新城": { lat: 25.0548, lng: 121.5555 },

  "敦化長春路口": { lat: 25.0540, lng: 121.5492 },
  "YouBike微笑單車 2.0: 敦化長春路口": { lat: 25.0540, lng: 121.5492 },

  "長壽公園": { lat: 25.0552, lng: 121.5515 },
  "YouBike微笑單車 2.0: 長壽公園": { lat: 25.0552, lng: 121.5515 },

  "健康新城": { lat: 25.0555, lng: 121.5578 },
  "YouBike微笑單車 2.0: 健康新城": { lat: 25.0555, lng: 121.5578 },

  "敦化北路155巷口": { lat: 25.0550, lng: 121.5488 },
  "YouBike微笑單車 2.0: 敦化北路155巷口": { lat: 25.0550, lng: 121.5488 },

  "健康公園": { lat: 25.0560, lng: 121.5620 },
  "YouBike微笑單車 2.0: 健康公園": { lat: 25.0560, lng: 121.5620 },

  "長春慶城街口": { lat: 25.0542, lng: 121.5452 },
  "YouBike微笑單車 2.0: 長春慶城街口": { lat: 25.0542, lng: 121.5452 },

  "龍城市場": { lat: 25.0558, lng: 121.5502 },
  "YouBike微笑單車 2.0: 龍城市場": { lat: 25.0558, lng: 121.5502 },

  "松基公園": { lat: 25.0565, lng: 121.5460 },
  "YouBike微笑單車 2.0: 松基公園": { lat: 25.0565, lng: 121.5460 },

  "鵬程公園": { lat: 25.0568, lng: 121.5652 },
  "YouBike微笑單車 2.0: 鵬程公園": { lat: 25.0568, lng: 121.5652 },

  "平安新城": { lat: 25.0575, lng: 121.5570 },
  "YouBike微笑單車 2.0: 平安新城": { lat: 25.0575, lng: 121.5570 },

  "西松高中(健康路325巷)": { lat: 25.0562, lng: 121.5668 },
  "YouBike微笑單車 2.0: 西松高中(健康路325巷)": { lat: 25.0562, lng: 121.5668 },

  "民生東路三段140巷口": { lat: 25.0580, lng: 121.5462 },
  "YouBike微笑單車 2.0: 民生東路三段140巷口": { lat: 25.0580, lng: 121.5462 },

  "敦化北慶城街口": { lat: 25.0558, lng: 121.5448 },
  "YouBike微笑單車 2.0: 敦化北慶城街口": { lat: 25.0558, lng: 121.5448 },

  "介壽國中": { lat: 25.0585, lng: 121.5580 },
  "YouBike微笑單車 2.0: 介壽國中": { lat: 25.0585, lng: 121.5580 },

  "新東延壽街口": { lat: 25.0590, lng: 121.5685 },
  "YouBike微笑單車 2.0: 新東延壽街口": { lat: 25.0590, lng: 121.5685 },

  "民生敦化路口": { lat: 25.0588, lng: 121.5490 },
  "YouBike微笑單車 2.0: 民生敦化路口": { lat: 25.0588, lng: 121.5490 },

  "民生東路四段97巷": { lat: 25.0585, lng: 121.5525 },
  "YouBike微笑單車 2.0: 民生東路四段97巷": { lat: 25.0585, lng: 121.5525 },

  "民生活動中心": { lat: 25.0595, lng: 121.5615 },
  "YouBike微笑單車 2.0: 民生活動中心": { lat: 25.0595, lng: 121.5615 },

  "民生東路五段177巷口": { lat: 25.0598, lng: 121.5660 },
  "YouBike微笑單車 2.0: 民生東路五段177巷口": { lat: 25.0598, lng: 121.5660 },

  "新東公園": { lat: 25.0605, lng: 121.5682 },
  "YouBike微笑單車 2.0: 新東公園": { lat: 25.0605, lng: 121.5682 },

  "民有號公園": { lat: 25.0602, lng: 121.5455 },
  "民有號公園(民有1號公園)": { lat: 25.0602, lng: 121.5455 },
  "YouBike微笑單車 2.0: 民有號公園(民有1號公園)": { lat: 25.0602, lng: 121.5455 },
  "民有一號公園": { lat: 25.0602, lng: 121.5455 },
  "YouBike微笑單車 2.0: 民有一號公園": { lat: 25.0602, lng: 121.5455 },
  "民有1號公園": { lat: 25.0602, lng: 121.5455 },
  "YouBike微笑單車 2.0: 民有1號公園": { lat: 25.0602, lng: 121.5455 },

  "敦北公園": { lat: 25.0610, lng: 121.5492 },
  "YouBike微笑單車 2.0: 敦北公園": { lat: 25.0610, lng: 121.5492 },
  "敦化公園": { lat: 25.0610, lng: 121.5492 },
  "YouBike微笑單車 2.0: 敦化公園": { lat: 25.0610, lng: 121.5492 },

  "新東街51巷口": { lat: 25.0612, lng: 121.5688 },
  "YouBike微笑單車 2.0: 新東街51巷口": { lat: 25.0612, lng: 121.5688 },

  "民權敦化路口(西北側)": { lat: 25.0620, lng: 121.5488 },
  "YouBike微笑單車 2.0: 民權敦化路口(西北側)": { lat: 25.0620, lng: 121.5488 },

  "民權運動公園(北側)": { lat: 25.0635, lng: 121.5562 },
  "YouBike微笑單車 2.0: 民權運動公園(北側)": { lat: 25.0635, lng: 121.5562 },

  "民權運動公園": { lat: 25.0628, lng: 121.5560 },
  "YouBike微笑單車 2.0: 民權運動公園": { lat: 25.0628, lng: 121.5560 },

  "民權東路三段175巷口": { lat: 25.0618, lng: 121.5468 },
  "YouBike微笑單車 2.0: 民權東路三段175巷口": { lat: 25.0618, lng: 121.5468 },

  "三民國小(撫遠街)": { lat: 25.0625, lng: 121.5680 },
  "YouBike微笑單車 2.0: 三民國小(撫遠街)": { lat: 25.0625, lng: 121.5680 },

  "塔悠疏散門": { lat: 25.0638, lng: 121.5720 },
  "YouBike微笑單車 2.0: 塔悠疏散門": { lat: 25.0638, lng: 121.5720 },

  "撫遠街403巷": { lat: 25.0645, lng: 121.5710 },
  "YouBike微笑單車 2.0: 撫遠街403巷": { lat: 25.0645, lng: 121.5710 },
};

// Comprehensive Geographic Anchor Database (MRT Stations, Districts, Major Roads & Landmarks)
// Comprehensive Geographic Anchor Database (MRT Stations across Greater Taipei, Districts, Major Roads & Landmarks)
const GEO_ANCHORS: Record<string, { lat: number; lng: number }> = {
  // --- Bannan Line (Blue Line) MRT ---
  "頂埔": { lat: 24.9595, lng: 121.4190 },
  "永寧": { lat: 24.9668, lng: 121.4360 },
  "海山": { lat: 24.9855, lng: 121.4485 },
  "亞東醫院": { lat: 24.9988, lng: 121.4525 },
  "府中": { lat: 25.0088, lng: 121.4593 },
  "板橋": { lat: 25.0135, lng: 121.4632 },
  "新埔": { lat: 25.0246, lng: 121.4674 },
  "江子翠": { lat: 25.0302, lng: 121.4705 },
  "龍山寺": { lat: 25.0354, lng: 121.4998 },
  "西門": { lat: 25.0422, lng: 121.5083 },
  "台北車站": { lat: 25.0478, lng: 121.5171 },
  "善導寺": { lat: 25.0448, lng: 121.5232 },
  "忠孝新生": { lat: 25.0423, lng: 121.5330 },
  "忠孝復興": { lat: 25.0416, lng: 121.5436 },
  "忠孝敦化": { lat: 25.0416, lng: 121.5512 },
  "國父紀念館": { lat: 25.0413, lng: 121.5577 },
  "市政府": { lat: 25.0408, lng: 121.5668 },
  "永春": { lat: 25.0409, lng: 121.5755 },
  "後山埤": { lat: 25.0452, lng: 121.5830 },
  "昆陽": { lat: 25.0503, lng: 121.5932 },
  "南港": { lat: 25.0553, lng: 121.6068 },
  "南港展覽館": { lat: 25.0558, lng: 121.6175 },

  // --- Tamsui-Xinyi Line (Red Line) MRT ---
  "淡水": { lat: 25.1687, lng: 121.4443 },
  "紅樹林": { lat: 25.1540, lng: 121.4590 },
  "竹圍": { lat: 25.1368, lng: 121.4595 },
  "關渡": { lat: 25.1245, lng: 121.4670 },
  "北投": { lat: 25.1318, lng: 121.4986 },
  "奇岩": { lat: 25.1255, lng: 121.5008 },
  "唭哩岸": { lat: 25.1208, lng: 121.5065 },
  "石牌": { lat: 25.1147, lng: 121.5152 },
  "明德": { lat: 25.1098, lng: 121.5188 },
  "芝山": { lat: 25.1030, lng: 121.5225 },
  "士林": { lat: 25.0930, lng: 121.5265 },
  "劍潭": { lat: 25.0847, lng: 121.5248 },
  "圓山": { lat: 25.0718, lng: 121.5201 },
  "民權西路": { lat: 25.0628, lng: 121.5193 },
  "雙連": { lat: 25.0578, lng: 121.5204 },
  "中山": { lat: 25.0528, lng: 121.5204 },
  "台大醫院": { lat: 25.0412, lng: 121.5160 },
  "中正紀念堂": { lat: 25.0328, lng: 121.5188 },
  "東門": { lat: 25.0338, lng: 121.5286 },
  "大安森林公園": { lat: 25.0330, lng: 121.5348 },
  "大安": { lat: 25.0329, lng: 121.5435 },
  "信義安和": { lat: 25.0332, lng: 121.5530 },
  "台北101": { lat: 25.0336, lng: 121.5648 },
  "象山": { lat: 25.0328, lng: 121.5710 },

  // --- Songshan-Xindian Line (Green Line) MRT ---
  "松山": { lat: 25.0500, lng: 121.5778 },
  "南京三民": { lat: 25.0516, lng: 121.5608 },
  "小巨蛋": { lat: 25.0519, lng: 121.5521 },
  "南京復興": { lat: 25.0525, lng: 121.5440 },
  "松江南京": { lat: 25.0518, lng: 121.5332 },
  "北門": { lat: 25.0490, lng: 121.5115 },
  "小南門": { lat: 25.0358, lng: 121.5098 },
  "古亭": { lat: 25.0272, lng: 121.5225 },
  "台電大樓": { lat: 25.0205, lng: 121.5288 },
  "公館": { lat: 25.0152, lng: 121.5342 },
  "萬隆": { lat: 25.0018, lng: 121.5398 },
  "景美": { lat: 24.9932, lng: 121.5408 },
  "大坪林": { lat: 24.9830, lng: 121.5415 },
  "七張": { lat: 24.9752, lng: 121.5432 },
  "新店區公所": { lat: 24.9678, lng: 121.5412 },
  "新店": { lat: 24.9578, lng: 121.5378 },

  // --- Zhonghe-Xinlu Line (Orange Line) MRT ---
  "蘆洲": { lat: 25.0918, lng: 121.4645 },
  "三民高中": { lat: 25.0880, lng: 121.4735 },
  "徐匯中學": { lat: 25.0810, lng: 121.4795 },
  "三和國中": { lat: 25.0768, lng: 121.4868 },
  "三重國小": { lat: 25.0702, lng: 121.4965 },
  "迴龍": { lat: 25.0222, lng: 121.4118 },
  "丹鳳": { lat: 25.0288, lng: 121.4228 },
  "輔大": { lat: 25.0330, lng: 121.4358 },
  "新莊": { lat: 25.0360, lng: 121.4518 },
  "頭前庄": { lat: 25.0388, lng: 121.4608 },
  "先嗇宮": { lat: 25.0468, lng: 121.4728 },
  "三重": { lat: 25.0558, lng: 121.4842 },
  "菜寮": { lat: 25.0603, lng: 121.4925 },
  "台北橋": { lat: 25.0632, lng: 121.5002 },
  "大橋頭": { lat: 25.0633, lng: 121.5132 },
  "中山國小": { lat: 25.0628, lng: 121.5262 },
  "行天宮": { lat: 25.0598, lng: 121.5332 },
  "頂溪": { lat: 25.0128, lng: 121.5153 },
  "永安市場": { lat: 25.0030, lng: 121.5110 },
  "景安": { lat: 24.9939, lng: 121.5048 },
  "南勢角": { lat: 24.9898, lng: 121.5090 },

  // --- Wenhu Line (Brown Line) MRT ---
  "動物園": { lat: 24.9984, lng: 121.5794 },
  "木柵": { lat: 24.9982, lng: 121.5735 },
  "萬芳醫院": { lat: 24.9992, lng: 121.5580 },
  "辛亥": { lat: 25.0055, lng: 121.5572 },
  "麟光": { lat: 25.0185, lng: 121.5592 },
  "六張犁": { lat: 25.0238, lng: 121.5528 },
  "科技大樓": { lat: 25.0260, lng: 121.5436 },
  "中山國中": { lat: 25.0608, lng: 121.5442 },
  "松山機場": { lat: 25.0630, lng: 121.5518 },
  "大直": { lat: 25.0798, lng: 121.5468 },
  "劍南路": { lat: 25.0848, lng: 121.5558 },
  "西湖": { lat: 25.0822, lng: 121.5672 },
  "港墘": { lat: 25.0794, lng: 121.5755 },
  "文德": { lat: 25.0788, lng: 121.5845 },
  "內湖": { lat: 25.0838, lng: 121.5935 },
  "大湖公園": { lat: 25.0848, lng: 121.6025 },
  "葫洲": { lat: 25.0728, lng: 121.6075 },
  "東湖": { lat: 25.0688, lng: 121.6115 },
  "南港軟體園區": { lat: 25.0598, lng: 121.6158 },

  // --- Major Universities & Schools ---
  "台灣大學": { lat: 25.0175, lng: 121.5398 },
  "台大": { lat: 25.0175, lng: 121.5398 },
  "師範大學": { lat: 25.0262, lng: 121.5282 },
  "政治大學": { lat: 24.9875, lng: 121.5762 },
  "台灣科技大學": { lat: 25.0135, lng: 121.5415 },
  "台北科技大學": { lat: 25.0435, lng: 121.5348 },
  "東吳大學": { lat: 25.0938, lng: 121.5460 },
  "陽明交通大學": { lat: 25.1195, lng: 121.5148 },
  "實踐大學": { lat: 25.0835, lng: 121.5468 },
  "輔仁大學": { lat: 25.0358, lng: 121.4325 },

  // --- Major Landmarks, Cultural & Sports Centers ---
  "藝文推廣": { lat: 25.0482, lng: 121.5522 },
  "社教館": { lat: 25.0482, lng: 121.5522 },
  "台北田徑場": { lat: 25.0498, lng: 121.5516 },
  "田徑場": { lat: 25.0498, lng: 121.5516 },
  "國土管理署": { lat: 25.0485, lng: 121.5458 },
  "營建署": { lat: 25.0485, lng: 121.5458 },
  "華山文創": { lat: 25.0442, lng: 121.5292 },
  "松山文創": { lat: 25.0438, lng: 121.5606 },
  "饒河夜市": { lat: 25.0508, lng: 121.5760 },
  "士林夜市": { lat: 25.0888, lng: 121.5245 },
  "寧夏夜市": { lat: 25.0568, lng: 121.5155 },
  "臨江街夜市": { lat: 25.0308, lng: 121.5545 },
  "師大夜市": { lat: 25.0248, lng: 121.5292 },
  "樂華夜市": { lat: 25.0068, lng: 121.5098 },

  // --- Administrative Districts (Taipei City 12 Districts & New Taipei) ---
  "松山區": { lat: 25.0580, lng: 121.5580 },
  "信義區": { lat: 25.0330, lng: 121.5680 },
  "大安區": { lat: 25.0268, lng: 121.5438 },
  "中山區": { lat: 25.0640, lng: 121.5330 },
  "中正區": { lat: 25.0320, lng: 121.5180 },
  "大同區": { lat: 25.0630, lng: 121.5140 },
  "萬華區": { lat: 25.0310, lng: 121.4980 },
  "文山區": { lat: 24.9880, lng: 121.5700 },
  "南港區": { lat: 25.0540, lng: 121.6070 },
  "內湖區": { lat: 25.0830, lng: 121.5920 },
  "士林區": { lat: 25.0930, lng: 121.5250 },
  "北投區": { lat: 25.1320, lng: 121.4980 },
  "板橋區": { lat: 25.0120, lng: 121.4650 },
  "新莊區": { lat: 25.0360, lng: 121.4500 },
  "蘆洲區": { lat: 25.0850, lng: 121.4700 },
  "三重區": { lat: 25.0610, lng: 121.4900 },
  "永和區": { lat: 25.0080, lng: 121.5150 },
  "中和區": { lat: 24.9980, lng: 121.4980 },
  "新店區": { lat: 24.9680, lng: 121.5420 },
  "土城區": { lat: 24.9720, lng: 121.4440 },
  "汐止區": { lat: 25.0660, lng: 121.6600 },

  // --- Major Avenues & Roads ---
  "忠孝東路一段": { lat: 25.0448, lng: 121.5250 },
  "忠孝東路二段": { lat: 25.0438, lng: 121.5310 },
  "忠孝東路三段": { lat: 25.0422, lng: 121.5400 },
  "忠孝東路四段": { lat: 25.0416, lng: 121.5520 },
  "忠孝東路五段": { lat: 25.0408, lng: 121.5710 },
  "忠孝東路": { lat: 25.0418, lng: 121.5540 },
  "忠孝西路": { lat: 25.0468, lng: 121.5140 },
  "仁愛路": { lat: 25.0380, lng: 121.5460 },
  "信義路": { lat: 25.0335, lng: 121.5500 },
  "和平東路": { lat: 25.0255, lng: 121.5440 },
  "和平西路": { lat: 25.0285, lng: 121.5080 },
  "南京東路": { lat: 25.0518, lng: 121.5540 },
  "南京西路": { lat: 25.0528, lng: 121.5180 },
  "民生東路": { lat: 25.0588, lng: 121.5580 },
  "民生西路": { lat: 25.0578, lng: 121.5140 },
  "民權東路": { lat: 25.0628, lng: 121.5540 },
  "敦化南路": { lat: 25.0350, lng: 121.5490 },
  "敦化北路": { lat: 25.0550, lng: 121.5490 },
  "復興南路": { lat: 25.0350, lng: 121.5438 },
  "復興北路": { lat: 25.0550, lng: 121.5438 },
  "光復南路": { lat: 25.0442, lng: 121.5574 },
  "光復北路": { lat: 25.0520, lng: 121.5580 },
  "建國南路": { lat: 25.0340, lng: 121.5380 },
  "建國北路": { lat: 25.0550, lng: 121.5380 },
  "新生南路": { lat: 25.0330, lng: 121.5330 },
  "新生北路": { lat: 25.0580, lng: 121.5280 },
  "羅斯福路": { lat: 25.0180, lng: 121.5310 },
  "中山北路": { lat: 25.0680, lng: 121.5230 },
  "中山南路": { lat: 25.0410, lng: 121.5190 },
  "八德路": { lat: 25.0488, lng: 121.5580 },
  "市民大道": { lat: 25.0450, lng: 121.5450 },
  "承德路": { lat: 25.0650, lng: 121.5180 },
  "延平北路": { lat: 25.0680, lng: 121.5110 },
  "基隆路": { lat: 25.0310, lng: 121.5580 },
  "林森北路": { lat: 25.0580, lng: 121.5250 },
  "重慶南路": { lat: 25.0380, lng: 121.5140 },
  "重慶北路": { lat: 25.0620, lng: 121.5140 },
  "文化路": { lat: 25.0180, lng: 121.4680 },
  "中平路": { lat: 25.0520, lng: 121.4460 },
  "仁愛街": { lat: 25.0860, lng: 121.4720 },
  "五權路": { lat: 25.0640, lng: 121.4560 },
  "港墘路": { lat: 25.0770, lng: 121.5750 },
  "成功路": { lat: 25.0780, lng: 121.5900 },
  "北寧路": { lat: 25.0495, lng: 121.5530 },
  "延吉街": { lat: 25.0430, lng: 121.5550 },
  "健康路": { lat: 25.0538, lng: 121.5610 },
  "新東街": { lat: 25.0608, lng: 121.5680 },
  "撫遠街": { lat: 25.0630, lng: 121.5700 },
  "塔悠路": { lat: 25.0610, lng: 121.5720 },
  "東興路": { lat: 25.0488, lng: 121.5668 },
  "三民路": { lat: 25.0580, lng: 121.5630 },
  "寶清街": { lat: 25.0515, lng: 121.5680 },
};

// Sort anchor keys by length descending so longer/more specific names match first
const SORTED_ANCHOR_KEYS = Object.keys(GEO_ANCHORS).sort((a, b) => b.length - a.length);

/**
 * Apply deterministic spatial dispersion around a base coordinate
 * Ensures multiple unknown/new stations around the same anchor NEVER stack on top of each other
 */
function applySpatialDispersion(
  baseLat: number,
  baseLng: number,
  seedName: string,
  maxRadiusMeters: number = 180
): { lat: number; lng: number } {
  let hash = 0;
  for (let i = 0; i < seedName.length; i++) {
    hash = (hash << 5) - hash + seedName.charCodeAt(i);
    hash |= 0;
  }
  // Angle: 0 to 360 degrees
  const angle = ((Math.abs(hash) % 360) * Math.PI) / 180;
  // Distance radius: 30 to maxRadiusMeters meters
  const radiusMeters = 30 + (Math.abs(hash >> 3) % (maxRadiusMeters - 30));
  // 1 degree lat ≈ 111,000 m; 1 degree lng ≈ 101,000 m in Taipei
  const latOffset = (Math.cos(angle) * radiusMeters) / 111000;
  const lngOffset = (Math.sin(angle) * radiusMeters) / 101000;

  return {
    lat: Number((baseLat + latOffset).toFixed(5)),
    lng: Number((baseLng + lngOffset).toFixed(5)),
  };
}

/**
 * Helper function to resolve coordinates for a station or location name
 * Returns { lat, lng, isExact: boolean } so that non-exact coordinates can be refined by live geocoding
 */
export function getStationCoords(name: string): { lat: number; lng: number; isExact: boolean } {
  const trimmed = name.trim();
  if (TAIPEI_COORDINATES[trimmed]) {
    return { ...TAIPEI_COORDINATES[trimmed], isExact: true };
  }

  // Strip prefix "YouBike微笑單車 2.0: " or "1.0: " if present
  const cleanName = trimmed.replace(/^YouBike微笑單車\s*[12]\.0:\s*/i, "").trim();
  if (TAIPEI_COORDINATES[cleanName]) {
    return { ...TAIPEI_COORDINATES[cleanName], isExact: true };
  }

  // Smart normalized match for variations (e.g. 臺市 vs 臺北市, 南部 vs 南路, 一號 vs 1號)
  const normalize = (s: string) =>
    s
      .replace(/^YouBike微笑單車\s*[12]\.0:\s*/i, "")
      .replace(/臺/g, "台")
      .replace(/台北市|北市|台市|台北/g, "")
      .replace(/新北市|新北/g, "")
      .replace(/一號/g, "1號")
      .replace(/南部/g, "南路")
      .replace(/敦北公園/g, "敦化公園")
      .replace(/[()\s-]/g, "")
      .trim();

  const normTarget = normalize(trimmed);
  if (normTarget) {
    // 1st pass: Exact normalized equality in TAIPEI_COORDINATES
    for (const [key, value] of Object.entries(TAIPEI_COORDINATES)) {
      const normKey = normalize(key);
      if (normKey && normKey === normTarget) {
        return { ...value, isExact: true };
      }
    }
    // 2nd pass: Substring matching in TAIPEI_COORDINATES (require >= 3 chars to prevent short ambiguous matches)
    if (normTarget.length >= 3) {
      for (const [key, value] of Object.entries(TAIPEI_COORDINATES)) {
        const normKey = normalize(key);
        if (normKey && normKey.length >= 3 && (normKey.includes(normTarget) || normTarget.includes(normKey))) {
          const dispersed = applySpatialDispersion(value.lat, value.lng, cleanName, 40);
          return { ...dispersed, isExact: false };
        }
      }
    }
  }

  // Intersection Averaging: check if station name contains two roads (e.g., 忠孝東路/光復南路口)
  if (cleanName.includes("/") || cleanName.includes("與") || cleanName.includes("和")) {
    const parts = cleanName.split(/[/與和_]/).map((p) => p.trim());
    const matchedCoords: { lat: number; lng: number }[] = [];
    for (const part of parts) {
      for (const anchorKey of SORTED_ANCHOR_KEYS) {
        if (part.includes(anchorKey)) {
          matchedCoords.push(GEO_ANCHORS[anchorKey]);
          break;
        }
      }
    }
    if (matchedCoords.length >= 2) {
      const avgLat = matchedCoords.reduce((sum, c) => sum + c.lat, 0) / matchedCoords.length;
      const avgLng = matchedCoords.reduce((sum, c) => sum + c.lng, 0) / matchedCoords.length;
      const dispersed = applySpatialDispersion(avgLat, avgLng, cleanName, 30);
      return { ...dispersed, isExact: false };
    }
  }

  // Check Comprehensive Geographic Anchor Database (MRT stations, landmarks, districts, roads)
  // Sorted by length descending so long specific names (e.g., 大安森林公園) match before short ones (e.g., 大安)
  for (const anchorKey of SORTED_ANCHOR_KEYS) {
    if (cleanName.includes(anchorKey) || (normTarget.length >= 2 && normTarget.includes(normalize(anchorKey)))) {
      const baseCoords = GEO_ANCHORS[anchorKey];
      const dispersed = applySpatialDispersion(baseCoords.lat, baseCoords.lng, cleanName, 120);
      return { ...dispersed, isExact: false };
    }
  }

  // District-aware fallback: check if any Taipei/New Taipei district is mentioned
  const DISTRICT_CENTERS: Record<string, { lat: number; lng: number }> = {
    "板橋": { lat: 25.0120, lng: 121.4650 },
    "新莊": { lat: 25.0360, lng: 121.4500 },
    "三重": { lat: 25.0610, lng: 121.4900 },
    "蘆洲": { lat: 25.0850, lng: 121.4700 },
    "中和": { lat: 24.9980, lng: 121.4980 },
    "永和": { lat: 25.0080, lng: 121.5150 },
    "新店": { lat: 24.9680, lng: 121.5420 },
    "土城": { lat: 24.9720, lng: 121.4440 },
    "汐止": { lat: 25.0660, lng: 121.6600 },
    "大安": { lat: 25.0268, lng: 121.5438 },
    "信義": { lat: 25.0330, lng: 121.5680 },
    "松山": { lat: 25.0580, lng: 121.5580 },
    "中山": { lat: 25.0640, lng: 121.5330 },
    "中正": { lat: 25.0320, lng: 121.5180 },
    "大同": { lat: 25.0630, lng: 121.5140 },
    "萬華": { lat: 25.0310, lng: 121.4980 },
    "文山": { lat: 24.9880, lng: 121.5700 },
    "南港": { lat: 25.0540, lng: 121.6070 },
    "內湖": { lat: 25.0830, lng: 121.5920 },
    "士林": { lat: 25.0930, lng: 121.5250 },
    "北投": { lat: 25.1320, lng: 121.4980 },
  };

  for (const [district, coords] of Object.entries(DISTRICT_CENTERS)) {
    if (cleanName.includes(district)) {
      const dispersed = applySpatialDispersion(coords.lat, coords.lng, cleanName, 250);
      return { ...dispersed, isExact: false };
    }
  }

  // Default fallback to Taipei City Center (lat: 25.0450, lng: 121.5400)
  // Mark isExact: false so Live OpenStreetMap Nominatim Geocoding will automatically fetch its real coordinate
  const dispersed = applySpatialDispersion(25.0450, 121.5400, cleanName, 300);
  return { ...dispersed, isExact: false };
}


