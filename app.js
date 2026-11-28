/**
 * 8 BILLION STORIES — ONE WORLD, MANY HANDS (Standalone app.js Bundle)
 * Includes: 3D Pixel Earth Intro, Pixel World Map, 10 Distinct Pixel Characters,
 * Visual Novel Story Engine, MY ACTION Quest Board & MY JOURNEY Scrapbook.
 */

/* ==================== js\data\countries.js ==================== */
/**
 * 8 BILLION STORIES — World Geography & Country Registry
 * Designed for easy future expansion beyond the 4 MVP countries.
 */
(function (global) {
  const EBS = (global.EBS = global.EBS || {});

  // Simplified geographic continent/island polygons in [lon, lat] pairs
  // Used to rasterize a recognizable 16-bit pixel-art world map.
  EBS.WORLD_LANDMASSES = [
    {
      name: 'North America',
      biome: 'temperate',
      points: [
        [-168, 65], [-160, 71], [-136, 69], [-125, 71], [-110, 72], [-95, 70],
        [-82, 63], [-76, 62], [-64, 60], [-55, 52], [-61, 46], [-70, 42],
        [-76, 35], [-81, 25], [-83, 30], [-89, 30], [-97, 26], [-96, 19],
        [-87, 21], [-88, 16], [-83, 14], [-83, 9], [-78, 8], [-80, 10],
        [-85, 11], [-92, 15], [-105, 20], [-110, 24], [-114, 31], [-117, 33],
        [-123, 38], [-124, 48], [-131, 55], [-141, 60], [-152, 60], [-162, 55],
        [-166, 60]
      ]
    },
    {
      name: 'Greenland',
      biome: 'tundra',
      points: [
        [-54, 60], [-43, 60], [-36, 66], [-21, 71], [-18, 78], [-28, 82],
        [-50, 82], [-68, 77], [-58, 70], [-52, 65]
      ]
    },
    {
      name: 'South America',
      biome: 'lush',
      points: [
        [-78, 9], [-72, 12], [-62, 10], [-51, 2], [-49, 0], [-41, -3],
        [-35, -6], [-38, -13], [-40, -21], [-48, -26], [-53, -34], [-58, -38],
        [-65, -43], [-68, -52], [-73, -54], [-75, -47], [-72, -36], [-71, -24],
        [-70, -18], [-77, -12], [-81, -5], [-79, 2]
      ]
    },
    {
      name: 'Europe',
      biome: 'temperate',
      points: [
        [-9, 37], [-9, 43], [-2, 43], [-4, 48], [2, 51], [8, 54], [8, 58],
        [5, 61], [12, 66], [20, 70], [29, 71], [42, 68], [56, 68], [58, 55],
        [48, 46], [39, 45], [30, 46], [28, 41], [24, 38], [22, 37], [19, 40],
        [18, 40], [15, 38], [12, 42], [9, 44], [4, 43], [0, 39], [-5, 36]
      ]
    },
    {
      name: 'UK & Ireland',
      biome: 'temperate',
      points: [[-6, 50], [1, 51], [0, 55], [-3, 58], [-6, 57], [-5, 53]]
    },
    {
      name: 'Africa',
      biome: 'savanna',
      points: [
        [-6, 36], [10, 37], [12, 33], [22, 33], [32, 31], [35, 26], [42, 13],
        [51, 12], [49, 4], [41, -2], [40, -11], [35, -20], [33, -26], [27, -33],
        [18, -34], [15, -26], [12, -16], [12, -6], [9, 4], [2, 6], [-8, 5],
        [-16, 12], [-17, 15], [-16, 22], [-10, 30]
      ]
    },
    {
      name: 'Madagascar',
      biome: 'lush',
      points: [[44, -25], [47, -25], [50, -14], [48, -12], [44, -18]]
    },
    {
      name: 'Asia',
      biome: 'temperate',
      points: [
        [28, 41], [36, 37], [35, 32], [35, 28], [44, 13], [54, 17], [59, 22],
        [56, 26], [49, 30], [56, 26], [62, 25], [68, 24], [73, 18], [77, 8],
        [81, 14], [87, 21], [92, 21], [97, 16], [100, 13], [103, 2], [104, 10],
        [109, 13], [108, 20], [116, 23], [121, 26], [122, 31], [119, 35],
        [122, 37], [118, 39], [124, 40], [126, 35], [129, 35], [129, 39],
        [135, 44], [141, 52], [139, 57], [152, 60], [162, 60], [175, 66],
        [170, 69], [140, 72], [105, 75], [78, 72], [60, 68], [58, 55],
        [48, 46], [40, 42]
      ]
    },
    {
      name: 'Japan',
      biome: 'lush',
      points: [[130, 32], [134, 34], [139, 36], [141, 41], [145, 44], [141, 45], [138, 39], [132, 34]]
    },
    {
      name: 'Sumatra & Java',
      biome: 'lush',
      points: [[96, 5], [104, -3], [114, -8], [106, -7], [99, 1]]
    },
    {
      name: 'Borneo',
      biome: 'lush',
      points: [[109, 1], [116, 6], [118, 2], [116, -3], [110, -2]]
    },
    {
      name: 'Philippines',
      biome: 'lush',
      points: [[120, 18], [123, 14], [126, 8], [122, 7], [120, 14]]
    },
    {
      name: 'Australia',
      biome: 'arid',
      points: [
        [114, -22], [122, -17], [130, -12], [136, -12], [142, -11], [146, -18],
        [153, -26], [151, -34], [147, -38], [139, -36], [131, -32], [121, -34],
        [115, -34], [113, -27]
      ]
    },
    {
      name: 'New Zealand',
      biome: 'lush',
      points: [[167, -46], [172, -42], [178, -37], [174, -36], [170, -42]]
    }
  ];

  // 4 MVP Playable Countries (extensible registry)
  EBS.COUNTRIES = {
    KR: {
      id: 'KR',
      nameKo: '대한민국',
      nameEn: 'SOUTH KOREA',
      flag: '🇰🇷',
      continent: '동아시아',
      lon: 127.8,
      lat: 36.2,
      playable: true,
      sceneTheme: 'eastAsia',
      summary: '초고속 디지털 도시와 전통 마을, 바다가 공존하는 나라. 청년 주거·일상 돌봄부터 활기찬 동네 공동체까지 다양한 삶을 만납니다.',
      primaryIssues: ['housing_work', 'education', 'climate'],
      culturalNotes: '아파트 단지와 골목 상권, 대중교통 중심 출퇴근, 학업·취업 문화, 고령화와 1인 가구 증가, 사계절 기후 변화 등 현대 한국의 입체적 일상을 반영합니다.',
      polygon: [[126.1, 38.2], [128.8, 38.4], [129.5, 35.4], [127.8, 34.5], [126.2, 34.8]]
    },
    KE: {
      id: 'KE',
      nameKo: '케냐',
      nameEn: 'KENYA',
      flag: '🇰🇪',
      continent: '동아프리카',
      lon: 37.9,
      lat: 0.4,
      playable: true,
      sceneTheme: 'eastAfrica',
      summary: '동아프리카의 혁신 허브 나이로비와 광활한 리프트밸리·해안 도시가 어우러진 나라. 공동체와 교육, 물과 기후의 이야기를 탐험합니다.',
      primaryIssues: ['water', 'education', 'climate'],
      culturalNotes: '나이로비의 활기찬 테크·마타투(버스) 일상, 모바일 금융(M-Pesa), 차·커피 농장 공동체, 지역에 따른 건기·우기 물 접근성과 학교 통학 환경을 균형 있게 반영합니다.',
      polygon: [[34.2, 4.5], [39.5, 4.2], [41.7, 2.0], [41.4, -1.6], [39.2, -4.5], [37.5, -3.2], [34.0, -1.0]]
    },
    PE: {
      id: 'PE',
      nameKo: '페루',
      nameEn: 'PERU',
      flag: '🇵🇪',
      continent: '남아메리카',
      lon: -75.0,
      lat: -9.8,
      playable: true,
      sceneTheme: 'andes',
      summary: '태평양 연안의 대도시 리마부터 안데스 고산 마을, 아마존 분지까지 다채로운 지형과 원주민·현대 문화가 숨 쉬는 나라입니다.',
      primaryIssues: ['education', 'healthcare', 'climate'],
      culturalNotes: '리마의 해안 시장·미식 문화, 쿠스코·고산지대의 직조 공예와 다언어(스페인어·케추아어) 교육 환경, 빙하 후퇴와 원거리 의료 접근성 등을 균형 있게 반영합니다.',
      polygon: [[-81.2, -4.2], [-75.5, -0.3], [-70.2, -4.2], [-68.8, -12.5], [-70.5, -18.2], [-77.2, -12.2], [-80.5, -7.5]]
    },
    BD: {
      id: 'BD',
      nameKo: '방글라데시',
      nameEn: 'BANGLADESH',
      flag: '🇧🇩',
      continent: '남아시아',
      lon: 90.3,
      lat: 23.8,
      playable: true,
      sceneTheme: 'southAsia',
      summary: '거대한 갠지스-브라마푸트라 삼각주의 강들과 활기찬 다카의 거리, 공동체 중심의 기후 회복력이 공존하는 나라입니다.',
      primaryIssues: ['climate', 'water', 'education'],
      culturalNotes: '다카의 대학가와 릭샤·의류·디지털 산업, 강변 마을의 계절성 몬순 적응, 이동식 보트 학교와 빗물 저장 기술 등 살아 움직이는 공동체의 지혜를 반영합니다.',
      polygon: [[88.2, 26.5], [90.8, 26.2], [92.5, 24.8], [92.3, 21.0], [90.2, 21.8], [88.9, 22.0]]
    }
  };

  // Non-MVP World Regions for interactive hover discovery & future roadmap
  EBS.WORLD_PREVIEW_PINS = [
    { id: 'US', nameKo: '미국', nameEn: 'USA', flag: '🇺🇸', lon: -99, lat: 39, continent: '북아메리카' },
    { id: 'BR', nameKo: '브라질', nameEn: 'BRAZIL', flag: '🇧🇷', lon: -51, lat: -11, continent: '남아메리카' },
    { id: 'DE', nameKo: '독일', nameEn: 'GERMANY', flag: '🇩🇪', lon: 10.4, lat: 51.1, continent: '유럽' },
    { id: 'EG', nameKo: '이집트', nameEn: 'EGYPT', flag: '🇪🇬', lon: 30.8, lat: 26.8, continent: '북아프리카' },
    { id: 'IN', nameKo: '인도', nameEn: 'INDIA', flag: '🇮🇳', lon: 78.9, lat: 21.5, continent: '남아시아' },
    { id: 'JP', nameKo: '일본', nameEn: 'JAPAN', flag: '🇯🇵', lon: 138.2, lat: 36.2, continent: '동아시아' },
    { id: 'AU', nameKo: '호주', nameEn: 'AUSTRALIA', flag: '🇦🇺', lon: 133.7, lat: -25.2, continent: '오세아니아' }
  ];

  EBS.getPlayableCountries = function () {
    return Object.values(EBS.COUNTRIES).filter((c) => c.playable);
  };
})(window);


/* ==================== js\components\pixelTraveler.js ==================== */
/**
 * 8 BILLION STORIES — Reusable Pixel Art Main Character Component
 * "작은 여행자" (Little Traveler)
 *
 * Design rules:
 * - Cute, rounded 2~3 head-tall gender-neutral hooded traveler (16x20 native pixel grid)
 * - No gender-specific cues (no eyelashes, skirts, beards, or gendered hairstyles)
 * - Consistent colors across all scenes: Sage Green hood/cloak, Cream trim, Warm Brown backpack, Navy trousers
 * - Animations: 'look', 'walk', 'admire', 'wave', 'ready'
 * - Reusable in Intro, Country Exploration, or Ending canvases via EBS.PixelTraveler.draw(...)
 */
(function (global) {
  const EBS = (global.EBS = global.EBS || {});

  const COLORS = {
    outline: '#25364A',
    hoodMain: '#8DAA91',
    hoodLight: '#A8C4AC',
    hoodShadow: '#6A876F',
    cream: '#F3E8D2',
    creamShadow: '#DECDB0',
    skin: '#F3DFC6',
    hair: '#32455A',
    packMain: '#9B634B',
    packLight: '#D68D75',
    packDark: '#6E4231',
    buckle: '#E8C98C',
    boots: '#6E4231',
    pants: '#25364A',
    spark: '#E8C98C'
  };

  EBS.PixelTraveler = {
    COLORS,

    /**
     * Draws the gender-neutral hooded pixel traveler anchored at bottom-center (cx, bottomY).
     * @param {CanvasRenderingContext2D} ctx
     * @param {number} cx - Center X in native canvas pixels
     * @param {number} bottomY - Foot baseline Y in native canvas pixels
     * @param {object} opts - { scale, action, frame, facing, showSpark }
     */
    draw(ctx, cx, bottomY, opts) {
      const o = opts || {};
      const s = Math.max(1, Math.round(o.scale || 1));
      const action = o.action || 'look'; // 'look' | 'walk' | 'admire' | 'wave' | 'ready'
      const frame = Math.floor(o.frame || 0);
      const facing = o.facing === -1 ? -1 : 1; // 1 = right, -1 = left

      // Logical 16x20 box; center is x=8, feet at y=20
      const px = (gx, gy, gw, gh, col) => {
        ctx.fillStyle = col;
        const drawX = facing === 1 ? cx + (gx - 8) * s : cx + (8 - gx - gw) * s;
        const drawY = bottomY + (gy - 20) * s;
        ctx.fillRect(Math.floor(drawX), Math.floor(drawY), Math.ceil(gw * s), Math.ceil(gh * s));
      };

      // Subtle frame bobbing
      const walkStep = action === 'walk' ? frame % 4 : 0;
      const bobY =
        action === 'walk' ? (walkStep === 1 || walkStep === 3 ? -1 : 0)
        : action === 'ready' ? (frame % 4 === 1 ? -1 : 0)
        : action === 'wave' ? (frame % 4 === 1 ? -1 : 0)
        : 0;

      // Ground shadow
      px(4, 19, 8, 1, 'rgba(37, 54, 74, 0.32)');

      // Tiny walking dust puff behind heel
      if (action === 'walk' && (walkStep === 1 || walkStep === 3)) {
        px(1, 18, 2, 1, 'rgba(243, 232, 210, 0.7)');
        px(0, 17, 1, 1, 'rgba(243, 232, 210, 0.45)');
      }

      // 1. Backpack (Warm Brown with Mustard Buckle — always behind torso)
      const packY = 9 + bobY;
      px(1, packY, 4, 7, COLORS.outline);
      px(2, packY + 1, 3, 5, COLORS.packMain);
      px(2, packY + 1, 2, 2, COLORS.packLight);
      px(2, packY + 5, 3, 1, COLORS.packDark);
      px(2, packY + 3, 1, 1, COLORS.buckle); // tiny brass buckle

      // 2. Legs & Boots (simple short neutral legs)
      if (action === 'walk') {
        const leftLeg = walkStep === 0 ? 0 : walkStep === 1 ? 1 : walkStep === 2 ? 0 : -1;
        const rightLeg = -leftLeg;
        // Back leg
        px(6 + leftLeg, 16, 2, 2, COLORS.pants);
        px(6 + leftLeg, 18, 2, 2, COLORS.boots);
        // Front leg
        px(9 + rightLeg, 16, 2, 2, COLORS.pants);
        px(9 + rightLeg, 18, 2, 2, COLORS.boots);
      } else if (action === 'ready') {
        px(5, 16, 2, 2, COLORS.pants);
        px(5, 18, 2, 2, COLORS.boots);
        px(10, 16, 2, 2, COLORS.pants);
        px(10, 18, 2, 2, COLORS.boots);
      } else {
        px(6, 16, 2, 2, COLORS.pants);
        px(6, 18, 2, 2, COLORS.boots);
        px(9, 16, 2, 2, COLORS.pants);
        px(9, 18, 2, 2, COLORS.boots);
      }

      // 3. Cozy Loose Hooded Travel Cloak / Jacket (Sage Green + Cream Trim)
      const bodyY = 10 + bobY;
      px(4, bodyY, 9, 7, COLORS.outline);
      px(5, bodyY + 1, 7, 5, COLORS.hoodMain);
      px(5, bodyY + 1, 2, 4, COLORS.hoodLight);
      px(10, bodyY + 2, 2, 4, COLORS.hoodShadow);
      // Cream cozy hem & collar scarf
      px(5, bodyY + 5, 7, 1, COLORS.cream);
      px(5, bodyY + 1, 7, 1, COLORS.cream);
      // Tiny diagonal backpack strap
      px(6, bodyY + 2, 1, 1, COLORS.packDark);
      px(7, bodyY + 3, 1, 1, COLORS.packDark);

      // 4. Arms (front arm animates based on action)
      if (action === 'wave') {
        const waveUp = frame % 2 === 0;
        // Raised friendly waving arm
        px(12, bodyY - (waveUp ? 3 : 2), 2, 4, COLORS.outline);
        px(12, bodyY - (waveUp ? 2 : 1), 2, 2, COLORS.hoodMain);
        px(12, bodyY - (waveUp ? 3 : 2), 2, 1, COLORS.skin);
      } else if (action === 'walk') {
        const swing = walkStep === 1 ? 1 : walkStep === 3 ? -1 : 0;
        px(12, bodyY + 2 + swing, 2, 3, COLORS.hoodShadow);
        px(12, bodyY + 4 + swing, 2, 1, COLORS.skin);
      } else if (action === 'ready') {
        px(12, bodyY + 1, 2, 3, COLORS.hoodLight);
        px(13, bodyY + 2, 1, 1, COLORS.skin);
      } else {
        px(12, bodyY + 2, 2, 3, COLORS.hoodShadow);
        px(12, bodyY + 4, 1, 1, COLORS.skin);
      }

      // 5. Rounded Neutral Head & Cozy Travel Hood
      const headY = 2 + bobY;
      // Hood outer silhouette
      px(4, headY, 9, 9, COLORS.outline);
      px(3, headY + 2, 1, 6, COLORS.outline);
      px(13, headY + 2, 1, 6, COLORS.outline);

      // Hood interior fill
      px(5, headY + 1, 7, 7, COLORS.hoodMain);
      px(4, headY + 2, 9, 6, COLORS.hoodMain);
      // Hood top highlight
      px(5, headY + 1, 5, 2, COLORS.hoodLight);
      // Hood back shadow
      px(4, headY + 3, 2, 4, COLORS.hoodShadow);

      if (action === 'admire') {
        // Looking gently out toward the horizon (three-quarter back/profile view)
        px(10, headY + 3, 2, 4, COLORS.skin);
        px(8, headY + 2, 3, 2, COLORS.hair);
        px(11, headY + 5, 1, 1, COLORS.outline); // single cute dot eye looking afar
      } else {
        // Rounded neutral face framed cleanly by hood
        px(6, headY + 3, 6, 5, COLORS.skin);
        // Short neutral round fringe peek (zero gendered cues)
        px(6, headY + 2, 6, 2, COLORS.hair);
        px(6, headY + 3, 1, 2, COLORS.hair);

        // Simple cute dot eyes with subtle look direction & blink
        const blink = (action === 'look' || action === 'wave') && frame % 18 === 17;
        let eyeShift = 0;
        if (action === 'look') {
          const cycle = frame % 12;
          eyeShift = cycle < 3 ? -1 : cycle < 6 ? 0 : cycle < 9 ? 1 : 0;
        }
        if (!blink) {
          px(7 + eyeShift, headY + 5, 1, 1, COLORS.outline);
          px(10 + eyeShift, headY + 5, 1, 1, COLORS.outline);
        } else {
          px(7 + eyeShift, headY + 6, 1, 1, COLORS.outline);
          px(10 + eyeShift, headY + 6, 1, 1, COLORS.outline);
        }
        // Soft tiny coral cheek blush (warm retro charm)
        px(6, headY + 6, 1, 1, 'rgba(214, 141, 117, 0.55)');
        px(11, headY + 6, 1, 1, 'rgba(214, 141, 117, 0.55)');
      }

      // Optional tiny pixel discovery sparkle above hood
      if (o.showSpark) {
        px(8, headY - 4, 1, 3, COLORS.spark);
        px(7, headY - 3, 3, 1, COLORS.spark);
      }
    }
  };
})(window);


/* ==================== js\engine\pixelIntroCanvas.js ==================== */
/**
 * 8 BILLION STORIES — Earth-Hero Pixel Art Intro Renderer (320x180 Native Pixel Art)
 * Combines:
 * 1. Large, crisp, 16-bit Bayer-dithered rotating Pixel Earth (true spherical projection of real continents)
 * 2. Gender-neutral hooded Little Traveler standing atop Earth (reuses EBS.PixelTraveler)
 * 3. Deep midnight starry cosmos with crisp pixel cross-stars (+), tiny pixel moon, soft aura ring & dotted orbit trail
 */
(function (global) {
  const EBS = (global.EBS = global.EBS || {});

  const JOURNEY_STOPS = [
    { name: '아프리카', lon: 20 },
    { name: '아시아', lon: 100 },
    { name: '유럽', lon: 15 },
    { name: '북아메리카', lon: -100 },
    { name: '남아메리카', lon: -60 },
    { name: '오세아니아', lon: 135 },
    { name: '북극', lon: -40 },
    { name: '남극', lon: 0 }
  ];

  // Classic 4x4 Bayer ordered dithering threshold matrix (0..15) for authentic 16-bit pixel shading
  const BAYER4 = [
     0,  8,  2, 10,
    12,  4, 14,  6,
     3, 11,  1,  9,
    15,  7, 13,  5
  ];

  // Rich pixel palette inspired by warm-pastel + jewel-like 16-bit cosmos
  const RGB = {
    rimCyan:      [148, 224, 226],
    oceanBright:  [ 58, 142, 222],
    oceanMid:     [ 28,  86, 178],
    oceanDeep:    [ 22,  46, 118],
    nightIndigo:  [ 34,  22,  82],
    nightDeep:    [ 16,  11,  44],
    nightEdge:    [ 68,  34, 104],

    landSun:      [148, 198, 140],
    landMid:      [ 90, 162, 114],
    landDark:     [ 42,  96,  84],

    desertSun:    [244, 196, 136],
    desertMid:    [226, 132,  98],
    desertDark:   [146,  68,  82],

    iceBright:    [244, 238, 222],
    iceMid:       [188, 214, 226],
    cloudBright:  [248, 242, 226],
    cloudSoft:    [186, 212, 228],
    cityLight:    [246, 216, 146]
  };

  // Pre-rendered equirectangular world biome & cloud maps (360 x 180)
  let biomeGrid = null;
  let cloudGrid = null;
  let earthOffscreen = null;
  let earthOffCtx = null;
  let earthImgData = null;

  function buildWorldTextures() {
    if (biomeGrid) return;
    const W = 360;
    const H = 180;
    const off = document.createElement('canvas');
    off.width = W;
    off.height = H;
    const ctx = off.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    // 0 = Ocean (black)
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, W, H);

    // Encode biomes into Red channel: 1 = lush/temperate, 2 = warm desert/coral, 3 = ice/tundra
    const biomeCode = {
      temperate: '#010000',
      lush: '#010000',
      savanna: '#020000',
      arid: '#020000',
      tundra: '#030000'
    };

    (EBS.WORLD_LANDMASSES || []).forEach((poly) => {
      ctx.fillStyle = biomeCode[poly.biome] || '#010000';
      ctx.beginPath();
      poly.points.forEach(([lon, lat], idx) => {
        const x = ((lon + 180) / 360) * W;
        const y = ((90 - lat) / 180) * H;
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fill();
    });

    // Warm desert accents on parts of Sahara / Arabia / Outback for vibrant pixel Earth warmth
    ctx.fillStyle = '#020000';
    ctx.fillRect(166, 62, 56, 16); // Sahara/Arabia belt
    ctx.fillRect(298, 108, 34, 18); // Central Australia
    // Polar caps
    ctx.fillStyle = '#030000';
    ctx.fillRect(0, 0, W, 11);
    ctx.fillRect(0, H - 14, W, 14);

    const raw = ctx.getImageData(0, 0, W, H).data;
    biomeGrid = new Uint8Array(W * H);
    for (let i = 0; i < W * H; i++) {
      biomeGrid[i] = raw[i * 4];
    }

    // Procedural wispy pixel cloud band mask
    cloudGrid = new Uint8Array(W * H);
    for (let y = 14; y < H - 14; y++) {
      for (let x = 0; x < W; x++) {
        const n =
          Math.sin(x * 0.09 + y * 0.14) * 0.5 +
          Math.cos(x * 0.045 - y * 0.19) * 0.5 +
          Math.sin(x * 0.18 + y * 0.07) * 0.35;
        if (n > 0.78 && ((x + y * 3) % 5 !== 0)) {
          cloudGrid[y * W + x] = 1;
        }
      }
    }
  }

  function ensureEarthBuffer(diameter) {
    if (!earthOffscreen || earthOffscreen.width !== diameter) {
      earthOffscreen = document.createElement('canvas');
      earthOffscreen.width = diameter;
      earthOffscreen.height = diameter;
      earthOffCtx = earthOffscreen.getContext('2d');
      earthOffCtx.imageSmoothingEnabled = false;
      earthImgData = earthOffCtx.createImageData(diameter, diameter);
    }
  }

  function renderPixelEarthSphere(targetCtx, cx, cy, radius, rotDeg, cloudShiftDeg, alpha) {
    buildWorldTextures();
    const R = Math.floor(radius);
    const D = R * 2 + 2;
    ensureEarthBuffer(D);

    const data = earthImgData.data;
    data.fill(0);

    // Light coming from upper-left front (classic 16-bit globe lighting matching reference)
    const lx = -0.60;
    const ly = -0.44;
    const lz = 0.668;

    const half = D / 2;
    const W = 360;
    const H = 180;

    for (let py = 0; py < D; py++) {
      const dy = (py + 0.5 - half) / R;
      const dy2 = dy * dy;
      if (dy2 > 1.06) continue;

      for (let px = 0; px < D; px++) {
        const dx = (px + 0.5 - half) / R;
        const r2 = dx * dx + dy2;
        if (r2 > 1.0) continue;

        const nz = Math.sqrt(Math.max(0, 1.0 - r2));
        const dot = dx * lx + dy * ly + nz * lz;
        const bayer = (BAYER4[(py & 3) * 4 + (px & 3)] / 16) - 0.5;
        const lit = dot + bayer * 0.22;

        // Spherical projection onto real world texture
        const lonRad = Math.atan2(dx, nz);
        const latRad = Math.asin(Math.max(-1, Math.min(1, -dy)));
        const uLon = (((lonRad * 180 / Math.PI) + rotDeg) % 360 + 360) % 360;
        const vLat = Math.max(0, Math.min(H - 1, Math.floor(((90 - (latRad * 180 / Math.PI)) / 180) * H)));
        const tx = Math.floor(uLon) % W;
        const biome = biomeGrid[vLat * W + tx];

        const cloudX = Math.floor((((lonRad * 180 / Math.PI) + rotDeg + cloudShiftDeg) % 360 + 360) % 360) % W;
        const isCloud = cloudGrid[vLat * W + cloudX] === 1;

        let col;

        // Crisp glowing atmospheric rim along outer edge
        if (r2 > 0.90) {
          if (lit > 0.15) col = RGB.rimCyan;
          else if (lit > -0.25) col = RGB.oceanBright;
          else col = RGB.nightEdge;
        } else if (lit < -0.18) {
          // Dithered deep night side (indigo -> deep dark violet-navy)
          if (biome > 0 && lit < -0.28 && ((tx * 17 + vLat * 31) % 53 === 0)) {
            col = RGB.cityLight; // subtle warm city lights on night continents
          } else if (lit < -0.45) {
            col = RGB.nightDeep;
          } else {
            col = RGB.nightIndigo;
          }
        } else if (isCloud && lit > 0.02) {
          col = lit > 0.42 ? RGB.cloudBright : RGB.cloudSoft;
        } else if (biome === 3) {
          col = lit > 0.22 ? RGB.iceBright : RGB.iceMid;
        } else if (biome === 2) {
          col = lit > 0.45 ? RGB.desertSun : lit > 0.08 ? RGB.desertMid : RGB.desertDark;
        } else if (biome === 1) {
          col = lit > 0.48 ? RGB.landSun : lit > 0.10 ? RGB.landMid : RGB.landDark;
        } else {
          // Vibrant cobalt/royal pixel ocean
          col = lit > 0.62 ? RGB.rimCyan
            : lit > 0.28 ? RGB.oceanBright
            : lit > -0.02 ? RGB.oceanMid
            : RGB.oceanDeep;
        }

        const idx = (py * D + px) * 4;
        data[idx] = col[0];
        data[idx + 1] = col[1];
        data[idx + 2] = col[2];
        data[idx + 3] = 255;
      }
    }

    earthOffCtx.putImageData(earthImgData, 0, 0);

    targetCtx.save();
    targetCtx.globalAlpha = Math.max(0, Math.min(1, alpha));
    targetCtx.drawImage(earthOffscreen, Math.floor(cx - half), Math.floor(cy - half));
    targetCtx.restore();
  }

  function rect(ctx, x, y, w, h, col) {
    if (col) ctx.fillStyle = col;
    ctx.fillRect(Math.floor(x), Math.floor(y), Math.floor(w), Math.floor(h));
  }

  // Crisp 16-bit pixel cross-star (+) matching left reference
  function drawCrossStar(ctx, x, y, size, col, phase) {
    const pulse = Math.floor(phase) % 4;
    if (pulse === 3) {
      // Twinkle dim to small dot
      rect(ctx, x, y, 1, 1, col);
      return;
    }
    const arm = size + (pulse === 1 ? 1 : 0);
    rect(ctx, x, y - arm, 1, arm * 2 + 1, col);
    rect(ctx, x - Math.max(1, arm - 1), y, Math.max(1, arm - 1) * 2 + 1, 1, col);
    rect(ctx, x, y, 1, 1, '#FFFFFF');
  }

  // Cute tiny pixel moon in upper-right sky
  function drawPixelMoon(ctx, cx, cy, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    const pts = [
      // Simple 10x10 pixel moon sphere with sunlit cream left & cobalt/indigo shadow right
      [3,0,4,1,'#F8F0D8'], [2,1,6,1,'#F8F0D8'], [1,2,8,1,'#F3E8D2'],
      [0,3,10,4,'#F3E8D2'], [1,7,8,1,'#A8C9D6'], [2,8,6,1,'#3A66C2'], [3,9,4,1,'#25368A'],
      // Shadow side overlay
      [6,1,2,1,'#7EA8E0'], [7,2,2,2,'#3A66C2'], [6,4,4,3,'#25368A'], [5,6,4,2,'#1D1D5C'],
      // Tiny craters
      [2,4,2,1,'#D9C5A0'], [4,2,1,1,'#D9C5A0']
    ];
    pts.forEach(([ox, oy, w, h, col]) => rect(ctx, cx - 5 + ox, cy - 5 + oy, w, h, col));
    ctx.restore();
  }

  // Delicate tilted dotted pixel orbital ring around Earth (bottom-right reference inspiration)
  function drawOrbitRibbon(ctx, cx, cy, rx, ry, tiltRad, revealFrac, isFrontHalf, t) {
    const totalDots = 46;
    const maxDot = Math.floor(totalDots * Math.max(0, Math.min(1, revealFrac)));
    const cosT = Math.cos(tiltRad);
    const sinT = Math.sin(tiltRad);

    for (let i = 0; i <= maxDot; i++) {
      const ang = (i / totalDots) * Math.PI * 2 + t * 0.25;
      const sinA = Math.sin(ang);
      if (isFrontHalf ? sinA < 0 : sinA >= 0) continue;

      const ox = Math.cos(ang) * rx;
      const oy = sinA * ry;
      const px = cx + ox * cosT - oy * sinT;
      const py = cy + ox * sinT + oy * cosT;

      const isSpark = i % 6 === 0;
      const col = isSpark ? '#F8E8C8' : (i % 2 === 0 ? '#E8A5B0' : '#A8C9D6');
      rect(ctx, px, py, isSpark ? 2 : 1, isSpark ? 2 : 1, col);
    }
  }

  function easeOutCubic(v) {
    const x = Math.max(0, Math.min(1, v));
    return 1 - Math.pow(1 - x, 3);
  }

  EBS.PixelIntroCanvas = {
    JOURNEY_STOPS,

    render(canvas, elapsedSec, isSkipped) {
      const ctx = canvas.getContext('2d');
      ctx.imageSmoothingEnabled = false;
      const w = canvas.width;   // 320
      const h = canvas.height;  // 180
      const t = isSkipped ? 22.0 + elapsedSec : elapsedSec;

      // 1. Deep midnight-indigo pixel cosmos background
      rect(ctx, 0, 0, w, h, '#0B0B1E');
      // Subtle stepped cosmic depth bands
      rect(ctx, 0, 0, w, 34, '#080818');
      rect(ctx, 0, h - 30, w, 30, '#11102A');

      // 2. Multi-color pixel star specks (lavender, cyan, coral-pink, cream — bottom-right & left ref)
      const starColors = ['#F3E8D2', '#A8C9D6', '#D68D75', '#9A7FC4', '#E8C98C'];
      for (let i = 0; i < 68; i++) {
        const sx = (i * 53 + 11) % w;
        const sy = (i * 37 + 7) % h;
        const blink = (Math.floor(t * 2.2) + i * 3) % 7;
        if (blink !== 0) {
          rect(ctx, sx, sy, 1, 1, starColors[i % starColors.length]);
        }
      }

      // 3. Iconic crisp pixel cross-stars (+) framing the Earth (left reference)
      const crossStars = [
        { x: 58, y: 42, s: 3, col: '#F8E8C8' },
        { x: 256, y: 36, s: 2, col: '#F8E8C8' },
        { x: 274, y: 88, s: 3, col: '#F8E8C8' },
        { x: 46, y: 128, s: 3, col: '#F8E8C8' },
        { x: 252, y: 142, s: 2, col: '#F3D4B8' },
        { x: 84, y: 158, s: 2, col: '#A8D8E6' },
        { x: 224, y: 26, s: 2, col: '#E8A5B0' }
      ];
      crossStars.forEach((st, idx) => {
        drawCrossStar(ctx, st.x, st.y, st.s, st.col, t * 1.4 + idx * 1.3);
      });

      // 4. Hero Pixel Earth placement — ALWAYS the star in the center!
      // Scene 1-3: Large central Earth (R=52 at cy=50%);
      // Scene 4-5: Settles cleanly at cy=38% (R=37) so Traveler (head at ~8%) and full Earth (bottom at ~58%) sit 100% unobstructed above the floating title block!
      const appear = isSkipped ? 1 : easeOutCubic(t / 2.8);
      const settle = isSkipped ? 1 : easeOutCubic((t - 15.0) / 2.0);

      const earthRadius = (44 + appear * 8) - settle * 15;
      const cx = Math.floor(w * 0.5);
      const cy = Math.floor(h * (0.50 - settle * 0.115));

      // Soft pixel atmospheric halo ring (bottom-right ref inspiration)
      const haloR = Math.floor(earthRadius + 5);
      ctx.save();
      ctx.globalAlpha = appear * 0.45;
      ctx.strokeStyle = '#E8A5B0';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, haloR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#87E0E0';
      ctx.beginPath();
      ctx.arc(cx, cy, haloR - 2, Math.PI * 0.85, Math.PI * 1.85);
      ctx.stroke();
      ctx.restore();

      // Tiny orbiting pixel moon (upper-right)
      const moonX = cx + earthRadius + 30;
      const moonY = cy - earthRadius + 10 + Math.floor(Math.sin(t * 0.9) * 2);
      drawPixelMoon(ctx, moonX, moonY, appear);

      // Back half of dotted pixel orbit ribbon (appears starting Scene 2/3)
      const orbitReveal = isSkipped ? 1 : Math.max(0, Math.min(1, (t - 6.0) / 4.0));
      if (orbitReveal > 0) {
        drawOrbitRibbon(ctx, cx, cy, earthRadius + 24, 18, -0.32, orbitReveal, false, t);
      }

      // 5. Render the LARGE, CRISP, SLOWLY ROTATING PIXEL EARTH!
      const rotDeg = (t * 14) % 360;
      const cloudShift = (t * 4.5) % 360;
      renderPixelEarthSphere(ctx, cx, cy, earthRadius, rotDeg, cloudShift, appear);

      // Front half of dotted pixel orbit ribbon swooping gracefully across Earth
      if (orbitReveal > 0) {
        drawOrbitRibbon(ctx, cx, cy, earthRadius + 24, 18, -0.32, orbitReveal, true, t);
      }

      // 6. Little Gender-Neutral Hooded Traveler standing right on top of Earth! (Top-right ref composition)
      if (isSkipped || t >= 4.2) {
        const travAlpha = isSkipped ? 1 : easeOutCubic((t - 4.2) / 1.0);
        const isScene2Look = !isSkipped && t < 6.8;
        const isTraveling = !isSkipped && t >= 6.8 && t < 15.2;
        const isTitleAdmire = !isSkipped && t >= 15.2 && t < 19.2;
        const isFinalWave = isSkipped || t >= 19.2;

        const action = isScene2Look
          ? 'look'
          : isTraveling
            ? 'walk'
            : isTitleAdmire
              ? 'admire'
              : (Math.floor(t / 3.2) % 2 === 0 ? 'wave' : 'ready');

        const frameRate = action === 'walk' ? 6.5 : 3.5;
        ctx.save();
        ctx.globalAlpha = travAlpha;
        // Standing right atop the top crest of the big pixel Earth!
        EBS.PixelTraveler.draw(ctx, cx, cy - earthRadius + 2, {
          scale: 1,
          action,
          frame: Math.floor(t * frameRate),
          facing: 1,
          showSpark: (!isSkipped && t >= 6.0 && t <= 7.0) || (isFinalWave && action === 'ready')
        });
        ctx.restore();
      }
    }
  };
})(window);


/* ==================== js\magazine\data_world.js ==================== */
/**
 * 8 BILLION STORIES — World & Documentary Photography Registry
 * Independent Digital Magazine & Interactive Documentary Architecture
 *
 * Easily extensible: add new countries to EBS_MAG.COUNTRIES and link stories via countryId.
 * All photographs are verified Wikimedia Commons documentary photographs of real regions/environments,
 * with explicit captions, credits, and a graceful editorial SVG fallback if offline.
 */
(function (global) {
  const MAG = (global.EBS_MAG = global.EBS_MAG || {});

  function docPhoto(filename, location, caption, aspectHint) {
    const encoded = encodeURIComponent(filename);
    return {
      url: `https://commons.wikimedia.org/wiki/Special:FilePath/${encoded}?width=1600`,
      thumb: `https://commons.wikimedia.org/wiki/Special:FilePath/${encoded}?width=900`,
      filename,
      location,
      caption,
      credit: `Wikimedia Commons · ${location}`,
      sourceUrl: `https://commons.wikimedia.org/wiki/File:${encoded}`,
      aspectHint: aspectHint || 'landscape'
    };
  }

  // Editorial placeholder SVG data URI used ONLY when a network image fails to load
  function createFallbackSvg(label, sublabel) {
    const safeLabel = String(label || '8 BILLION STORIES').replace(/[<>&"]/g, '');
    const safeSub = String(sublabel || 'DOCUMENTARY PHOTOGRAPH PLACEHOLDER').replace(/[<>&"]/g, '');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 760" width="1200" height="760">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#364B3E"/>
          <stop offset="55%" stop-color="#283938"/>
          <stop offset="100%" stop-color="#1E2B34"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="760" fill="url(#g)"/>
      <circle cx="960" cy="180" r="240" fill="#F5F3ED" opacity="0.05"/>
      <line x1="90" y1="540" x2="1110" y2="540" stroke="#F5F3ED" stroke-opacity="0.18" stroke-width="1"/>
      <text x="90" y="495" fill="#F5F3ED" fill-opacity="0.92" font-family="Inter, sans-serif" font-size="34" font-weight="500" letter-spacing="2">${safeLabel}</text>
      <text x="90" y="585" fill="#F5F3ED" fill-opacity="0.62" font-family="Inter, sans-serif" font-size="18" letter-spacing="1.5">${safeSub}</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  MAG.docPhoto = docPhoto;
  MAG.createFallbackSvg = createFallbackSvg;

  // HOME — Full-bleed Documentary Slideshow (gentle crossfade across continents & times of day)
  MAG.HOME_SLIDES = [
    {
      photo: docPhoto('Landscapes of Kenya 26.jpg', 'Kenya', '동아프리카의 새벽빛이 천천히 내려앉는 언덕과 들판'),
      timeHint: '05:40 AM · KENYA'
    },
    {
      photo: docPhoto('Buildings of Dhaka City.jpg', 'Dhaka, Bangladesh', '이른 아침 출근길로 깨어나는 다카의 거리'),
      timeHint: '06:15 AM · BANGLADESH'
    },
    {
      photo: docPhoto('Seoul (175734251).jpeg', 'Seoul, South Korea', '수많은 불빛과 하루의 호흡이 교차하는 서울의 도시 풍경'),
      timeHint: '08:10 AM · SOUTH KOREA'
    },
    {
      photo: docPhoto('Kreuzberg, Berlin.jpg', 'Berlin, Germany', '서로 다른 언어와 문화가 공존하는 베를린의 골목'),
      timeHint: '10:30 AM · GERMANY'
    },
    {
      photo: docPhoto('Ukraine-Kyiv-Maidan Nezalezhnosti.JPG', 'Kyiv, Ukraine', '흔들리는 시간 속에서도 평범한 일상을 지켜내는 키이우의 광장'),
      timeHint: '02:00 PM · UKRAINE'
    },
    {
      photo: docPhoto('Urbanization of Rio de Janeiro.jpg', 'Rio de Janeiro, Brazil', '산과 바다, 그리고 공동체가 맞닿아 있는 리우의 오후'),
      timeHint: '05:30 PM · BRAZIL'
    }
  ];

  // EXPLORE THE WORLD — 10 Countries (6 Full Interactive Stories + 4 Extensible Upcoming Entries)
  MAG.COUNTRIES = [
    {
      id: 'KE',
      nameEn: 'Kenya',
      nameKo: '케냐',
      regionKo: '아프리카',
      lon: 37.9,
      lat: 0.4,
      themes: ['기후변화', '농업', '물 부족'],
      themeLine: '기후변화 · 농업 · 물 부족',
      contextNote: '동아프리카의 활기찬 도시와 농촌이 공존하는 곳에서, 변화하는 강우 패턴과 식수 접근성이 한 청년 농부의 하루를 어떻게 바꾸는지 살펴봅니다.',
      photo: docPhoto('Landscapes of Kenya 26.jpg', 'Kenya', '아카시아 언덕과 농경지가 펼쳐진 케냐의 풍경'),
      storyId: 'ke-amina',
      hasFullStory: true
    },
    {
      id: 'ZA',
      nameEn: 'South Africa',
      nameKo: '남아프리카공화국',
      regionKo: '아프리카',
      lon: 24.5,
      lat: -29.0,
      themes: ['청년 실업', '불평등'],
      themeLine: '청년 실업 · 불평등',
      contextNote: '풍부한 문화와 역동적인 도시 풍경 이면에 남아 있는 공간적·경제적 격차 속에서 청년 세대가 만들어가는 연대와 도전을 준비하고 있습니다.',
      photo: docPhoto('Cape Town, Republic of South Africa.jpg', 'Cape Town, South Africa', '테이블 마운틴과 도시가 맞닿은 케이프타운의 전경'),
      storyId: 'za-thabo',
      hasFullStory: false
    },
    {
      id: 'BD',
      nameEn: 'Bangladesh',
      nameKo: '방글라데시',
      regionKo: '아시아',
      lon: 90.3,
      lat: 23.8,
      themes: ['조혼', '여성의 교육', '노동환경'],
      themeLine: '조혼 · 여성의 교육 · 노동환경',
      contextNote: '거대한 강줄기와 활기찬 수도 다카를 배경으로, 조혼의 압박을 넘어 스스로의 노동과 배움으로 내일을 선택하는 한 여성의 하루를 따라갑니다.',
      photo: docPhoto('Buildings of Dhaka City.jpg', 'Dhaka, Bangladesh', '이른 아침 일상이 시작되는 방글라데시 다카 시가지'),
      storyId: 'bd-farhana',
      hasFullStory: true
    },
    {
      id: 'IN',
      nameEn: 'India',
      nameKo: '인도',
      regionKo: '아시아',
      lon: 78.9,
      lat: 21.5,
      themes: ['교육 기회', '전통산업과 기술 변화'],
      themeLine: '교육 기회 · 전통산업과 기술 변화',
      contextNote: '오랜 수공예 전통과 빠른 디지털 전환이 공존하는 인도에서, 세대와 성별의 경계를 넘어 진로를 탐색하는 청년의 이야기를 확장 준비 중입니다.',
      photo: docPhoto('Jaipur, India, Downtown, Panorama.jpg', 'Jaipur, India', '전통 건축과 현대 일상이 공존하는 자이푸르 전경'),
      storyId: 'in-ananya',
      hasFullStory: false
    },
    {
      id: 'KR',
      nameEn: 'South Korea',
      nameKo: '대한민국',
      regionKo: '아시아',
      lon: 127.8,
      lat: 36.2,
      themes: ['청년 취업', '사회적 고립'],
      themeLine: '청년 취업 · 사회적 고립',
      contextNote: '세계에서 가장 빠르게 연결된 대도시 서울의 이면에서, 치열한 취업 준비와 좁아진 관계망 속에서 마음을 다잡아가는 한 청년의 하루를 기록합니다.',
      photo: docPhoto('Seoul (175734251).jpeg', 'Seoul, South Korea', '높은 밀도의 도시 풍경과 저녁 불빛이 번지는 서울'),
      storyId: 'kr-jihun',
      hasFullStory: true
    },
    {
      id: 'DE',
      nameEn: 'Germany',
      nameKo: '독일',
      regionKo: '유럽',
      lon: 10.4,
      lat: 51.1,
      themes: ['주거 문제', '이주와 직업교육'],
      themeLine: '주거 문제 · 이주와 직업교육',
      contextNote: '다문화 도시 베를린에서 직업교육(Ausbildung)을 통해 기술을 익히며 높은 임대료와 정착의 문턱을 함께 넘어가는 청년의 일상을 만납니다.',
      photo: docPhoto('BERLIN.jpg', 'Berlin, Germany', '역사와 현대, 다양한 이웃이 공존하는 베를린'),
      storyId: 'de-tarik',
      hasFullStory: true
    },
    {
      id: 'UA',
      nameEn: 'Ukraine',
      nameKo: '우크라이나',
      regionKo: '유럽',
      lon: 31.2,
      lat: 49.0,
      themes: ['전쟁', '강제이주', '일상의 회복'],
      themeLine: '전쟁 · 강제이주 · 일상의 회복',
      contextNote: '공습 경보와 정전, 그리고 고향을 떠난 이웃들의 빈자리 속에서도 배움과 음악, 이웃의 연대로 평범한 하루를 지켜내는 키이우 대학생의 기록입니다.',
      photo: docPhoto('Ukraine-Kyiv-Maidan Nezalezhnosti.JPG', 'Kyiv, Ukraine', '시민들의 기억과 일상이 이어지는 키이우 독립광장'),
      storyId: 'ua-olena',
      hasFullStory: true
    },
    {
      id: 'MX',
      nameEn: 'Mexico',
      nameKo: '멕시코',
      regionKo: '북아메리카',
      lon: -102.5,
      lat: 23.6,
      themes: ['지역사회', '생계와 문화'],
      themeLine: '지역사회 · 생계와 문화',
      contextNote: '오아하카의 전통 직조 공동체와 국경을 오가는 가족의 연대 속에서 생계와 지역 문화를 함께 지켜가는 이야기를 추후 에피소드로 확장할 예정입니다.',
      photo: docPhoto('Oaxaca de Juárez 21.jpg', 'Oaxaca, Mexico', '따뜻한 색감의 거리와 공예 문화가 살아 있는 오아하카'),
      storyId: 'mx-elena',
      hasFullStory: false
    },
    {
      id: 'BR',
      nameEn: 'Brazil',
      nameKo: '브라질',
      regionKo: '남아메리카',
      lon: -51.9,
      lat: -14.2,
      themes: ['환경', '아마존과 지역사회'],
      themeLine: '환경 · 아마존과 지역사회',
      contextNote: '해안 대도시의 언덕 마을에서 아마존 열대우림까지, 자연의 숨결과 도시 공동체의 내일이 어떻게 하나로 이어져 있는지 한 청년 기록자의 하루로 바라봅니다.',
      photo: docPhoto('Urbanization of Rio de Janeiro.jpg', 'Rio de Janeiro, Brazil', '산과 바다, 도시 공동체가 맞닿은 리우데자네이루'),
      storyId: 'br-lucas',
      hasFullStory: true
    },
    {
      id: 'AU',
      nameEn: 'Australia',
      nameKo: '호주',
      regionKo: '오세아니아',
      lon: 133.7,
      lat: -25.2,
      themes: ['원주민 문화', '정체성과 기회'],
      themeLine: '원주민 문화 · 정체성과 기회',
      contextNote: '수만 년 이어진 선주민(First Nations)의 땅과 언어, 그리고 현대 도시 속에서 정체성과 동등한 기회를 모색하는 이야기를 추후 에피소드로 확장할 예정입니다.',
      photo: docPhoto('Sydney Opera House (Back).jpg', 'Sydney, Australia', '항구와 현대 도시가 펼쳐진 시드니의 전경'),
      storyId: 'au-jarrah',
      hasFullStory: false
    }
  ];

  MAG.getCountryById = function (id) {
    return MAG.COUNTRIES.find((c) => c.id === id) || null;
  };
})(window);


/* ==================== js\magazine\data_stories.js ==================== */
/**
 * 8 BILLION STORIES — MEET THE PEOPLE & ONE DAY, ONE LIFE Story Registry
 *
 * Prototype includes 6 complete time-structured interactive documentary stories:
 *   1. Kenya (Amina, 19)       — Climate, Agriculture & Water
 *   2. Bangladesh (Farhana, 22) — Early Marriage, Girls' Education & Garment Labor
 *   3. South Korea (Jihun, 27)  — Youth Employment & Social Isolation
 *   4. Germany (Tarik, 24)      — Housing, Migration & Vocational Training
 *   5. Ukraine (Olena, 18)      — War, Displacement & Restoring Everyday Life
 *   6. Brazil (Lucas, 20)       — Environment, Amazon & Community
 *
 * Plus 4 extensible preview entries (South Africa, India, Mexico, Australia) ready for expansion.
 *
 * Editorial Ethics:
 * - Every character is explicitly marked FICTIONAL COMPOSITE (실제 지역 맥락 기반 복합 가상 인물).
 * - Documentary photographs show real environments/regions (Wikimedia Commons) and are never
 *   misrepresented as portraits of the fictional character.
 * - Real statistics are strictly separated into Verified Context & Data cards with source & year.
 */
(function (global) {
  const MAG = (global.EBS_MAG = global.EBS_MAG || {});
  const docPhoto = MAG.docPhoto;

  MAG.STORIES = [
    // =========================================================================
    // 1. KENYA — AMINA (19) [COMPLETE]
    // =========================================================================
    {
      id: 'ke-amina',
      countryId: 'KE',
      countryEn: 'Kenya',
      countryKo: '케냐',
      status: 'published',
      characterLabel: 'FICTIONAL COMPOSITE · 복합 가상 인물',
      name: '아미나',
      nameEn: 'Amina',
      age: 19,
      locationDetail: '케냐 · 리프트밸리 외곽 카지아도 마을',
      occupation: '소규모 가족 농장 운영 · 야간 농업기술 강좌 수강생',
      theme: '기후변화, 농업, 물 부족',
      actionId: 'climate-action',
      readTime: '약 4분',
      coverPhoto: docPhoto('Landscapes of Kenya 26.jpg', 'Kenya', '아침 안개가 걷히는 케냐의 언덕과 농지 풍경'),
      tagline: '“비가 오는 날짜가 달라졌어도, 우리는 이 땅을 떠나지 않을 방법을 찾고 있어요.”',
      profile: {
        everyday: '새벽 해가 뜨기 전 텃밭의 토양 습도를 살피고, 이웃 청년들과 빗물 저장 탱크를 함께 관리합니다.',
        familyAndFriends: '채소 가판대를 운영하는 어머니, 중등학교에 다니는 여동생, 그리고 같은 마을의 단짝 친구 페이스(Faith)와 일상을 나눕니다.',
        hobby: '저녁마다 노트에 계절별 강우량과 작물 성장 기록을 스케치하고, 라디오로 동아프리카 인디 음악을 듣습니다.',
        dream: '가뭄에 강한 토종 작물과 소규모 점적 관개 기술을 마을 농가들에 보급하는 농업 컨설턴트가 되는 것입니다.',
        challenge: '예측하기 어려워진 우기와 길어지는 건기 때문에 작물 수확량과 가족의 식수 확보가 해마다 불안정해지고 있습니다.',
        choiceAndVoice: '도시로 무조건 떠나기보다, 변화한 기후에 맞게 마을 농업 방식을 바꾸는 작은 실험을 직접 이어가고 있습니다.'
      },
      chapters: [
        {
          time: '05:40 AM',
          phase: 'DAWN',
          title: '해가 뜨기 전, 흙의 온도를 만지는 시간',
          photo: docPhoto('Landscapes of Kenya 26.jpg', 'Kenya', '붉은 새벽빛이 번지는 케냐의 완만한 언덕과 초원'),
          paragraphs: [
            '알람이 울리기 전에 먼저 눈이 떠집니다. 마당으로 나서면 밤새 식은 붉은 흙 냄새가 코끝을 스칩니다.',
            '어머니가 따뜻한 차이(Chai)를 끓이는 동안, 아미나는 텃밭 가장자리로 걸어가 옥수수 잎 끝에 이슬이 맺혔는지 손끝으로 확인합니다. 예전 같으면 벌써 짧은 비가 내렸어야 할 계절이지만, 올해 하늘은 유난히 높고 건조합니다.'
          ]
        },
        {
          time: '09:30 AM',
          phase: 'DAILY LIFE',
          title: '공동 급수대의 줄, 그리고 마을의 소식',
          photo: docPhoto('Nairobischool.jpg', 'Nairobi Region, Kenya', '아침 등교와 일상이 이어지는 케냐 지역 사회의 풍경'),
          paragraphs: [
            '오전이 되면 여동생을 학교 길목까지 배웅한 뒤 공동 급수대로 향합니다. 노란 20리터 물통들이 길게 줄지어 서 있습니다.',
            '물을 기다리는 40분은 고된 시간이기도 하지만, 마을 아주머니들과 이웃 청년들이 씨앗 가격과 인근 시장 소식을 나누는 작은 광장이 되기도 합니다.'
          ],
          choice: {
            prompt: '급수대 앞에서 단짝 친구 페이스가 말을 걸어옵니다. 오늘 아미나는 어떤 이야기를 먼저 꺼낼까요?',
            options: [
              {
                id: 'water_time',
                label: '“물 긷는 시간만 줄어도 동생이 숙제할 시간이 늘어날 텐데.”',
                response: '페이스가 고개를 끄덕입니다. “맞아. 어제도 해 질 녘까지 물을 날랐더니 책을 펼치기도 전에 잠들어버렸어.” 두 사람은 마을 회관 지붕에 빗물 받이 홈통을 다는 계획을 이번 주 모임에 제안해 보기로 합니다.',
                nextNote: '아미나는 물통을 옮기는 발걸음 속에서, 물의 문제가 곧 여동생의 공부 시간과 맞닿아 있음을 다시 떠올립니다.'
              },
              {
                id: 'crop_seed',
                label: '“이번 시즌엔 물이 덜 드는 수수 씨앗을 절반만 심어볼까 해.”',
                response: '페이스가 눈을 반짝입니다. “좋아, 우리 집 밭 귀퉁이에서도 같이 시험해 보자. 성공하면 장터에서도 훨씬 안정적일 거야.” 변화하는 날씨 앞에서도 두 사람의 목소리에는 단단한 실험 정신이 묻어납니다.',
                nextNote: '새로운 씨앗을 시험하기로 마음먹은 뒤, 오후의 밭은 막막한 땅이 아니라 작은 실험실처럼 보이기 시작합니다.'
              }
            ]
          }
        },
        {
          time: '01:30 PM',
          phase: 'THE CHALLENGE',
          title: '달력대로 오지 않는 우기',
          photo: docPhoto('Nairobi cityscape.jpg', 'Nairobi, Kenya', '기후 변화 속 일자리를 찾아 사람들이 모여드는 케냐 수도 나이로비'),
          paragraphs: [
            '정오가 지나자 햇볕이 따갑게 내려앉습니다. 아미나의 노트에는 지난 3년간 비가 처음 내린 날짜가 연필로 적혀 있습니다. 매년 조금씩 늦어지거나, 한꺼번에 쏟아져 밭고랑을 휩쓸어 가곤 합니다.',
            '이웃 청년들 중 몇 명은 농사를 접고 수도 나이로비로 떠났습니다. 하지만 도시 역시 안정적인 일자리가 넉넉하지는 않습니다. 기후변화는 먼 미래의 그래프가 아니라, 오늘 저녁 식탁의 감자 양과 다음 학기 등록금을 결정하는 현실입니다.'
          ]
        },
        {
          time: '05:15 PM',
          phase: 'PERSONAL MOMENT',
          title: '도서관 창가에서 그리는 작은 관개 지도',
          photo: docPhoto('Library of Nairobi School.jpg', 'Nairobi, Kenya', '조용한 오후 책과 노트를 펼칠 수 있는 지역 도서관 공간'),
          paragraphs: [
            '밭일을 마친 늦은 오후, 아미나는 읍내 작은 도서관 구석 자리에 앉아 야간 농업 강좌 교재를 펼칩니다. 재활용 플라스틱 관으로 작물 뿌리에만 물을 천천히 흘려보내는 점적 관개 도면을 따라 그립니다.',
            '옆자리의 여동생이 슬며시 망고 한 조각을 건넵니다. “언니, 이거 완성되면 우리 밭이 제일 푸르겠지?” 아미나는 웃으며 여동생의 공책 여백에 작은 물방울 그림을 그려 줍니다.'
          ],
          choice: {
            prompt: '해가 기울 무렵, 아미나가 오늘의 기록 노트에 남기고 싶은 한 문장은 무엇일까요?',
            options: [
              {
                id: 'stay_and_adapt',
                label: '“기후는 우리가 바꾼 게 아니지만, 이 땅을 지킬 지혜는 우리가 만들고 있다.”',
                response: '펜 끝이 힘 있게 종이를 누릅니다. 불공평한 기후 위기의 무게를 정직하게 직시하되, 스스로를 무력한 피해자로만 남겨두지 않겠다는 다짐이 문장 속에 남습니다.',
                nextNote: '노트를 덮는 손끝에 오늘 하루의 피로보다 조금 더 큰 자부심이 남습니다.'
              },
              {
                id: 'global_connection',
                label: '“멀리 떨어진 도시의 선택과 우리 마을의 비가 하나의 하늘 아래 연결되어 있다.”',
                response: '창밖으로 붉은 노을이 번집니다. 전 세계의 에너지 소비와 탄소 배출이 동아프리카의 작은 텃밭으로 이어진다는 사실이 조용하지만 분명한 울림으로 다가옵니다.',
                nextNote: '어느 대륙에 살든 같은 대기를 나누고 있다는 생각이 아미나의 시선을 밤하늘 너머로 이끕니다.'
              }
            ]
          }
        },
        {
          time: '08:45 PM',
          phase: 'REFLECTION',
          title: '별빛 아래 내일의 비를 기다리며',
          photo: docPhoto('Landscapes of Kenya 26.jpg', 'Kenya', '고요한 저녁빛이 내려앉는 케냐의 넓은 하늘과 대지'),
          paragraphs: [
            '저녁 설거지를 마치고 마당에 나오니 차가운 밤공기 위로 별들이 선명하게 떠올랐습니다. 어머니와 나란히 앉아 라디오에서 흐르는 잔잔한 기타 소리를 듣습니다.',
            '아미나의 하루는 거창한 영웅담이 아닙니다. 물을 아끼고, 동생의 숙제를 봐주고, 조금 더 나은 내일의 농사를 배우는 평범하고 치열한 하루입니다. 그 평범함이 계속 지켜질 수 있도록, 우리의 시선도 이제 같은 하늘을 바라보기 시작합니다.'
          ]
        }
      ],
      contextData: {
        title: '기후변화, 농업 그리고 물 접근성의 현실',
        sdgs: ['SDG 13 기후변화 대응', 'SDG 6 깨끗한 물과 위생', 'SDG 2 기아 종식'],
        summary: '아미나는 실제 지역 맥락을 바탕으로 구성한 복합 가상 인물(FICTIONAL COMPOSITE)입니다. 아래 통계는 국제기구가 발표한 공식 자료입니다.',
        stats: [
          {
            metric: '22억 명',
            detail: '전 세계에서 안전하게 관리되는 식수 서비스를 이용하지 못하는 인구',
            source: 'WHO / UNICEF JMP',
            year: '2023 (2022년 기준)',
            url: 'https://washdata.org/reports/jmp-2023-wash-households'
          },
          {
            metric: '약 1.55°C',
            detail: '산업화 이전(1850–1900) 대비 2024년 지구 평균 표면 온도 상승폭',
            source: 'World Meteorological Organization (WMO)',
            year: '2025 발간 (2024년 관측)',
            url: 'https://wmo.int/news/media-centre/wmo-confirms-2024-warmest-year-record-about-155degc-above-pre-industrial-level'
          }
        ]
      }
    },

    // =========================================================================
    // 2. BANGLADESH — FARHANA (22) [COMPLETE]
    // =========================================================================
    {
      id: 'bd-farhana',
      countryId: 'BD',
      countryEn: 'Bangladesh',
      countryKo: '방글라데시',
      status: 'published',
      characterLabel: 'FICTIONAL COMPOSITE · 복합 가상 인물',
      name: '파르하나',
      nameEn: 'Farhana',
      age: 22,
      locationDetail: '방글라데시 · 다카 미르푸르(Mirpur)',
      occupation: '의류 봉제 라인 숙련 재봉사 · 야간 회계 강좌 수강생',
      theme: '조혼, 여성의 교육, 노동환경',
      actionId: 'gender-equality',
      readTime: '약 4분',
      coverPhoto: docPhoto('Buildings of Dhaka City.jpg', 'Dhaka, Bangladesh', '이른 아침 출근길로 활기를 띠는 방글라데시 다카 시내'),
      tagline: '“열일곱 살에 멈출 뻔했던 제 이름을, 이제는 제 손으로 번 임금과 배움으로 지켜내고 있어요.”',
      profile: {
        everyday: '아침 7시면 동료들과 좁은 골목을 걸어 출근하고, 재봉틀 앞에서 정교하게 셔츠 소매와 칼라를 잇습니다.',
        familyAndFriends: '남부 강가 마을에 계신 부모님, 대학 진학을 꿈꾸는 여동생 나디아, 그리고 다카에서 방을 함께 쓰는 동료 루미나와 의지하며 지냅니다.',
        hobby: '휴일이면 천 자투리에 전통 자수(낙시 칸타)를 놓고, 동료들과 매콤한 길거리 간식을 나눠 먹습니다.',
        dream: '안전한 작업 환경에서 경력을 쌓아 언젠가 여성 기술자들과 함께 작은 맞춤 의류 공방을 여는 것입니다.',
        challenge: '촉박한 글로벌 패션 납기에 따른 장시간 잔업, 빠듯한 생활임금, 그리고 고향에 남아 있는 조혼 관행의 압박을 동시에 마주하고 있습니다.',
        choiceAndVoice: '여동생만큼은 학업을 중단하고 이른 결혼을 선택하지 않도록 매달 학비를 보내며 스스로도 야간 공부를 이어갑니다.'
      },
      chapters: [
        {
          time: '06:15 AM',
          phase: 'MORNING',
          title: '다카의 골목이 가장 먼저 깨어나는 소리',
          photo: docPhoto('Buildings of Dhaka City.jpg', 'Dhaka, Bangladesh', '이른 아침 출근 행렬이 시작되는 다카의 도심'),
          paragraphs: [
            '아침 공기가 아직 선선한 여섯 시 십오 분, 파르하나는 도시락 통에 볶은 채소와 밥을 담습니다. 문밖을 나서면 형형색색의 사리와 스카프를 두른 여성 노동자들이 강물처럼 골목을 따라 공장 단지로 흘러갑니다.',
            '다섯 해 전, 남부 고향 마을에서 어른들이 이른 결혼 이야기를 꺼냈을 때 파르하나는 처음으로 “저는 일하고 공부하고 싶어요”라고 말했습니다. 그 용기가 지금의 아침 출근길을 열었습니다.'
          ]
        },
        {
          time: '10:00 AM',
          phase: 'DAILY LIFE',
          title: '수백 대의 재봉틀이 만드는 리듬',
          photo: docPhoto('Garment factory in Dhaka.jpg', 'Dhaka, Bangladesh', '숙련된 재봉사들이 옷을 짓는 다카 의류 생산 현장'),
          paragraphs: [
            '공장 안은 일정한 기계음과 원단 냄새로 가득합니다. 파르하나의 손끝은 망설임 없이 재봉선 위를 미끄러집니다. 오늘 아침 완성한 면 셔츠들은 몇 주 뒤 유럽과 아시아의 매장 진열대에 걸릴 것입니다.',
            '숙련된 기술로 매달 자신의 통장에 급여가 들어올 때, 파르하나는 비로소 자기 삶의 주인이 되었다는 실감을 느낍니다.'
          ],
          choice: {
            prompt: '점심시간을 앞두고 해외 발주처의 납기가 앞당겨져 오늘도 2시간 잔업 요청이 내려왔습니다. 파르하나는 동료 루미나에게 어떤 마음을 털어놓을까요?',
            options: [
              {
                id: 'sister_tuition',
                label: '“조금 고되지만, 이번 달 잔업 수당이면 여동생 시험 교재까지 챙길 수 있어.”',
                response: '루미나가 따뜻한 물을 건네며 미소 짓습니다. “네 동생은 언니 덕분에 꼭 대학에 갈 거야. 그래도 무리하면 손목 상하니까 잠깐씩 꼭 스트레칭하자.” 가족을 향한 책임감과 동료의 연대가 잠시 숨통을 틔워줍니다.',
                nextNote: '피곤한 어깨를 풀며 파르하나는 여동생이 보낸 짧은 문자 메시지를 다시 한 번 읽습니다.'
              },
              {
                id: 'fair_wage',
                label: '“잔업을 하지 않아도 기본급만으로 생활하고 공부할 수 있으면 정말 좋을 텐데.”',
                response: '루미나가 진지하게 고개를 끄덕입니다. “맞아. 우리가 만든 옷이 전 세계에서 팔리는 만큼, 이곳의 환기와 휴식, 공정한 임금도 당연한 기준이 되어야 해.” 두 사람은 주말 노동자 권익 모임에서 안전 점검 안건을 함께 나누기로 합니다.',
                nextNote: '개인의 성실함만으로는 채울 수 없는 구조적 기준에 대해 파르하나의 생각은 한층 또렷해집니다.'
              }
            ]
          }
        },
        {
          time: '02:30 PM',
          phase: 'THE CHALLENGE',
          title: '빠른 유행 뒤에 남는 긴 시간',
          photo: docPhoto('Working conditions of Garment workers in Bangladesh.jpg', 'Dhaka, Bangladesh', '글로벌 의류 공급망을 지탱하는 방글라데시 봉제 작업 현장'),
          paragraphs: [
            '오후 두 시 반, 창밖의 습한 열기가 작업장 안으로 스며듭니다. 2013년 라나 플라자 붕괴 참사 이후 국제적인 건물 안전 점검이 확대되며 많은 공장의 안전 기준이 개선되었지만, 빠른 생산 속도와 낮은 단가 압박은 여전히 노동자들의 일상을 옥죄고 있습니다.',
            '여기에 고향 남부 지역은 해마다 강해지는 홍수와 염수 피해로 농사가 어려워지고 있어, 가계를 지키기 위해 어린 나이에 학업을 멈추거나 도심으로 올라오는 소녀들이 여전히 많습니다.'
          ]
        },
        {
          time: '06:40 PM',
          phase: 'PERSONAL MOMENT',
          title: '강가 고향의 여동생과 나누는 저녁 통화',
          photo: docPhoto('The Sundarban forest river channel,Bangladesh.jpg', 'Sundarbans, Bangladesh', '파르하나의 고향이 자리한 방글라데시 남부의 강줄기와 숲'),
          paragraphs: [
            '퇴근 후 골목 시장에서 갓 튀긴 사모사를 사 들고 돌아와 고향에 전화를 겁니다. 수화기 너머 여동생 나디아가 오늘 수학 시험에서 반에서 3등을 했다며 들뜬 목소리로 자랑합니다.',
            '어머니도 “네가 보내준 학비 덕분에 동생이 아직 책가방을 메고 있구나. 미안하고 고맙다”고 말합니다. 파르하나는 웃으며 “어머니, 나디아는 꼭 저보다 더 멀리 갈 거예요”라고 답합니다.'
          ],
          choice: {
            prompt: '저녁 식사 후 방 한쪽 책상에 앉은 파르하나. 오늘 밤에는 어떤 시간에 조금 더 마음을 쓰고 싶을까요?',
            options: [
              {
                id: 'embroidery_dream',
                label: '자투리 천에 나만의 자수 패턴을 스케치하며 공방의 꿈을 그려본다.',
                response: '바늘 끝에 고운 실이 얽히며 작은 꽃무늬가 피어납니다. 남의 브랜드 라벨을 다는 일을 넘어, 언젠가 자신의 이름과 디자인을 담은 옷을 짓는 날을 상상합니다.',
                nextNote: '손끝의 피로가 잦아들고, 바느질은 생계의 수단을 넘어 파르하나의 언어가 됩니다.'
              },
              {
                id: 'accounting_study',
                label: '야간 회계 노트를 펼쳐 급여 명세서와 저축 계획을 꼼꼼히 정리한다.',
                response: '숫자들이 차곡차곡 줄을 맞춥니다. 경제적 자립을 지키는 가장 단단한 힘은 자신의 권리와 숫자를 정확히 읽는 데서 나온다는 걸 파르하나는 알고 있습니다.',
                nextNote: '노트를 닫으며 파르하나는 내일의 선택지를 스스로 넓히고 있다는 확신을 얻습니다.'
              }
            ]
          }
        },
        {
          time: '09:30 PM',
          phase: 'REFLECTION',
          title: '라벨 너머의 얼굴을 기억한다는 것',
          photo: docPhoto('Buildings of Dhaka City.jpg', 'Dhaka, Bangladesh', '밤불빛이 하나둘 켜지는 방글라데시 다카의 저녁 풍경'),
          paragraphs: [
            '선풍기 소리가 천천히 방 안을 채웁니다. 창밖으로 다카의 밤 불빛이 반짝입니다.',
            '어쩌면 지구 반대편 누군가의 옷장에도 파르하나의 손끝을 거친 셔츠 한 벌이 걸려 있을지 모릅니다. 우리가 입는 옷 한 벌에 깃든 사람의 시간과 존엄을 떠올리는 순간, 세계의 노동과 여성의 배움은 더 이상 남의 이야기가 아닙니다.'
          ]
        }
      ],
      contextData: {
        title: '조혼, 여성의 교육 그리고 의류 산업 여성 노동의 현실',
        sdgs: ['SDG 5 성평등', 'SDG 4 양질의 교육', 'SDG 8 양질의 일자리'],
        summary: '파르하나는 실제 지역 맥락을 바탕으로 구성한 복합 가상 인물(FICTIONAL COMPOSITE)입니다. 아래 수치는 유엔 산하 국제기구의 공식 통계입니다.',
        stats: [
          {
            metric: '6억 4,000만 명',
            detail: '전 세계에서 18세 이전에 결혼을 경험한 살아있는 여성 및 여아 규모',
            source: 'UNICEF — Is an End to Child Marriage within Reach?',
            year: '2023',
            url: 'https://data.unicef.org/resources/is-an-end-to-child-marriage-within-reach/'
          },
          {
            metric: '약 400만 명+',
            detail: '방글라데시 의류 수출 산업(RMG) 종사자 규모로, 여성 노동자가 핵심 축을 담당',
            source: 'International Labour Organization (ILO)',
            year: '2023–2024',
            url: 'https://www.ilo.org/regions-and-countries/asia-and-pacific/bangladesh'
          }
        ]
      }
    },

    // =========================================================================
    // 3. SOUTH KOREA — JIHUN (27) [COMPLETE]
    // =========================================================================
    {
      id: 'kr-jihun',
      countryId: 'KR',
      countryEn: 'South Korea',
      countryKo: '대한민국',
      status: 'published',
      characterLabel: 'FICTIONAL COMPOSITE · 복합 가상 인물',
      name: '지훈',
      nameEn: 'Jihun',
      age: 27,
      locationDetail: '대한민국 · 서울 마포구 원룸',
      occupation: '구직 중인 예비 프런트엔드 개발자 · 카페 파트타임 근무',
      theme: '청년 취업, 사회적 고립',
      actionId: 'reduced-inequalities',
      readTime: '약 4분',
      coverPhoto: docPhoto('Seoul (175734251).jpeg', 'Seoul, South Korea', '높은 빌딩과 주거지가 빽빽이 이어진 서울의 도시 전경'),
      tagline: '“하루 종일 수천 명과 스쳐 지나가지만, 정작 괜찮냐고 물어봐 줄 목소리가 멀게 느껴질 때가 있어요.”',
      profile: {
        everyday: '오전에는 동네 카페에서 일하고, 오후에는 도서관과 다섯 평 원룸을 오가며 채용 공고와 포트폴리오를 정리합니다.',
        familyAndFriends: '지방에서 작은 가게를 운영하시는 부모님과 떨어져 혼자 지내며, 대학 동기들은 각자 바쁜 직장 생활로 연락이 뜸해졌습니다.',
        hobby: '밤늦게 이어폰을 끼고 천천히 동네 골목을 산책하거나, 오래된 필름 사진집을 넘기는 시간을 좋아합니다.',
        dream: '누군가의 일상을 조금 더 편하게 만드는 웹 서비스를 만들고, 불안 없이 숨을 고를 수 있는 관계를 회복하는 것입니다.',
        challenge: '반복되는 서류 탈락과 높은 주거비 부담 속에서 스스로를 위축시키며 점차 사람들과의 만남을 피하게 되는 고립감을 겪고 있습니다.',
        choiceAndVoice: '혼자 버티는 대신, 동네 청년 커뮤니티의 작은 모임에 다시 발을 내딛어 보려 마음을 열고 있습니다.'
      },
      chapters: [
        {
          time: '08:10 AM',
          phase: 'MORNING',
          title: '커튼 틈으로 들어오는 얇은 햇빛',
          photo: docPhoto('Seoul (175734251).jpeg', 'Seoul, South Korea', '이른 아침 출근길로 분주해지는 서울의 도시 스카이라인'),
          paragraphs: [
            '여덟 시 십 분, 원룸 창문 너머로 출근길 버스 소리가 들려옵니다. 지훈은 침대에 앉아 휴대폰 메일함을 먼저 확인합니다. 지난주 지원했던 회사에서 온 짧은 안내 문장이 화면에 떠 있습니다. “아쉽게도 이번 채용에서는…”',
            '잠시 숨을 고른 뒤, 지훈은 창문을 열어 찬 공기를 들이마십니다. 오늘도 오전 카페 교대 근무에 늦지 않게 나가야 합니다.'
          ]
        },
        {
          time: '11:30 AM',
          phase: 'DAILY LIFE',
          title: '수많은 말소리 사이의 고요한 거리',
          photo: docPhoto('Hongik-university-station-entrance-9-20181121-083316.jpg', 'Seoul, South Korea', '청년과 직장인들이 빠르게 스쳐 지나가는 서울 도심 거리'),
          paragraphs: [
            '지하철역 인근 거리는 평일 오전에도 사람들로 붐빕니다. 카페 카운터 너머로 손님들의 경쾌한 대화와 주문 소리가 끊이지 않습니다. 지훈은 정성껏 커피를 내리고 환하게 인사를 건넵니다.',
            '하지만 앞치마를 벗고 거리로 나오는 순간, 이 화려하고 빠른 도시 안에서 자신의 속도만 멈춰 서 있는 듯한 이질감이 불쑥 밀려옵니다.'
          ],
          choice: {
            prompt: '오후 근무가 끝날 무렵, 오랜만에 대학 동기 민수에게서 “요즘 잘 지내? 주말에 밥 한 끼 할래?”라는 문자가 왔습니다. 지훈은 어떻게 답할까요?',
            options: [
              {
                id: 'honest_reply',
                label: '“솔직히 좀 지쳐 있었는데, 먼저 연락해 줘서 고마워. 토요일에 보자.”',
                response: '몇 초 만에 답장이 옵니다. “나도 회사 일 때문에 정신없어서 미안했어. 토요일에 맛있는 국밥 먹자!” 화면 속 짧은 문장 하나가 며칠째 굳어 있던 마음을 조금 풀어줍니다.',
                nextNote: '누군가에게 완벽한 모습으로만 보일 필요는 없다는 생각이 들자 발걸음이 한결 가벼워집니다.'
              },
              {
                id: 'hesitate_reply',
                label: '“요즘 포트폴리오 마감이 바빠서… 정리 좀 되면 내가 먼저 연락할게.”',
                response: '전송 버튼을 누르고 나니 괜히 마음이 쓰립니다. 아직 취업 소식을 전하지 못했다는 미안함이, 어느새 친한 친구와도 거리를 두게 만들고 있었다는 사실을 스스로 깨닫습니다.',
                nextNote: '지훈은 이대로 혼자 닫혀 지내기보다, 부담 없이 대화할 수 있는 작은 모임이라도 찾아보기로 마음먹습니다.'
              }
            ]
          }
        },
        {
          time: '03:00 PM',
          phase: 'THE CHALLENGE',
          title: '개인에게만 돌려지는 불안의 무게',
          photo: docPhoto('Seoul (175734251).jpeg', 'Seoul, South Korea', '높은 밀도와 빠른 경쟁이 공존하는 서울의 오후'),
          paragraphs: [
            '오후 세 시, 도서관 노트북 화면에는 이력서와 월세 자동이체 알림이 나란히 떠 있습니다. 알바 급여의 상당 부분이 월세와 관리비로 빠져나가면, 실패를 감당할 여유는 점점 얇아집니다.',
            '경제적으로 풍요로운 나라에서도 청년들은 안정된 일자리 진입 지연, 높은 주거비, 그리고 끊임없는 비교 속에서 깊은 고립을 경험합니다. 가장 힘든 순간은 일이 안 풀릴 때가 아니라, ‘모두 내 탓인가’라는 생각이 방 안을 가득 채울 때입니다.'
          ]
        },
        {
          time: '07:20 PM',
          phase: 'PERSONAL MOMENT',
          title: '바다 냄새를 떠올리게 하는 고향의 안부',
          photo: docPhoto('Busan. Korea.JPG', 'Busan, South Korea', '지훈이 자란 바닷가 도시 부산의 넓고 탁 트인 풍경'),
          paragraphs: [
            '저녁 일곱 시 이십 분, 고향 부산의 어머니에게서 사진 한 장이 날아옵니다. 해 질 녘 바다 사진 아래 “오늘 저녁은 꼭 챙겨 먹어라, 너무 조급해하지 말고”라는 짧은 문장이 붙어 있습니다.',
            '지훈은 편의점 도시락 대신 오랜만에 동네 시장에서 따뜻한 국수를 한 그릇 사 먹습니다. 가게 안의 온기와 김이 모락모락 오르는 그릇 앞에서 조금씩 숨이 트입니다.'
          ],
          choice: {
            prompt: '국수를 먹고 돌아오는 길, 구청 청년센터 게시판에 붙은 ‘함께 걷는 저녁 산책 & 구직 이야기 모임’ 포스터가 눈에 들어옵니다.',
            options: [
              {
                id: 'join_walk',
                label: '휴대폰으로 신청 링크를 열어 이번 주 모임에 이름을 올려본다.',
                response: '이름을 적는 데 걸린 시간은 겨우 30초였습니다. 비슷한 시기를 지나고 있는 누군가와 한 시간쯤 나란히 걷는 것만으로도, 이 도시는 조금 덜 외로운 곳이 될 수 있습니다.',
                nextNote: '작은 문 하나를 열었다는 감각이 지훈의 밤공기를 한결 부드럽게 감쌉니다.'
              },
              {
                id: 'save_photo',
                label: '포스터를 사진으로 찍어 두고, 오늘은 마음을 정리하는 산책을 먼저 한다.',
                response: '당장 큰 용기를 내지 못해도 괜찮습니다. 필요하다면 언제든 손을 내밀 수 있는 공간이 가까이에 있다는 사실만으로도 내일의 무게는 조금 달라집니다.',
                nextNote: '지훈은 서두르지 않고 자신의 호흡을 되찾으며 천천히 집으로 향합니다.'
              }
            ]
          }
        },
        {
          time: '11:00 PM',
          phase: 'REFLECTION',
          title: '늦은 밤, 켜져 있는 수많은 창문들',
          photo: docPhoto('Busan international market.jpg', 'Busan, South Korea', '사람들의 온기와 일상이 오가는 골목과 시장의 풍경'),
          paragraphs: [
            '밤 열한 시, 노트북을 덮기 전 창밖을 내다봅니다. 맞은편 건물들에도 아직 불이 켜진 작은 창문들이 점점이 떠 있습니다.',
            '어느 나라에 살든, 겉으로 보이는 경제 지표만으로 한 사람의 하루를 다 알 수는 없습니다. 잠시 멈춰 선 청년에게 필요한 것은 더 거센 채찍질이 아니라, 다시 일어설 수 있는 안전망과 다정한 연결일지도 모릅니다.'
          ]
        }
      ],
      contextData: {
        title: '청년 고용 불안과 사회적 고립의 현실',
        sdgs: ['SDG 8 양질의 일자리', 'SDG 10 불평등 완화', 'SDG 3 건강과 웰빙'],
        summary: '지훈은 실제 국내 청년 현실을 바탕으로 구성한 복합 가상 인물(FICTIONAL COMPOSITE)입니다. 아래 통계는 공식 기관의 조사 자료입니다.',
        stats: [
          {
            metric: '약 20.4%',
            detail: '전 세계 청년(15–24세) 중 교육·고용·훈련 어디에도 속하지 않은(NEET) 비율',
            source: 'ILO — Global Employment Trends for Youth',
            year: '2024',
            url: 'https://www.ilo.org/publications/flagship-reports/global-employment-trends-youth-2024'
          },
          {
            metric: '5.2%',
            detail: '대한민국 19–34세 청년 중 고립·은둔 상태에 놓인 것으로 추정된 비율(약 54만 명 규모)',
            source: '국무조정실 · 한국보건사회연구원 (청년 삶 실태조사)',
            year: '2023 발표 (2022년 조사)',
            url: 'https://www.korea.kr/news/policyNewsView.do?newsId=148923561'
          }
        ]
      }
    },

    // =========================================================================
    // 4. GERMANY — TARIK (24) [COMPLETE]
    // =========================================================================
    {
      id: 'de-tarik',
      countryId: 'DE',
      countryEn: 'Germany',
      countryKo: '독일',
      status: 'published',
      characterLabel: 'FICTIONAL COMPOSITE · 복합 가상 인물',
      name: '타릭',
      nameEn: 'Tarik',
      age: 24,
      locationDetail: '독일 · 베를린 크로이츠베르크(Kreuzberg)',
      occupation: '직업교육(Ausbildung) 전기·에너지 설비 수습생',
      theme: '주거 문제, 이주와 직업교육',
      actionId: 'sustainable-cities',
      readTime: '약 4분',
      coverPhoto: docPhoto('Kreuzberg, Berlin.jpg', 'Berlin-Kreuzberg, Germany', '다양한 언어와 상점이 어우러진 베를린 크로이츠베르크 거리'),
      tagline: '“어디에서 왔는지보다, 지금 같은 도시에서 어떤 내일을 함께 짓고 있는지가 더 중요하잖아요.”',
      profile: {
        everyday: '이른 아침 전철을 타고 전기 설비 실습 현장으로 출근하고, 저녁에는 전문 독일어 용어를 정리합니다.',
        familyAndFriends: '수년 전 이주해 온 부모님, 베를린에서 학교를 다니는 여동생, 그리고 다국적 동네 축구팀 동료들과 어울립니다.',
        hobby: '주말이면 템펠호프 공원에서 자전거를 타고, 아랍어·독일어·한국어 음악까지 섞인 플레이리스트를 만듭니다.',
        dream: '태양광과 친환경 에너지 설비 전문 마이스터(Meister)가 되어 이주 청년들의 직업교육 멘토가 되는 것입니다.',
        challenge: '빠르게 치솟는 베를린 임대료와 치열한 집 구하기 경쟁, 그리고 이름만으로 면접이 거절되곤 하는 보이지 않는 편견을 마주합니다.',
        choiceAndVoice: '이주민을 낯선 손님이 아니라 도시의 필수 기술을 담당하는 동료 시민으로 연결하는 일상을 스스로 증명해 나가고 있습니다.'
      },
      chapters: [
        {
          time: '06:50 AM',
          phase: 'MORNING',
          title: '다국적 골목의 빵 굽는 냄새로 시작하는 아침',
          photo: docPhoto('Kreuzberg, Berlin.jpg', 'Berlin-Kreuzberg, Germany', '아침 햇살이 내려앉는 베를린 크로이츠베르크의 거리'),
          paragraphs: [
            '여섯 시 오십 분, 공구 가방을 챙겨 현관을 나섭니다. 모퉁이 튀르키예 빵집의 시미트 굽는 냄새와 독일식 브뢰트헨 냄새가 골목에 뒤섞입니다.',
            '타릭은 U-Bahn 전철에 올라 작업 도면과 독일어 전기 회로 용어 카드를 번갈아 들여다봅니다. 현장 실습과 직업학교를 병행하는 아우스빌둥(Ausbildung) 2년 차의 아침입니다.'
          ]
        },
        {
          time: '10:30 AM',
          phase: 'DAILY LIFE',
          title: '도시의 불빛을 잇는 손끝',
          photo: docPhoto('BERLIN.jpg', 'Berlin, Germany', '오래된 건축과 현대의 일상이 공존하는 베를린 도심'),
          paragraphs: [
            '오늘 실습 현장은 오래된 아파트의 노후 배선을 교체하고 태양광 인버터를 연결하는 작업입니다. 선배 기술자 마르쿠스가 꼼꼼히 배선 색상을 점검하며 “타릭, 깔끔하게 마감했네!” 하고 어깨를 두드립니다.',
            '고령화로 숙련 기술자가 부족한 독일에서, 타릭 같은 이주 배경 청년들은 도시의 에너지와 인프라를 떠받치는 든든한 동료가 되어가고 있습니다.'
          ],
          choice: {
            prompt: '점심 휴식 시간, 휴대폰에 어제 신청했던 공유 주거(WG) 방 3곳의 거절 알림이 나란히 떠 있습니다. 타릭은 이 순간 어떻게 마음을 다잡을까요?',
            options: [
              {
                id: 'ask_colleague',
                label: '선배 마르쿠스에게 주거 구하기의 어려움을 솔직히 털어놓고 조언을 구한다.',
                response: '마르쿠스가 미간을 찌푸리며 말합니다. “베를린 집세가 정말 너무 올랐지. 게다가 외국인 이름이면 연락조차 안 오는 경우도 있더군. 우리 회사 추천서를 써줄 테니 조합 주택 공고도 같이 넣어보자.” 혼자가 아니라는 감각이 마음을 단단하게 합니다.',
                nextNote: '타릭은 동료의 응원을 힘 삼아 오후 작업을 한결 차분하게 이어갑니다.'
              },
              {
                id: 'keep_document',
                label: '수습 급여 명세서와 학교 재학 서류를 다시 정리해 다음 공고에 바로 지원한다.',
                response: '좌절할 틈도 없이 서류 폴더를 정돈합니다. 임대 시장의 문턱은 높지만, 기술을 끝까지 익혀 정식 자격을 따내면 선택의 폭은 분명 넓어질 것이라 믿습니다.',
                nextNote: '높은 벽 앞에서도 스스로 준비해 둔 기록들이 타릭의 중심을 지켜줍니다.'
              }
            ]
          }
        },
        {
          time: '02:15 PM',
          phase: 'THE CHALLENGE',
          title: '열린 도시와 높아지는 임대료의 문턱',
          photo: docPhoto('Berlin, Alexanderplatz.jpg', 'Berlin, Germany', '다양한 시민들이 오가는 베를린 알렉산더플라츠 광장'),
          paragraphs: [
            '오후 두 시 십오 분, 알렉산더플라츠를 지나 직업학교로 이동합니다. 베를린은 자유롭고 다문화적인 도시로 알려져 있지만, 최근 몇 년간 급등한 임대료와 주택 부족은 수습 급여로 생활하는 청년들에게 가장 큰 벽이 되었습니다.',
            '특히 이주 배경을 가진 청년들은 언어와 복잡한 체류 행정, 그리고 집을 구할 때 마주하는 은근한 차별까지 겹쳐 정착에 더 많은 에너지를 쏟아야 합니다.'
          ]
        },
        {
          time: '06:00 PM',
          phase: 'PERSONAL MOMENT',
          title: '국적 대신 이름으로 부르는 저녁의 골목',
          photo: docPhoto('KreuzbergStreet.jpg', 'Berlin-Kreuzberg, Germany', '저녁빛이 물드는 크로이츠베르크의 이웃 거리'),
          paragraphs: [
            '수업을 마치고 동네 커뮤니티 센터에 들러 중학생 여동생의 수학 숙제를 봐줍니다. 베를린에서 태어난 여동생은 독일어와 아랍어를 자연스럽게 오가며 오늘 학교 친구와 있었던 일을 재잘거립니다.',
            '저녁 일곱 시에는 폴란드, 튀르키예, 독일, 시리아 출신 이웃들이 모인 동네 풋살 경기가 있습니다. 그라운드 위에서는 누구도 ‘어디서 왔느냐’고 묻지 않고 그저 서로의 이름을 부릅니다.'
          ],
          choice: {
            prompt: '경기가 끝나고 벤치에 앉아 숨을 고를 때, 새로 베를린에 도착한 열아홉 살 수습 후배가 “여기서 잘 버틸 수 있을까요?”라고 묻습니다.',
            options: [
              {
                id: 'mentor_promise',
                label: '“처음엔 서류도 언어도 낯설지. 다음 주에 내 독일어 기술 노트를 같이 보자.”',
                response: '후배의 얼굴에 안도감이 번집니다. 타릭은 몇 년 전 자신이 가장 듣고 싶었던 말을 이제는 먼저 건넬 수 있는 사람이 되어 있었습니다.',
                nextNote: '도움을 받던 이방인에서 누군가의 길을 밝혀주는 이웃으로, 타릭의 자리가 조금 더 단단해집니다.'
              },
              {
                id: 'shared_city',
                label: '“완벽할 필요 없어. 우리가 매일 배우고 일하면서 이 도시를 함께 만들고 있으니까.”',
                response: '후배가 환하게 웃으며 고개를 끄덕입니다. 공존은 누군가 일방적으로 맞추는 일이 아니라, 서로가 도시의 주인으로 서는 과정임을 두 사람은 알고 있습니다.',
                nextNote: '어둑해지는 베를린의 골목 위로 따뜻한 가로등 불빛이 하나씩 켜집니다.'
              }
            ]
          }
        },
        {
          time: '09:15 PM',
          phase: 'REFLECTION',
          title: '서로 다른 뿌리가 한 도시에서 만날 때',
          photo: docPhoto('BERLIN.jpg', 'Berlin, Germany', '차분한 밤으로 이어지는 독일 베를린의 스카이라인'),
          paragraphs: [
            '밤 아홉 시 십오 분, 가족들과 저녁 식탁에 둘러앉아 하루를 나눕니다. 내일도 여섯 시 오십 분에 전철을 타야 합니다.',
            '이주와 주거, 다문화 공존은 유럽만의 과제가 아닙니다. 낯선 이름과 억양 너머에 우리와 똑같이 기술을 배우고 집을 구하며 내일을 설계하는 이웃이 있다는 사실이, 더 포용적인 도시의 출발점이 됩니다.'
          ]
        }
      ],
      contextData: {
        title: '국제 이주, 직업 통합 그리고 도시 주거의 현실',
        sdgs: ['SDG 11 지속가능한 도시', 'SDG 10 불평등 완화', 'SDG 8 양질의 일자리'],
        summary: '타릭은 실제 베를린의 이주·직업교육·주거 맥락을 바탕으로 구성한 복합 가상 인물(FICTIONAL COMPOSITE)입니다. 아래 자료는 국제기구의 공식 통계입니다.',
        stats: [
          {
            metric: '2억 8,100만 명',
            detail: '전 세계 국제 이주민 규모(세계 인구의 약 3.6%), 상당수가 노동·학업·가족을 위해 이동',
            source: 'IOM — World Migration Report 2024',
            year: '2024',
            url: 'https://worldmigrationreport.iom.int/'
          },
          {
            metric: '11억 명+',
            detail: '전 세계적으로 부적절하거나 불안정한 주거 환경에 놓인 도시 거주 인구',
            source: 'UN-Habitat — World Cities Report',
            year: '2022–2024',
            url: 'https://unhabitat.org/wcr/'
          }
        ]
      }
    },

    // =========================================================================
    // 5. UKRAINE — OLENA (18) [COMPLETE]
    // =========================================================================
    {
      id: 'ua-olena',
      countryId: 'UA',
      countryEn: 'Ukraine',
      countryKo: '우크라이나',
      status: 'published',
      characterLabel: 'FICTIONAL COMPOSITE · 복합 가상 인물',
      name: '올레나',
      nameEn: 'Olena',
      age: 18,
      locationDetail: '우크라이나 · 키이우(Kyiv)',
      occupation: '대학교 건축복원학 1학년 · 아마추어 첼로 연주자',
      theme: '전쟁, 강제이주, 일상의 회복',
      actionId: 'peace-and-justice',
      readTime: '약 4분',
      coverPhoto: docPhoto('Ukraine-Kyiv-Maidan Nezalezhnosti.JPG', 'Kyiv, Ukraine', '시민들의 기억과 일상이 이어지는 우크라이나 키이우 독립광장'),
      tagline: '“가장 평범한 아침 등교와 따뜻한 전등 불빛이 얼마나 소중한 기적인지 우리는 매일 배워요.”',
      profile: {
        everyday: '휴대폰 공습 경보 알림을 켜 둔 채 대학교 강의와 도서관, 지하 대피소를 오가며 학업을 이어갑니다.',
        familyAndFriends: '병원에서 일하는 어머니와 함께 키이우에 머물고 있으며, 해외로 피란 간 단짝 친구 소피아와 매주 영상통화를 나눕니다.',
        hobby: '전기가 들어오는 저녁이면 오래된 첼로를 연주하고, 동네 독립 서점에서 건축 사진집을 들춰봅니다.',
        dream: '건축 복원 전문가가 되어 전쟁으로 다친 학교와 도서관, 오래된 극장을 다시 세우는 것입니다.',
        challenge: '예고 없이 울리는 경보와 계획 정전, 그리고 각지로 흩어진 가족·친구들에 대한 그리움 속에서 일상의 리듬을 지켜내야 합니다.',
        choiceAndVoice: '두려움을 외면하지 않되, 배움과 음악을 멈추지 않음으로써 내일의 평화를 미리 준비하고 있습니다.'
      },
      chapters: [
        {
          time: '07:30 AM',
          phase: 'MORNING',
          title: '가방 속에 챙기는 교과서와 작은 손전등',
          photo: docPhoto('Ukraine-Kyiv-Maidan Nezalezhnosti.JPG', 'Kyiv, Ukraine', '아침 공기가 흐르는 우크라이나 키이우의 중심 광장'),
          paragraphs: [
            '일곱 시 반, 밤새 울렸던 경보가 해제되었다는 알림을 확인하며 하루를 시작합니다. 올레나의 백팩에는 건축제도 노트와 연필 옆에 작은 보조배터리, 물병, 손전등이 늘 함께 들어 있습니다.',
            '어머니가 병원 출근 전 끓여 둔 따뜻한 보르시 한 그릇을 나누며 “오늘 저녁엔 전기가 일곱 시에 들어온대”라고 평범한 안부를 주고받습니다.'
          ]
        },
        {
          time: '11:00 AM',
          phase: 'DAILY LIFE',
          title: '지하 대피소에서도 계속되는 스케치',
          photo: docPhoto('Maidan Nezalezhnosti, Kyiv (28290034647).jpg', 'Kyiv, Ukraine', '역사적 건축물과 시민들의 발걸음이 이어지는 키이우 도심'),
          paragraphs: [
            '오전 강의가 한창이던 열한 시, 캠퍼스에 경보음이 울립니다. 교수님과 학생들은 서두르지 않고 질서 있게 지하 강당으로 이동합니다. 그곳에도 작은 칠판과 접이식 의자들이 놓여 있습니다.',
            '올레나는 무릎 위에 스케치북을 올려두고 오래된 도서관 아치의 비례를 그려 나갑니다. 배움을 멈추지 않는 일은 이곳 학생들에게 가장 조용하고 단단한 희망의 표현입니다.'
          ],
          choice: {
            prompt: '대피소에서 기다리는 동안, 폴란드로 피란 간 단짝 친구 소피아에게서 메시지가 도착했습니다. “올레나, 오늘 키이우는 괜찮아?”',
            options: [
              {
                id: 'share_sketch',
                label: '방금 그린 도서관 복원 스케치를 찍어 보내며 “난 괜찮아, 다시 만날 곳을 그리고 있어”라고 답한다.',
                response: '소피아에게서 울컥한 이모티콘과 답장이 옵니다. “정말 멋지다! 평화가 돌아오면 저 도서관 앞 벤치에서 제일 먼저 커피 마시자.” 국경 너머로 흩어진 일상이 그림 한 장으로 다시 이어집니다.',
                nextNote: '경보가 해제되고 지상으로 올라오자 키이우의 오후 햇살이 한결 따뜻하게 느껴집니다.'
              },
              {
                id: 'ask_her_day',
                label: '“여긴 무사해. 낯선 도시에서 새 학교 적응하는 너야말로 요즘 어때?”라고 먼저 안부를 묻는다.',
                response: '소피아가 한참 만에 긴 답장을 보냅니다. “사실 밤마다 키이우 우리 골목이 너무 그리워. 네가 먼저 물어봐 줘서 고마워.” 남은 사람도, 떠난 사람도 각자의 자리에서 같은 그리움을 견디고 있었습니다.',
                nextNote: '강제이주의 상처가 국경 안팎의 모든 이웃에게 남아 있다는 사실을 올레나는 조용히 되새깁니다.'
              }
            ]
          }
        },
        {
          time: '02:00 PM',
          phase: 'THE CHALLENGE',
          title: '뉴스 헤드라인 너머의 평범한 시간들',
          photo: docPhoto('Ukraine-Kyiv-Maidan Nezalezhnosti.JPG', 'Kyiv, Ukraine', '평범한 일상을 지켜내려는 시민들이 걷는 키이우 시내'),
          paragraphs: [
            '오후 두 시, 정전으로 신호등이 꺼진 교차로를 천천히 건넙니다. 작은 카페들은 발전기를 돌려 문을 열고, 할머니들은 꽃가판대 앞에 앉아 해바라기를 다듬습니다.',
            '멀리 떨어진 뉴스 화면에서는 전선 지도와 숫자만 빠르게 지나가지만, 정작 전쟁이 가장 깊게 흔드는 것은 아이들의 끊어진 수업, 흩어진 가족의 식탁, 그리고 밤새 안심하고 잠들 수 있는 평범한 권리입니다.'
          ]
        },
        {
          time: '05:30 PM',
          phase: 'PERSONAL MOMENT',
          title: '전등이 꺼진 저녁, 첼로가 채우는 방',
          photo: docPhoto('Maidan Nezalezhnosti, Kyiv (28290034647).jpg', 'Kyiv, Ukraine', '해 질 녘 고요한 빛이 내려앉는 키이우의 거리'),
          paragraphs: [
            '다섯 시 반, 해가 기울며 집 안이 어둑해집니다. 올레나는 탁자 위에 작은 LED 램프를 켜고 첼로 케이스를 엽니다. 활이 줄 위를 천천히 지날 때 낮고 따뜻한 울림이 방 안을 채웁니다.',
            '복도 너머 이웃 할머니가 문을 살짝 두드리며 “올레나, 오늘 선율이 참 편안하구나” 하고 미소 짓습니다. 음악은 어둠 속에서도 사람들이 서로의 곁을 확인하는 언어가 됩니다.'
          ],
          choice: {
            prompt: '오늘 저녁 첼로 연주를 마무리하며, 올레나는 어떤 마음으로 마지막 곡을 고를까요?',
            options: [
              {
                id: 'folk_melody',
                label: '할머니와 이웃들이 어릴 적부터 불러온 따뜻한 우크라이나 민요를 연주한다.',
                response: '익숙한 선율이 복도 끝까지 잔잔히 번져 나갑니다. 무너진 건물은 다시 지을 수 있지만, 함께 기억하는 노래는 결코 사라지지 않습니다.',
                nextNote: '마지막 음이 잦아들자 아파트 복도에서 작고 다정한 박수 소리가 들려옵니다.'
              },
              {
                id: 'quiet_prelude',
                label: '고요하고 단단한 바흐의 무반주 첼로 모음곡으로 흔들린 마음을 가라앉힌다.',
                response: '규칙적이고 깊은 화음이 불안했던 하루의 호흡을 차분하게 정돈해 줍니다. 내일 다시 스케치북을 펼칠 힘이 천천히 돌아옵니다.',
                nextNote: '일곱 시가 되자 거실 전등이 환하게 들어오며 어머니의 퇴근 발걸음 소리가 들립니다.'
              }
            ]
          }
        },
        {
          time: '08:50 PM',
          phase: 'REFLECTION',
          title: '다친 도시를 다시 그리는 밤',
          photo: docPhoto('Ukraine-Kyiv-Maidan Nezalezhnosti.JPG', 'Kyiv, Ukraine', '밤하늘 아래 묵묵히 내일을 기다리는 키이우 광장'),
          paragraphs: [
            '밤 여덟 시 오십 분, 전기가 들어온 책상 아래서 올레나는 오늘 그린 도서관 스케치 옆에 날짜를 적습니다.',
            '평화는 거창한 선언 이전에, 누군가가 경보음 없이 아침을 맞고 친구와 다시 만날 약속을 지킬 수 있는 평범한 하루입니다. 올레나의 하루는 오늘도 그 내일을 향해 조용히 이어지고 있습니다.'
          ]
        }
      ],
      contextData: {
        title: '분쟁, 강제이주 그리고 아동·청년 일상의 현실',
        sdgs: ['SDG 16 평화·정의와 제도', 'SDG 4 양질의 교육', 'SDG 11 지속가능한 도시'],
        summary: '올레나는 실제 우크라이나의 전시 일상 맥락을 바탕으로 구성한 복합 가상 인물(FICTIONAL COMPOSITE)입니다. 아래 통계는 유엔난민기구(UNHCR) 공식 자료입니다.',
        stats: [
          {
            metric: '1억 2,000만 명+',
            detail: '전 세계에서 분쟁·박해·폭력으로 인해 강제로 집을 떠난 난민 및 국내 실향민 수',
            source: 'UNHCR — Global Trends Report',
            year: '2024',
            url: 'https://www.unhcr.org/global-trends'
          },
          {
            metric: '약 1,000만 명',
            detail: '우크라이나 분쟁으로 인해 국내 실향 또는 해외 피란 상태에 놓인 인구 규모(변동 추이 포함)',
            source: 'UNHCR Ukraine Situation Data Portal',
            year: '2024',
            url: 'https://data.unhcr.org/en/situations/ukraine'
          }
        ]
      }
    },

    // =========================================================================
    // 6. BRAZIL — LUCAS (20) [COMPLETE]
    // =========================================================================
    {
      id: 'br-lucas',
      countryId: 'BR',
      countryEn: 'Brazil',
      countryKo: '브라질',
      status: 'published',
      characterLabel: 'FICTIONAL COMPOSITE · 복합 가상 인물',
      name: '루카스',
      nameEn: 'Lucas',
      age: 20,
      locationDetail: '브라질 · 리우데자네이루 언덕 공동체',
      occupation: '지역 다큐멘터리 미디어 활동가 · 환경학 야간 대학생',
      theme: '환경, 아마존과 지역사회',
      actionId: 'climate-action',
      readTime: '약 4분',
      coverPhoto: docPhoto('Urbanization of Rio de Janeiro.jpg', 'Rio de Janeiro, Brazil', '산과 바다, 그리고 도시가 촘촘히 맞닿은 리우데자네이루'),
      tagline: '“아마존의 숲이 숨 쉬지 못하면, 수천 킬로미터 떨어진 우리 언덕 마을의 비와 물도 함께 흔들려요.”',
      profile: {
        everyday: '중고 미러리스 카메라를 메고 언덕 마을의 일상과 도시 생태를 기록하며, 저녁에는 야간 환경학 수업을 듣습니다.',
        familyAndFriends: '해변 호텔에서 일하는 어머니, 고등학생 여동생, 그리고 지역 청소년 미디어 공동체 동료들과 함께 활동합니다.',
        hobby: '이른 아침 언덕 위에서 대서양 위로 뜨는 해를 촬영하고, 주말에는 동네 친구들과 타악기 리듬을 맞춥니다.',
        dream: '도시의 취약한 이웃과 아마존 열대우림이 어떻게 하나의 생태계로 연결되어 있는지 기록하는 다큐멘터리 감독이 되는 것입니다.',
        challenge: '기후 위기로 거세진 집중호우와 폭염이 기반 시설이 약한 언덕 주거지를 먼저 덮치는 불평등한 환경 피해를 목격하고 있습니다.',
        choiceAndVoice: '외부의 시선으로 소비되는 마을이 아니라, 주민 스스로 환경과 공동체의 해법을 기록하고 목소리를 내는 미디어를 만듭니다.'
      },
      chapters: [
        {
          time: '06:00 AM',
          phase: 'MORNING',
          title: '언덕 꼭대기에서 바라보는 두 개의 풍경',
          photo: docPhoto('Urbanization of Rio de Janeiro.jpg', 'Rio de Janeiro, Brazil', '푸른 바다와 산자락의 도시가 한눈에 펼쳐지는 리우데자네이루'),
          paragraphs: [
            '아침 여섯 시, 루카스는 집 옥상에 올라 카메라 렌즈의 습기를 닦습니다. 저 아래 푸른 대서양과 고급 해변 지구, 그리고 발밑으로 겹겹이 이어진 언덕 마을의 붉은 벽돌 지붕들이 한 프레임에 들어옵니다.',
            '어머니가 출근길 버스를 타러 계단을 내려가는 뒷모습을 배웅한 뒤, 루카스는 오늘 촬영할 마을 배수로와 빗물 정원 현장을 체크합니다.'
          ]
        },
        {
          time: '09:45 AM',
          phase: 'DAILY LIFE',
          title: '계단과 골목에 살아 숨 쉬는 공동체',
          photo: docPhoto('Rio de Janeiro Favela, Rio de Janeiro State, Brazil 01.jpg', 'Rio de Janeiro, Brazil', '언덕 경사면에 촘촘히 자리한 리우데자네이루 파벨라 공동체'),
          paragraphs: [
            '골목으로 내려서면 갓 구운 빵 냄새와 이웃들의 인사 소리, 라디오에서 흐르는 삼바 리듬이 반겨줍니다. 외부에서는 이곳을 위험이나 빈곤의 이미지로만 떠올리지만, 실제로는 서로 아이를 돌보고 집을 고쳐주는 단단한 연대가 흐르는 삶의 터전입니다.',
            '다만 폭우가 쏟아지는 밤이면 이야기가 달라집니다. 배수와 지반 보강이 부족한 경사면은 기후 재난의 충격을 가장 먼저 온몸으로 받아냅니다.'
          ],
          choice: {
            prompt: '오늘 지역 미디어 상영회에 올릴 짧은 영상의 첫 장면을 고르고 있습니다. 루카스는 어떤 시선으로 이야기를 열까요?',
            options: [
              {
                id: 'community_garden',
                label: '지난 폭우 이후 주민들이 직접 만든 골목 빗물 정원과 나무 심기 장면으로 시작한다.',
                response: '카메라 뷰파인더 안에 웃으며 모종삽을 든 할아버지와 아이들의 얼굴이 담깁니다. 우리가 피해자이기만 한 것이 아니라, 동네를 스스로 지켜내는 주체라는 사실이 선명해집니다.',
                nextNote: '편집실로 향하는 발걸음 속에 주민들의 이야기가 생생하게 이어집니다.'
              },
              {
                id: 'rain_contrast',
                label: '15분 거리의 해변 지구와 배수로가 막힌 언덕 골목의 비 온 뒤 아침을 나란히 비춘다.',
                response: '과장된 내레이션 없이도 두 장면이 나란히 놓이자, 환경 문제와 사회적 불평등이 결코 분리되어 있지 않다는 메시지가 조용히 힘을 얻습니다.',
                nextNote: '공공 인프라와 기후 정의가 왜 함께 논의되어야 하는지 관객들도 자연스럽게 느끼게 됩니다.'
              }
            ]
          }
        },
        {
          time: '01:40 PM',
          phase: 'THE CHALLENGE',
          title: '아마존의 숨결이 도시의 식수까지 이어질 때',
          photo: docPhoto('Amazon rainforest.jpg', 'Amazon, Brazil', '남미의 기후와 지구의 탄소를 지탱하는 브라질 아마존 열대우림'),
          paragraphs: [
            '오후 한 시 사십 분, 대학 환경학 세미나실에서 아마존 열대우림 보전 활동가 마리아나와 화상 인터뷰를 진행합니다.',
            '아마존은 리우에서 수천 킬로미터 떨어져 있지만, 숲이 뿜어 올리는 거대한 수증기 흐름(‘하늘의 강’)이 브라질 남동부 도시의 강우와 식수, 농업을 지탱합니다. 숲의 파괴는 원주민 공동체만의 위기가 아니라 도시의 평범한 가정으로까지 곧바로 이어집니다.'
          ]
        },
        {
          time: '05:30 PM',
          phase: 'PERSONAL MOMENT',
          title: '해 질 녘 옥상에서 함께 나누는 시사회',
          photo: docPhoto('Rio de Janeiro Favela, Rio de Janeiro State, Brazil 01.jpg', 'Rio de Janeiro, Brazil', '저녁빛이 감도는 리우데자네이루 언덕 마을의 전경'),
          paragraphs: [
            '다섯 시 반, 동네 문화 공간의 흰 벽에 프로젝터를 켭니다. 여동생과 이웃들, 동아리 친구들이 간이 의자에 모여 앉아 루카스가 편집한 5분짜리 다큐멘터리를 함께 봅니다.',
            '화면 속에 자신이 가꾼 골목 화단과 인터뷰가 나오자 옆집 아주머니가 활짝 웃으며 박수를 칩니다. 카메라가 이웃의 자긍심을 비추는 거울이 되는 순간입니다.'
          ],
          choice: {
            prompt: '상영이 끝난 뒤, 관객들이 “우리도 다음 프로젝트에 함께하고 싶다”고 말합니다. 루카스는 어떤 다음 주제를 제안할까요?',
            options: [
              {
                id: 'youth_forest',
                label: '“아마존 지역 청년 활동가들과 연결해 숲과 도시의 하루를 함께 기록해 봐요.”',
                response: '아이들의 눈이 반짝입니다. 서로 다른 지역에 살아도 같은 숲과 물을 나누고 있다는 사실이 하나의 다큐멘터리로 이어지기 시작합니다.',
                nextNote: '지역을 넘어선 연대의 상상이 작은 옥상 시사회를 더 넓은 세계로 열어줍니다.'
              },
              {
                id: 'cool_alley',
                label: '“폭염이 심한 우리 골목 지붕에 햇빛을 반사하는 밝은 페인트와 그늘을 만드는 기록을 남겨요.”',
                response: '당장 올여름 어르신들이 조금 더 시원하게 지낼 수 있는 실질적인 변화에 모두가 고개를 끄덕입니다. 작은 행동이 모여 공동체의 회복력이 됩니다.',
                nextNote: '거창한 구호보다 오늘 내딛는 한 걸음이 세상을 바꾼다는 걸 루카스는 실감합니다.'
              }
            ]
          }
        },
        {
          time: '09:00 PM',
          phase: 'REFLECTION',
          title: '숲과 바다, 그리고 골목은 하나의 집',
          photo: docPhoto('Amazon rainforest.jpg', 'Amazon, Brazil', '지구의 생태 균형을 지탱하는 광활한 아마존의 숲'),
          paragraphs: [
            '밤 아홉 시, 메모리 카드를 백업하며 오늘 찍은 사진들을 천천히 넘겨봅니다. 환하게 웃는 이웃의 얼굴, 비 온 뒤 맑게 갠 하늘, 그리고 멀리 아마존의 푸른 숲이 나란히 저장됩니다.',
            '지구의 환경을 지키는 일은 결국 그 안에서 오늘을 살아가는 사람들의 존엄한 일상을 지키는 일입니다. 루카스의 카메라는 내일도 그 연결의 순간을 향해 열려 있을 것입니다.'
          ]
        }
      ],
      contextData: {
        title: '아마존 산림 생태계, 기후 위기와 도시 환경 불평등',
        sdgs: ['SDG 13 기후변화 대응', 'SDG 15 육상 생태계', 'SDG 11 지속가능한 도시'],
        summary: '루카스는 실제 브라질 도시·환경 맥락을 바탕으로 구성한 복합 가상 인물(FICTIONAL COMPOSITE)입니다. 아래 자료는 국제 과학·환경 기구의 공식 보고서입니다.',
        stats: [
          {
            metric: '33억–36억 명',
            detail: '전 세계에서 기후변화 영향에 매우 취약한 환경에 거주하는 인구 규모',
            source: 'IPCC Sixth Assessment Report (AR6)',
            year: '2022–2023',
            url: 'https://www.ipcc.ch/report/ar6/syr/'
          },
          {
            metric: '약 10%',
            detail: '아마존 열대우림이 품고 있는 지구상 알려진 육상 생물종의 추정 비율',
            source: 'WWF / UNEP Ecosystem Assessment',
            year: '2023',
            url: 'https://www.unep.org/explore-topics/forests'
          }
        ]
      }
    },

    // =========================================================================
    // 7–10. EXTENSIBLE UPCOMING STORIES (4 Countries — Ready for Content Expansion)
    // =========================================================================
    {
      id: 'za-thabo',
      countryId: 'ZA',
      countryEn: 'South Africa',
      countryKo: '남아프리카공화국',
      status: 'upcoming',
      characterLabel: 'FICTIONAL COMPOSITE · 확장 예정 스토리',
      name: '타보',
      nameEn: 'Thabo',
      age: 23,
      locationDetail: '남아프리카공화국 · 케이프타운 인근',
      occupation: '지역 도서관 자원활동가 · 야간 건축학 학생',
      theme: '청년 실업, 불평등',
      actionId: 'reduced-inequalities',
      readTime: '스토리 준비 중',
      coverPhoto: docPhoto('Townships of Cape Town.jpg', 'Cape Town, South Africa', '케이프타운 외곽에 자리한 주거 공동체의 풍경'),
      tagline: '“같은 하늘 아래 길 하나를 사이에 둔 도시의 격차를, 모두의 공간으로 잇고 싶어요.”',
      profile: {
        everyday: '오전에는 도서관에서 지역 청소년들과 사진 워크숍을 열고, 저녁에는 건축 설계를 공부합니다.',
        familyAndFriends: '할머니와 사촌 동생, 그리고 동네 공동 정원을 가꾸는 주민들과 함께 지냅니다.',
        hobby: '스케치북에 도시 골목과 사람들의 표정을 연필로 기록합니다.',
        dream: '누구나 안전하고 존엄하게 살아갈 수 있는 공공 주거 공간을 설계하는 것입니다.',
        challenge: '높은 청년 실업률과 역사적 공간 분리로 인한 통근·기회 격차를 마주하고 있습니다.',
        choiceAndVoice: '지역 주민이 직접 참여하는 작은 공간 개선 프로젝트를 기록하며 대안을 모색합니다.'
      },
      chapters: []
    },
    {
      id: 'in-ananya',
      countryId: 'IN',
      countryEn: 'India',
      countryKo: '인도',
      status: 'upcoming',
      characterLabel: 'FICTIONAL COMPOSITE · 확장 예정 스토리',
      name: '아나냐',
      nameEn: 'Ananya',
      age: 21,
      locationDetail: '인도 · 자이푸르 & 델리',
      occupation: '경제학과 대학생 · 지역 직조 장인 디지털 기록 활동가',
      theme: '교육 기회, 전통산업과 기술 변화',
      actionId: 'quality-education',
      readTime: '스토리 준비 중',
      coverPhoto: docPhoto('Hindu College, University of Delhi.jpg', 'Delhi, India', '배움의 열기가 살아 있는 델리 대학교 캠퍼스'),
      tagline: '“전통 공예의 가치와 새로운 기술의 기회가 다음 세대에게 공평하게 이어지길 바라요.”',
      profile: {
        everyday: '대학 강의를 듣고 방학이면 고향 자이푸르의 전통 염색 공방에서 온라인 판로 구축을 돕습니다.',
        familyAndFriends: '자이푸르에서 3대째 직물 공방을 이어온 부모님, 캠퍼스 토론 동아리 친구들과 지냅니다.',
        hobby: '마살라 차이를 마시며 책 읽기와 다큐멘터리 영화 감상을 즐깁니다.',
        dream: '지역 전통 산업 종사자와 여학생들이 디지털 전환에서 소외되지 않도록 돕는 정책 연구원입니다.',
        challenge: '빠른 기술 변화 속에서 전통 장인 가계의 생계 불안과 성별 교육·돌봄 격차를 마주합니다.',
        choiceAndVoice: '오랜 수공예 기술과 현대 디지털 도구를 연결해 지역의 지속 가능성을 실험합니다.'
      },
      chapters: []
    },
    {
      id: 'mx-elena',
      countryId: 'MX',
      countryEn: 'Mexico',
      countryKo: '멕시코',
      status: 'upcoming',
      characterLabel: 'FICTIONAL COMPOSITE · 확장 예정 스토리',
      name: '엘레나',
      nameEn: 'Elena',
      age: 31,
      locationDetail: '멕시코 · 오아하카(Oaxaca)',
      occupation: '전통 직조 공예가 · 여성 협동조합 조합원',
      theme: '지역사회, 생계와 문화',
      actionId: 'reduced-inequalities',
      readTime: '스토리 준비 중',
      coverPhoto: docPhoto('Oaxaca de Juárez 21.jpg', 'Oaxaca, Mexico', '따뜻한 색감과 공예 전통이 숨 쉬는 멕시코 오아하카 거리'),
      tagline: '“우리가 짠 직물이 정당한 가치를 인정받을 때, 가족들은 고향을 떠나지 않고도 살 수 있어요.”',
      profile: {
        everyday: '천연 염료로 실을 물들이고 베틀을 짜며, 협동조합 여성들과 공정 거래 직판을 운영합니다.',
        familyAndFriends: '초등학생 딸 소피아, 어머니, 그리고 멀리 타지에서 일하는 남편과 주말마다 영상통화를 나눕니다.',
        hobby: '주말 광장에서 딸과 전통 음악을 듣고 새로운 식물 염색 색상을 연구합니다.',
        dream: '고향의 전통 공예와 지역 공동체가 자립해 다음 세대가 떠나지 않아도 되는 마을을 만드는 것입니다.',
        challenge: '불안정한 지역 소득과 기후 가뭄으로 인해 많은 가족이 생계를 위해 이주를 고민해야 하는 현실입니다.',
        choiceAndVoice: '마을 여성 12명이 함께 만든 협동조합으로 중개 마진을 줄이고 공정한 생계 기반을 넓히고 있습니다.'
      },
      chapters: []
    },
    {
      id: 'au-jarrah',
      countryId: 'AU',
      countryEn: 'Australia',
      countryKo: '호주',
      status: 'upcoming',
      characterLabel: 'FICTIONAL COMPOSITE · 확장 예정 스토리',
      name: '자라',
      nameEn: 'Jarrah',
      age: 24,
      locationDetail: '호주 · 시드니 & 대륙 중심부',
      occupation: '선주민(First Nations) 현대미술 큐레이터 보조',
      theme: '원주민 문화, 정체성과 기회',
      actionId: 'reduced-inequalities',
      readTime: '스토리 준비 중',
      coverPhoto: docPhoto('Uluru Australia.jpg', 'Uluru, Australia', '수만 년의 선주민 역사와 기억이 깃든 호주 울루루'),
      tagline: '“땅의 기억을 정직하게 마주할 때, 비로소 함께 살아가는 내일이 시작됩니다.”',
      profile: {
        everyday: '시드니 전시장에서 선주민 청년 작가들의 전시를 기획하고, 방학이면 내륙 원로들의 구술 역사를 기록합니다.',
        familyAndFriends: '도시에 사는 가족과 내륙 공동체(Country) 어르신들과 깊은 유대를 이어갑니다.',
        hobby: '해안 산책로를 걸으며 스케치하고 전통 언어 단어를 아카이브 노트에 모읍니다.',
        dream: '호주 선주민의 문화와 생태 지혜가 동등한 시민의 권리와 함께 존중받는 문화 아카이브를 세우는 것입니다.',
        challenge: '선주민과 비원주민 사이에 남아 있는 교육·건강·주거 격차와 역사적 단절을 치유하는 과제입니다.',
        choiceAndVoice: '예술과 구술 기록을 통해 서로의 역사를 경청하는 대화를 도시 한복판에 열고 있습니다.'
      },
      chapters: []
    }
  ];

  MAG.getStoryById = function (id) {
    return MAG.STORIES.find((s) => s.id === id) || null;
  };

  MAG.getStoryByCountryId = function (countryId) {
    return MAG.STORIES.find((s) => s.countryId === countryId) || null;
  };
})(window);


/* ==================== js\magazine\data_actions.js ==================== */
/**
 * 8 BILLION STORIES — MY ACTION (Story to Real-World Action)
 * Strictly verified real organizations, official links, SDGs, participation guides,
 * and thoughtful small everyday actions. Zero fabricated campaigns or organizations.
 */
(function (global) {
  const MAG = (global.EBS_MAG = global.EBS_MAG || {});

  MAG.ACTIONS = [
    {
      id: 'gender-equality',
      titleEn: 'Gender Equality',
      titleKo: '성평등과 여성의 권리',
      sdgs: ['SDG 5 성평등', 'SDG 4 양질의 교육', 'SDG 8 양질의 일자리'],
      relatedStoryIds: ['bd-farhana', 'in-ananya'],
      summary: '전 세계 수많은 여성과 여아가 조혼, 교육 기회 제한, 무급 돌봄 노동의 불균형, 그리고 안전하지 못한 노동환경 속에서 자신의 선택권을 제한받고 있습니다. 성평등은 특정 집단만의 과제가 아니라 모든 사회의 건강하고 지속 가능한 미래를 여는 토대입니다.',
      organizations: [
        {
          name: 'UN Women (유엔여성기구)',
          connection: '전 세계 성평등 정책, 여성의 경제적 자립, 무급 돌봄 노동의 가치 인정과 성폭력 예방을 총괄하는 유엔 기구입니다.',
          howToJoin: '공식 보고서와 데이터 허브를 통해 각국의 성평등 현황을 학습하고, 국제 여성의 날 및 HeForShe 같은 공식 인식 개선 캠페인에 참여할 수 있습니다.',
          url: 'https://www.unwomen.org/en'
        },
        {
          name: 'UNICEF (유니세프)',
          connection: '조혼 예방, 여아의 중등교육 지속, 학교 내 안전한 식수·위생(WASH) 환경 조성을 현장 중심으로 지원합니다.',
          howToJoin: '공식 웹사이트에서 아동·여아 교육 현황 리포트를 확인하거나 정기·일시 후원 및 옹호 활동에 참여할 수 있습니다.',
          url: 'https://www.unicef.org/protection/child-marriage'
        },
        {
          name: '굿네이버스 (Good Neighbors)',
          connection: '국내외 취약계층 여아의 교육권 보호, 위생용품 지원, 조혼 예방 및 지역사회 자립 사업을 수행하는 글로벌 NGO입니다.',
          howToJoin: '공식 홈페이지의 여아 지원 캠페인과 아동권리 옹호 서명, 정기 후원 프로그램으로 직접 참여할 수 있습니다.',
          url: 'https://www.goodneighbors.kr/'
        }
      ],
      personalActions: [
        '옷을 구매할 때 브랜드의 생산지 정보와 노동환경·지속가능성 보고서를 한 번 더 확인하고, 오래 입는 소비를 실천하기',
        '가정과 일상 속에서 당연하게 여겨지는 가사·돌봄 노동의 분담과 언어 속 성별 고정관념을 돌아보기',
        '신뢰할 수 있는 국제기구 자료를 바탕으로 여아 교육과 노동권 이야기를 주변과 차분히 나누기'
      ]
    },
    {
      id: 'climate-action',
      titleEn: 'Climate Action',
      titleKo: '기후변화 대응과 생태 보전',
      sdgs: ['SDG 13 기후변화 대응', 'SDG 6 깨끗한 물과 위생', 'SDG 15 육상 생태계'],
      relatedStoryIds: ['ke-amina', 'br-lucas'],
      summary: '가뭄, 폭우, 해수면 상승, 산림 훼손은 탄소를 가장 적게 배출한 농촌·도서·저소득 지역 공동체의 식수와 생계를 가장 먼저 위협합니다. 기후 대응은 자연을 보호하는 일인 동시에 사람의 일상과 존엄을 지키는 일입니다.',
      organizations: [
        {
          name: 'UNEP (유엔환경계획)',
          connection: '기후 위기 완화, 열대우림 및 생태계 복원, 지속 가능한 소비·생산 전환을 이끄는 유엔 환경 전문 기구입니다.',
          howToJoin: '공식 홈페이지에서 유엔 생태계 복원 10년(UN Decade on Ecosystem Restoration) 자료와 시민 실천 가이드를 확인할 수 있습니다.',
          url: 'https://www.unep.org/'
        },
        {
          name: 'WMO (세계기상기구)',
          connection: '전 지구 기온·강수·극한기상 관측과 기후 취약국을 위한 조기경보 시스템(Early Warnings for All) 구축을 지원합니다.',
          howToJoin: '매년 발간되는 ‘State of the Global Climate’ 공식 리포트를 통해 검증된 과학 데이터를 확인하고 공유할 수 있습니다.',
          url: 'https://wmo.int/'
        },
        {
          name: 'WWF (세계자연기금 한국본부)',
          connection: '아마존을 포함한 핵심 산림 보전, 생물다양성 보호, 탄소중립 전환을 위한 연구와 시민 참여 캠페인을 운영합니다.',
          howToJoin: '매년 열리는 ‘어스아워(Earth Hour)’ 소등 캠페인 참여, 기후 행동 서명 및 보전 활동 후원으로 동참할 수 있습니다.',
          url: 'https://www.wwfkorea.or.kr/'
        }
      ],
      personalActions: [
        '대중교통 이용, 불필요한 전력 소비 줄이기, 음식물 쓰레기 감축 등 일상 속 탄소 발자국 줄이기',
        '지역 공동체나 학교·직장에서 일회용품 사용을 줄이고 다회용 문화를 제안하기',
        '기후 재난 소식을 접할 때 단순한 날씨 뉴스가 아니라 그 지역 주민들의 식수·농업·주거 문제로 연결해 바라보기'
      ]
    },
    {
      id: 'quality-education',
      titleEn: 'Quality Education',
      titleKo: '모두를 위한 양질의 교육',
      sdgs: ['SDG 4 양질의 교육', 'SDG 5 성평등', 'SDG 10 불평등 완화'],
      relatedStoryIds: ['ke-amina', 'bd-farhana', 'in-ananya'],
      summary: '전 세계적으로 2억 5,000만 명이 넘는 아동과 청소년이 학교 밖에서 지내고 있습니다. 통학 거리, 식수·위생 시설, 가계의 경제적 부담, 디지털 및 언어 격차가 배움의 지속성을 가로막습니다.',
      organizations: [
        {
          name: 'UNESCO (유네스코)',
          connection: '전 세계 교육 현황 모니터링(GEM Report)과 모든 아동·청년의 포용적 교육 기회 보장을 주도합니다.',
          howToJoin: 'UNESCO Global Education Monitoring 자료를 탐색하고, 교육의 날(International Day of Education) 공식 의제를 공유할 수 있습니다.',
          url: 'https://www.unesco.org/en/education'
        },
        {
          name: '세이브더칠드런 (Save the Children Korea)',
          connection: '국내외 취약 지역 학교 건립, 교사 연수, 분쟁·재난 지역 아동의 학습권 보호 사업을 펼칩니다.',
          howToJoin: '공식 웹사이트에서 해외 아동 교육 지원 및 국내 취약 아동 학습 환경 개선 캠페인에 참여할 수 있습니다.',
          url: 'https://www.sc.or.kr/'
        }
      ],
      personalActions: [
        '지역 도서관·청소년 센터의 학습 멘토링이나 재능 나눔 프로그램에 참여해 보기',
        '디지털·언어 장벽으로 배움에서 소외되는 이웃들의 현실에 관심을 기울이고 공공 교육 정책을 지지하기',
        '전 세계 교육 격차에 관한 공식 보고서를 읽고 주변과 건강한 대화를 나누기'
      ]
    },
    {
      id: 'reduced-inequalities',
      titleEn: 'Reduced Inequalities',
      titleKo: '불평등 완화와 사회적 연대',
      sdgs: ['SDG 10 불평등 완화', 'SDG 8 양질의 일자리', 'SDG 3 건강과 웰빙'],
      relatedStoryIds: ['kr-jihun', 'za-thabo', 'mx-elena', 'au-jarrah'],
      summary: '불평등은 국가 간 격차뿐 아니라 경제적으로 발전한 사회 내부의 청년 취업, 주거비 부담, 사회적 고립, 원주민·소수자의 기회 격차로도 나타납니다. 개인의 노력만으로 감당하기 어려운 구조적 문턱을 함께 낮추는 연대가 필요합니다.',
      organizations: [
        {
          name: 'ILO (국제노동기구)',
          connection: '청년 고용, 공정한 임금, 비공식 노동자의 사회안전망 확보 등 전 세계 양질의 일자리 기준을 수립합니다.',
          howToJoin: '공식 웹사이트에서 전 세계 청년 고용 동향과 공정 노동 기준 자료를 확인하고 일터의 권리에 대한 이해를 넓힐 수 있습니다.',
          url: 'https://www.ilo.org/'
        },
        {
          name: 'UN SDGs (유엔 지속가능발전목표 — Goal 10)',
          connection: '소득·연령·성별·출신 배경에 관계없이 모든 사람의 사회적·경제적 포용을 확대하는 국제 공동 의제를 제공합니다.',
          howToJoin: '공식 Goal 10 세부 목표와 국가별 진전 지표를 확인하며 지역사회의 포용성 개선 의제를 발굴할 수 있습니다.',
          url: 'https://sdgs.un.org/goals/goal10'
        },
        {
          name: '청년재단 (Korea Youth Foundation)',
          connection: '대한민국의 구직 청년, 고립·은둔 청년, 자립준비청년의 심리 회복과 일자리·사회 연결을 지원하는 공익재단입니다.',
          howToJoin: '공식 홈페이지에서 청년 지원 프로그램 정보를 주변에 알리거나 멘토링·커뮤니티 활동에 참여할 수 있습니다.',
          url: 'https://kyf.or.kr/'
        }
      ],
      personalActions: [
        '오랫동안 연락이 뜸했던 친구나 주변 이웃에게 부담 없는 짧은 안부 메시지를 먼저 건네기',
        '어려움을 겪는 사람들을 개인의 나약함으로 단정 짓지 않고, 그 뒤에 놓인 사회적·경제적 맥락을 함께 살펴보기',
        '지역 소상공인과 공정무역·협동조합 제품에 관심을 갖고 지속 가능한 생계를 응원하기'
      ]
    },
    {
      id: 'peace-and-justice',
      titleEn: 'Peace and Justice',
      titleKo: '평화, 인도적 지원과 일상의 회복',
      sdgs: ['SDG 16 평화·정의와 제도', 'SDG 4 양질의 교육', 'SDG 10 불평등 완화'],
      relatedStoryIds: ['ua-olena'],
      summary: '무력 분쟁과 폭력은 수억 명의 일상을 파괴하고 1억 2천만 명 이상의 사람들을 고향에서 떠나게 만들었습니다. 평화는 거창한 외교 문구 이전에 아이들이 안전하게 등교하고 가족이 한 식탁에 모일 수 있는 일상의 권리입니다.',
      organizations: [
        {
          name: 'UNHCR (유엔난민기구 한국대표부)',
          connection: '전쟁과 박해로 집을 떠난 난민과 국내 실향민에게 긴급 피난처, 식수, 교육, 법적 보호를 제공합니다.',
          howToJoin: '공식 홈페이지에서 전 세계 강제이주 현황을 확인하고 긴급 구호 캠페인 및 난민 보호 인식 개선에 동참할 수 있습니다.',
          url: 'https://www.unhcr.or.kr/'
        },
        {
          name: '국경없는의사회 (MSF Korea)',
          connection: '분쟁 지역과 재난 현장에서 중립적이고 독립적인 원칙 아래 응급 의료와 심리 치료를 제공합니다.',
          howToJoin: '공식 홈페이지에서 현장 의료진의 기록을 읽고 인도적 의료 구호 활동 후원 및 강연·전시에 참여할 수 있습니다.',
          url: 'https://msf.or.kr/'
        }
      ],
      personalActions: [
        '분쟁 뉴스를 소비할 때 자극적인 속보보다 그 지역 시민과 아이들의 일상을 전하는 신뢰할 수 있는 보도를 찾아 읽기',
        '난민과 실향민에 대한 확인되지 않은 혐오 표현이나 가짜 정보에 동조하지 않고 사실관계를 확인하기',
        '인도적 지원 기관의 현장 보고서를 주변과 공유하며 장기화된 위기가 잊히지 않도록 관심 이어가기'
      ]
    },
    {
      id: 'sustainable-cities',
      titleEn: 'Sustainable Cities',
      titleKo: '지속가능한 도시와 포용적 공동체',
      sdgs: ['SDG 11 지속가능한 도시', 'SDG 10 불평등 완화', 'SDG 13 기후변화 대응'],
      relatedStoryIds: ['de-tarik', 'kr-jihun', 'br-lucas'],
      summary: '세계 인구의 절반 이상이 도시에 살아갑니다. 급등하는 임대료, 이주민과 청년의 주거 불안, 기후 재난에 취약한 주거 환경은 전 세계 대도시가 함께 풀어야 할 과제입니다. 모두에게 안전하고 열린 집이 있는 도시가 지속 가능한 미래를 만듭니다.',
      organizations: [
        {
          name: 'UN-Habitat (유엔인간정주계획)',
          connection: '전 세계의 안전한 주거권 보장, 비공식 정착지 환경 개선, 기후 회복력 있는 도시 계획을 지원하는 유엔 기구입니다.',
          howToJoin: '공식 홈페이지에서 World Cities Report와 도시 주거권·공공공간 사례를 학습하고 지역 의제에 적용해 볼 수 있습니다.',
          url: 'https://unhabitat.org/'
        },
        {
          name: 'IOM (국제이주기구)',
          connection: '안전하고 질서 있는 이주 지원, 이주민의 지역사회 정착·언어·직업 통합, 인권 보호 활동을 수행합니다.',
          howToJoin: 'World Migration Report 공식 자료를 통해 이주와 다문화 도시의 실제 데이터를 확인하고 편견을 줄이는 대화에 참여할 수 있습니다.',
          url: 'https://www.iom.int/'
        },
        {
          name: '한국해비타트 (Habitat for Humanity Korea)',
          connection: '국내외 주거 취약계층의 안전한 집 짓기와 노후 주거 환경 개선 사업을 수행하는 국제 비영리 주거 복지 기관입니다.',
          howToJoin: '공식 웹사이트를 통해 건축 봉사, 주거 환경 개선 캠페인, 후원 활동에 직접 참여할 수 있습니다.',
          url: 'https://www.habitat.or.kr/'
        }
      ],
      personalActions: [
        '내가 사는 동네의 공공 도서관, 공원, 커뮤니티 센터 등 열린 공간을 이용하고 지역 모임에 관심 기울이기',
        '이주 배경을 가진 이웃이나 다양한 세대의 주민을 편견 없이 동등한 이웃으로 존중하기',
        '안전한 주거권과 도시 녹지 확충, 대중교통 개선 같은 지역 사회 공론에 목소리를 보태기'
      ]
    }
  ];

  MAG.getActionById = function (id) {
    return MAG.ACTIONS.find((a) => a.id === id) || MAG.ACTIONS[0];
  };
})(window);


/* ==================== js\magazine\journey.js ==================== */
/**
 * 8 BILLION STORIES — MY JOURNEY Persistent Travel Scrapbook Storage
 * Tracks:
 * - visitedCountries (10-country passport stamps)
 * - readStories (stories opened & explored)
 * - savedStories (bookmarked stories)
 * - interestedIssues (bookmarked MY ACTION themes)
 * - actionLog (participated actions: learn, share, org visit, personal step)
 * Zero competitive scores or leaderboards — purely a personal reflection scrapbook.
 */
(function (global) {
  const MAG = (global.EBS_MAG = global.EBS_MAG || {});
  const STORAGE_KEY = 'ebs_pixel_journey_v1';

  function defaultData() {
    return {
      visitedCountries: [],
      readStories: [],
      savedStories: [],
      interestedIssues: [],
      checkedPersonalActions: {}, // { "actionId::index": true }
      actionLog: []               // [{ id, actionId, type, label, at }]
    };
  }

  function load() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultData();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultData(), parsed, {
        visitedCountries: Array.isArray(parsed.visitedCountries) ? parsed.visitedCountries : [],
        readStories: Array.isArray(parsed.readStories) ? parsed.readStories : [],
        savedStories: Array.isArray(parsed.savedStories) ? parsed.savedStories : [],
        interestedIssues: Array.isArray(parsed.interestedIssues) ? parsed.interestedIssues : [],
        checkedPersonalActions: Object.assign({}, parsed.checkedPersonalActions || {}),
        actionLog: Array.isArray(parsed.actionLog) ? parsed.actionLog : []
      });
    } catch (err) {
      return defaultData();
    }
  }

  let data = load();

  function save() {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (err) {
      // Ignore storage quota errors gracefully
    }
  }

  MAG.Journey = {
    getData() {
      return data;
    },

    recordStoryVisit(story) {
      if (!story) return;
      if (story.countryId && !data.visitedCountries.includes(story.countryId)) {
        data.visitedCountries.push(story.countryId);
      }
      if (story.id && !data.readStories.includes(story.id)) {
        data.readStories.push(story.id);
      }
      save();
    },

    isStorySaved(storyId) {
      return data.savedStories.includes(storyId);
    },

    toggleSaveStory(storyId) {
      if (!storyId) return false;
      const idx = data.savedStories.indexOf(storyId);
      if (idx >= 0) {
        data.savedStories.splice(idx, 1);
        save();
        return false;
      }
      data.savedStories.push(storyId);
      save();
      return true;
    },

    isIssueInterested(actionId) {
      return data.interestedIssues.includes(actionId);
    },

    toggleInterestIssue(actionId) {
      if (!actionId) return false;
      const idx = data.interestedIssues.indexOf(actionId);
      if (idx >= 0) {
        data.interestedIssues.splice(idx, 1);
        save();
        return false;
      }
      data.interestedIssues.push(actionId);
      save();
      return true;
    },

    isPersonalActionChecked(actionId, stepIdx) {
      return Boolean(data.checkedPersonalActions[`${actionId}::${stepIdx}`]);
    },

    togglePersonalAction(actionId, stepIdx, stepLabel) {
      const key = `${actionId}::${stepIdx}`;
      if (data.checkedPersonalActions[key]) {
        delete data.checkedPersonalActions[key];
        save();
        return false;
      }
      data.checkedPersonalActions[key] = true;
      this.logAction(actionId, 'PRACTICE', stepLabel);
      return true;
    },

    logAction(actionId, type, label) {
      const dedupeKey = `${actionId}|${type}|${label}`;
      const existing = data.actionLog.find((item) => item.key === dedupeKey);
      if (!existing) {
        data.actionLog.unshift({
          key: dedupeKey,
          actionId,
          type,
          label,
          at: new Date().toISOString()
        });
        if (data.actionLog.length > 40) data.actionLog.length = 40;
      }
      if (actionId && !data.interestedIssues.includes(actionId)) {
        data.interestedIssues.push(actionId);
      }
      save();
    },

    reset() {
      data = defaultData();
      save();
    }
  };
})(window);


/* ==================== js\magazine\pixelCharacters.js ==================== */
/**
 * 8 BILLION STORIES — Diverse Full-Body 2D Retro RPG Pixel Character Renderer
 * Unified 28x38 native pixel grid (SVG with shape-rendering="crispEdges").
 * Every character has an individually crafted silhouette:
 *   - Unique height/shoulder/body proportion
 *   - Unique face shape, eyes, brows, glasses, nose/smile details
 *   - Unique hairstyle or headwear (straw hat, beanie, braids, afro, messy bangs, bun, etc.)
 *   - Unique layered clothing silhouette (overalls, flared kurta, oversized cardigan, work jacket,
 *     long winter coat, vest, Oaxaca woven poncho, structured blazer)
 *   - Distinct personal prop matching their daily life & hobbies
 */
(function (global) {
  const MAG = (global.EBS_MAG = global.EBS_MAG || {});
  const O = '#20243A'; // Crisp unified 8-bit outline

  function r(x, y, w, h, fill) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
  }

  function drawEyesAndMouth(p, cx, ey, style, mood, skinShade) {
    const m = mood || 'neutral';
    // Optional gentle nose pixel
    if (style.nose) p.push(r(cx, ey + 2, 1, 1, skinShade));

    // Eyes by mood & personal eye style
    if (m === 'happy' || m === 'wave') {
      p.push(r(cx - 3, ey, 2, 1, O));
      p.push(r(cx + 2, ey, 2, 1, O));
      p.push(r(cx - 3, ey + 2, 1, 1, '#E59482'));
      p.push(r(cx + 3, ey + 2, 1, 1, '#E59482'));
      p.push(r(cx - 1, ey + 3, 3, 1, O));
      p.push(r(cx, ey + 3, 1, 1, '#F7F2E7'));
    } else if (m === 'thoughtful') {
      p.push(r(cx - 3, ey + 1, 2, 1, O));
      p.push(r(cx + 2, ey + 1, 2, 1, O));
      p.push(r(cx - 1, ey + 3, 2, 1, O));
    } else if (m === 'determined') {
      p.push(r(cx - 3, ey - 1, 2, 1, O));
      p.push(r(cx + 2, ey - 1, 2, 1, O));
      p.push(r(cx - 3, ey, 2, 2, O));
      p.push(r(cx + 2, ey, 2, 2, O));
      p.push(r(cx - 3, ey, 1, 1, '#F7F2E7'));
      p.push(r(cx + 2, ey, 1, 1, '#F7F2E7'));
      p.push(r(cx - 1, ey + 3, 3, 1, O));
    } else if (style.eyes === 'wide') {
      p.push(r(cx - 3, ey, 2, 2, O));
      p.push(r(cx + 2, ey, 2, 2, O));
      p.push(r(cx - 3, ey, 1, 1, '#F7F2E7'));
      p.push(r(cx + 2, ey, 1, 1, '#F7F2E7'));
      p.push(r(cx - 1, ey + 3, 3, 1, O));
    } else if (style.eyes === 'calm') {
      p.push(r(cx - 3, ey, 2, 1, style.brow || O));
      p.push(r(cx + 2, ey, 2, 1, style.brow || O));
      p.push(r(cx - 3, ey + 1, 2, 1, O));
      p.push(r(cx + 2, ey + 1, 2, 1, O));
      p.push(r(cx, ey + 3, 2, 1, O));
    } else {
      // Standard warm expressive eyes
      p.push(r(cx - 3, ey, 2, 2, O));
      p.push(r(cx + 2, ey, 2, 2, O));
      p.push(r(cx - 2, ey, 1, 1, '#F7F2E7'));
      p.push(r(cx + 3, ey, 1, 1, '#F7F2E7'));
      p.push(r(cx - 1, ey + 3, 3, 1, O));
    }

    // Optional Glasses (round or square)
    if (style.glasses === 'round') {
      p.push(r(cx - 4, ey - 1, 4, 1, '#44506E'));
      p.push(r(cx + 1, ey - 1, 4, 1, '#44506E'));
      p.push(r(cx - 4, ey + 2, 4, 1, '#44506E'));
      p.push(r(cx + 1, ey + 2, 4, 1, '#44506E'));
      p.push(r(cx - 4, ey, 1, 2, '#44506E'));
      p.push(r(cx + 4, ey, 1, 2, '#44506E'));
      p.push(r(cx, ey, 1, 1, '#44506E'));
    } else if (style.glasses === 'square') {
      p.push(r(cx - 4, ey - 1, 4, 1, '#7A3E36'));
      p.push(r(cx + 1, ey - 1, 4, 1, '#7A3E36'));
      p.push(r(cx - 4, ey + 2, 4, 1, '#7A3E36'));
      p.push(r(cx + 1, ey + 2, 4, 1, '#7A3E36'));
      p.push(r(cx, ey, 1, 1, '#7A3E36'));
    }

    // Optional light facial hair
    if (style.beard === 'stubble') {
      p.push(r(cx - 3, ey + 4, 7, 1, 'rgba(32,36,58,0.32)'));
    } else if (style.beard === 'neat') {
      p.push(r(cx - 1, ey + 2, 3, 1, '#26212A'));
      p.push(r(cx - 1, ey + 4, 3, 1, '#26212A'));
    }
  }

  // Individual Character Drawing Builders (10 Completely Distinct Silhouettes)
  const CHARACTERS = {
    // 1. KENYA — AMINA (19): Straw sun hat, twin puffs, farm overalls over ochre tunic, green seedling & watering jug
    'ke-amina'(mood) {
      const p = [];
      const skin = '#784C36', shade = '#5A3625';
      p.push(r(8, 35, 12, 2, 'rgba(32,36,58,0.22)'));
      // Wide-brimmed woven straw sun hat
      p.push(r(8, 2, 12, 4, O), r(9, 3, 10, 2, '#E8C47C'));
      p.push(r(4, 5, 20, 3, O), r(5, 6, 18, 1, '#F2B66D'));
      p.push(r(9, 5, 10, 1, '#C65B46')); // red hat band
      // Side puffs peeking under hat
      p.push(r(7, 8, 2, 4, '#1B1620'), r(19, 8, 2, 4, '#1B1620'));
      // Face
      p.push(r(9, 7, 10, 9, O), r(10, 8, 8, 7, skin), r(10, 14, 8, 1, shade));
      drawEyesAndMouth(p, 13, 10, { eyes: 'wide', nose: true }, mood, shade);
      // Neck & rolled-sleeve ochre tunic + sage overalls
      p.push(r(12, 16, 4, 2, shade));
      p.push(r(9, 17, 10, 10, O), r(10, 18, 8, 8, '#F2B66D'));
      // Overalls bib & straps
      p.push(r(11, 18, 1, 4, '#4C7A57'), r(16, 18, 1, 4, '#4C7A57'));
      p.push(r(10, 21, 8, 7, '#4C7A57'), r(12, 22, 4, 2, '#355E43')); // front pocket
      // Arms
      if (mood === 'wave') {
        p.push(r(6, 13, 3, 6, O), r(7, 14, 1, 4, '#F2B66D'), r(7, 12, 2, 2, skin));
      } else {
        p.push(r(7, 18, 2, 7, O), r(8, 19, 1, 3, '#F2B66D'), r(8, 22, 1, 2, skin));
      }
      p.push(r(19, 18, 3, 7, O), r(20, 19, 1, 3, '#F2B66D'), r(20, 22, 1, 2, skin));
      // Legs & sturdy farm boots
      p.push(r(9, 27, 10, 7, O), r(10, 27, 3, 6, '#3D6347'), r(15, 27, 3, 6, '#3D6347'));
      p.push(r(13, 28, 2, 6, 'transparent'));
      p.push(r(9, 32, 4, 3, O), r(10, 33, 2, 1, '#5C3A28'));
      p.push(r(15, 32, 4, 3, O), r(16, 33, 2, 1, '#5C3A28'));
      // Prop: Yellow watering jug + tiny green plant sprout!
      p.push(r(21, 23, 5, 6, O), r(22, 24, 3, 4, '#F2B66D'), r(22, 22, 2, 1, '#B9DDF2'));
      p.push(r(4, 21, 3, 2, '#4C7A57'), r(5, 20, 1, 3, '#B9D6B2'));
      return p;
    },

    // 2. BANGLADESH — FARHANA (22): Long wavy hair, flowing dupatta scarf, flared burgundy kurta, sewing spool & notebook
    'bd-farhana'(mood) {
      const p = [];
      const skin = '#95644A', shade = '#784E37';
      p.push(r(8, 35, 12, 2, 'rgba(32,36,58,0.22)'));
      // Long flowing dark wavy hair behind
      p.push(r(7, 5, 14, 16, O), r(8, 6, 12, 14, '#1B1621'));
      p.push(r(6, 11, 2, 9, '#1B1621'), r(20, 11, 2, 8, '#1B1621'));
      // Slender oval face
      p.push(r(9, 6, 10, 10, O), r(10, 7, 8, 8, skin), r(10, 14, 8, 1, shade));
      // Side-parted hair bangs
      p.push(r(9, 6, 10, 2, '#1B1621'), r(10, 8, 3, 1, '#1B1621'));
      drawEyesAndMouth(p, 13, 10, { eyes: 'wide', nose: false }, mood, shade);
      // Neck
      p.push(r(12, 16, 4, 2, shade));
      // Flared burgundy embroidered kurta tunic
      p.push(r(9, 17, 10, 7, O), r(10, 18, 8, 6, '#B84B5B'));
      p.push(r(8, 23, 12, 7, O), r(9, 24, 10, 5, '#B84B5B'));
      p.push(r(9, 28, 10, 1, '#F2B66D')); // gold border hem
      // Flowing cream dupatta shawl across shoulder
      p.push(r(9, 17, 4, 9, '#F7F2E7'), r(10, 25, 3, 4, '#F7F2E7'), r(10, 18, 1, 9, '#F2B66D'));
      // Arms
      if (mood === 'wave') {
        p.push(r(6, 12, 3, 6, O), r(7, 13, 1, 4, '#B84B5B'), r(7, 11, 2, 2, skin));
      } else {
        p.push(r(7, 18, 2, 7, O), r(8, 19, 1, 4, '#B84B5B'), r(8, 23, 1, 2, skin));
      }
      p.push(r(19, 18, 3, 7, O), r(20, 19, 1, 4, '#B84B5B'), r(20, 23, 1, 2, skin));
      // Fitted trousers & sandals
      p.push(r(10, 29, 3, 6, O), r(11, 30, 1, 4, '#2B3A4E'));
      p.push(r(15, 29, 3, 6, O), r(16, 30, 1, 4, '#2B3A4E'));
      p.push(r(10, 34, 3, 1, '#F2B66D'), r(15, 34, 3, 1, '#F2B66D'));
      // Prop: Pattern notebook + thread spool
      p.push(r(20, 22, 5, 6, O), r(21, 23, 3, 4, '#F7F2E7'), r(22, 23, 2, 2, '#B9DDF2'));
      p.push(r(22, 20, 3, 2, '#F2B66D'));
      return p;
    },

    // 3. SOUTH KOREA — JIHUN (27): Tall frame, messy tousled hair, round glasses, oversized navy cardigan, messenger bag, laptop & coffee cup
    'kr-jihun'(mood) {
      const p = [];
      const skin = '#EAC5AC', shade = '#CFA488';
      p.push(r(7, 35, 14, 2, 'rgba(32,36,58,0.22)'));
      // Tall messy bangs hairstyle
      p.push(r(8, 2, 12, 5, O), r(9, 3, 10, 4, '#222638'));
      p.push(r(8, 5, 2, 4, '#222638'), r(18, 5, 2, 4, '#222638'));
      // Face (taller proportion)
      p.push(r(9, 5, 10, 9, O), r(10, 6, 8, 7, skin), r(10, 12, 8, 1, shade));
      // Tousled bangs strands over forehead
      p.push(r(10, 5, 2, 2, '#222638'), r(13, 5, 2, 2, '#222638'), r(16, 5, 2, 2, '#222638'));
      drawEyesAndMouth(p, 13, 8, { eyes: 'calm', glasses: 'round', nose: false }, mood, shade);
      // Neck & white tee + oversized knit cardigan
      p.push(r(12, 14, 4, 2, shade));
      p.push(r(8, 15, 12, 12, O), r(9, 16, 10, 10, '#466482'));
      p.push(r(12, 16, 4, 9, '#F7F2E7')); // inner shirt
      // Crossbody messenger bag strap
      p.push(r(10, 16, 1, 2, '#20243A'), r(11, 18, 1, 2, '#20243A'), r(12, 20, 1, 2, '#20243A'), r(13, 22, 1, 2, '#20243A'), r(14, 24, 2, 2, '#20243A'));
      // Relaxed arms
      if (mood === 'wave') {
        p.push(r(5, 11, 3, 6, O), r(6, 12, 1, 4, '#466482'), r(6, 10, 2, 2, skin));
      } else {
        p.push(r(6, 16, 2, 9, O), r(7, 17, 1, 6, '#466482'), r(7, 23, 1, 2, skin));
      }
      p.push(r(20, 16, 2, 9, O), r(20, 17, 1, 6, '#466482'), r(20, 23, 1, 2, skin));
      // Long straight charcoal pants & cream sneakers
      p.push(r(9, 26, 10, 8, O), r(10, 27, 3, 6, '#2A2F42'), r(15, 27, 3, 6, '#2A2F42'));
      p.push(r(13, 28, 2, 6, 'transparent'));
      p.push(r(9, 33, 4, 2, O), r(10, 33, 2, 1, '#F7F2E7'));
      p.push(r(15, 33, 4, 2, O), r(16, 33, 2, 1, '#F7F2E7'));
      // Prop: Silver laptop under right arm + warm coffee cup in left hand
      p.push(r(21, 21, 5, 6, O), r(22, 22, 3, 4, '#B9DDF2'));
      p.push(r(4, 22, 3, 4, O), r(5, 23, 1, 2, '#F7F2E7'), r(5, 22, 1, 1, '#B86B4B'));
      return p;
    },

    // 4. GERMANY — TARIK (24): Broad athletic shoulders, short curly fade + stubble, technician jacket with orange safety stripes, helmet & wrench
    'de-tarik'(mood) {
      const p = [];
      const skin = '#C8987A', shade = '#A6785C';
      p.push(r(7, 35, 14, 2, 'rgba(32,36,58,0.24)'));
      // Short curly textured fade hair
      p.push(r(9, 2, 10, 4, O), r(10, 3, 8, 3, '#1C1924'));
      p.push(r(9, 4, 1, 2, '#1C1924'), r(18, 4, 1, 2, '#1C1924'));
      // Square jaw face
      p.push(r(9, 5, 10, 10, O), r(10, 6, 8, 8, skin), r(10, 13, 8, 1, shade));
      drawEyesAndMouth(p, 13, 9, { eyes: 'standard', nose: true, beard: 'stubble' }, mood, shade);
      // Broad technician work jacket with reflective orange/sky trim
      p.push(r(11, 15, 6, 2, shade));
      p.push(r(7, 16, 14, 11, O), r(8, 17, 12, 9, '#314F4B'));
      p.push(r(8, 22, 12, 2, '#F2B66D')); // safety accent band
      p.push(r(13, 17, 2, 9, '#20243A')); // zipper line
      p.push(r(9, 19, 3, 2, '#B9DDF2')); // chest pocket
      // Arms
      if (mood === 'wave') {
        p.push(r(4, 11, 3, 7, O), r(5, 12, 1, 5, '#314F4B'), r(5, 10, 2, 2, skin));
      } else {
        p.push(r(5, 17, 3, 8, O), r(6, 18, 1, 5, '#314F4B'), r(6, 23, 1, 2, skin));
      }
      p.push(r(20, 17, 3, 8, O), r(21, 18, 1, 5, '#314F4B'), r(21, 23, 1, 2, skin));
      // Sturdy work pants & brown boots
      p.push(r(8, 26, 12, 8, O), r(9, 27, 4, 6, '#273046'), r(15, 27, 4, 6, '#273046'));
      p.push(r(13, 28, 2, 6, 'transparent'));
      p.push(r(8, 33, 5, 2, O), r(9, 33, 3, 1, '#7A4E32'));
      p.push(r(15, 33, 5, 2, O), r(16, 33, 3, 1, '#7A4E32'));
      // Prop: Wrench raised in right hand + yellow safety hard hat at side
      p.push(r(22, 15, 3, 10, O), r(23, 16, 1, 8, '#B9DDF2'), r(21, 14, 5, 2, '#B9DDF2'));
      return p;
    },

    // 5. UKRAINE — OLENA (18): Petite frame, knit beret, wavy chestnut hair, fluttering yellow scarf, long blue wool coat, tall wooden cello!
    'ua-olena'(mood) {
      const p = [];
      const skin = '#F0D0BC', shade = '#D4B09A';
      p.push(r(7, 35, 16, 2, 'rgba(32,36,58,0.22)'));
      // Tall wooden Cello standing beside her (iconic silhouette!)
      p.push(r(21, 9, 2, 23, O), r(21, 10, 1, 21, '#7D492A'));
      p.push(r(19, 17, 6, 13, O), r(20, 18, 4, 11, '#A86238'), r(21, 19, 2, 9, '#C47B48'));
      p.push(r(21, 11, 1, 18, '#F7F2E7')); // cello strings
      // Knit beret hat
      p.push(r(7, 3, 11, 4, O), r(8, 4, 9, 2, '#F2B66D'), r(11, 2, 2, 1, O));
      // Shoulder-length wavy chestnut hair
      p.push(r(6, 6, 12, 11, O), r(7, 7, 10, 9, '#845D3E'));
      // Youthful face
      p.push(r(8, 7, 9, 9, O), r(9, 8, 7, 7, skin), r(9, 14, 7, 1, shade));
      p.push(r(8, 7, 3, 2, '#845D3E'));
      drawEyesAndMouth(p, 12, 10, { eyes: 'wide', nose: false }, mood, shade);
      // Warm yellow scarf with fluttering tail
      p.push(r(8, 16, 9, 3, O), r(9, 17, 7, 1, '#F2B66D'));
      p.push(r(5, 18, 3, 4, O), r(6, 19, 1, 2, '#F2B66D'));
      // Long buttoned slate-blue wool winter coat (distinctive long A-line coat)
      p.push(r(7, 18, 11, 13, O), r(8, 19, 9, 11, '#4E7AA8'));
      p.push(r(12, 20, 1, 9, '#20243A')); // coat buttons
      p.push(r(12, 21, 1, 1, '#F7F2E7'), r(12, 24, 1, 1, '#F7F2E7'), r(12, 27, 1, 1, '#F7F2E7'));
      // Left arm
      if (mood === 'wave') {
        p.push(r(4, 13, 3, 6, O), r(5, 14, 1, 4, '#4E7AA8'), r(5, 12, 2, 2, skin));
      } else {
        p.push(r(5, 19, 2, 7, O), r(6, 20, 1, 4, '#4E7AA8'), r(6, 24, 1, 2, skin));
      }
      // Boots peeking beneath long coat
      p.push(r(8, 31, 4, 4, O), r(9, 32, 2, 2, '#4A3128'));
      p.push(r(13, 31, 4, 4, O), r(14, 32, 2, 2, '#4A3128'));
      return p;
    },

    // 6. BRAZIL — LUCAS (20): Big voluminous afro-curly hair, headphones around neck, open green photographer vest, retro camera, cargo pants
    'br-lucas'(mood) {
      const p = [];
      const skin = '#A47152', shade = '#84573D';
      p.push(r(7, 35, 14, 2, 'rgba(32,36,58,0.22)'));
      // Iconic voluminous curly afro silhouette
      p.push(r(6, 1, 16, 10, O), r(7, 2, 14, 8, '#1E1A22'));
      p.push(r(5, 3, 2, 6, O), r(21, 3, 2, 6, O), r(6, 4, 16, 4, '#2A2430'));
      // Face
      p.push(r(9, 6, 10, 9, O), r(10, 7, 8, 7, skin), r(10, 13, 8, 1, shade));
      drawEyesAndMouth(p, 13, 9, { eyes: 'wide', nose: true }, mood, shade);
      // Headphones resting around neck
      p.push(r(9, 15, 3, 3, O), r(10, 16, 1, 1, '#F2B66D'));
      p.push(r(16, 15, 3, 3, O), r(17, 16, 1, 1, '#F2B66D'));
      // Open olive photographer vest over cream graphic tee
      p.push(r(8, 16, 12, 10, O), r(9, 17, 10, 8, '#F7F2E7'));
      p.push(r(9, 17, 3, 8, '#4D7F5C'), r(16, 17, 3, 8, '#4D7F5C'));
      // Retro camera hanging prominently at chest!
      p.push(r(11, 19, 6, 5, O), r(12, 20, 4, 3, '#3E465E'), r(13, 20, 2, 2, '#B9DDF2'), r(12, 18, 2, 1, '#F2B66D'));
      // Arms (short sleeves)
      if (mood === 'wave') {
        p.push(r(5, 11, 3, 6, O), r(6, 12, 1, 4, skin));
      } else {
        p.push(r(6, 17, 2, 7, O), r(7, 18, 1, 2, '#F7F2E7'), r(7, 20, 1, 3, skin));
      }
      p.push(r(20, 17, 2, 7, O), r(20, 18, 1, 2, '#F7F2E7'), r(20, 20, 1, 3, skin));
      // Relaxed cargo pants & high-top sneakers
      p.push(r(8, 25, 12, 8, O), r(9, 26, 4, 6, '#3D4B63'), r(15, 26, 4, 6, '#3D4B63'));
      p.push(r(13, 27, 2, 6, 'transparent'));
      p.push(r(8, 32, 5, 3, O), r(9, 33, 3, 1, '#F2B66D'));
      p.push(r(15, 32, 5, 3, O), r(16, 33, 3, 1, '#F2B66D'));
      return p;
    },

    // 7. SOUTH AFRICA — THABO (23): Tall lean build, short locs/twists, neat mustache, turtleneck + vest, blueprint tube slung on back!
    'za-thabo'(mood) {
      const p = [];
      const skin = '#6A4431', shade = '#4E3021';
      p.push(r(7, 35, 14, 2, 'rgba(32,36,58,0.22)'));
      // Diagonal architectural blueprint tube slung across back!
      p.push(r(18, 5, 4, 14, O), r(19, 6, 2, 12, '#F7F2E7'), r(19, 5, 2, 2, '#F2B66D'));
      // Short locs/twists crown
      p.push(r(8, 2, 11, 5, O), r(9, 3, 2, 3, '#1A1820'), r(12, 2, 2, 4, '#1A1820'), r(15, 3, 2, 3, '#1A1820'));
      // Lean face
      p.push(r(9, 5, 9, 10, O), r(10, 6, 7, 8, skin), r(10, 13, 7, 1, shade));
      drawEyesAndMouth(p, 13, 8, { eyes: 'calm', nose: true, beard: 'neat' }, mood, shade);
      // Warm terracotta turtleneck + sage tailored vest
      p.push(r(11, 14, 5, 3, '#C26C4A'));
      p.push(r(8, 16, 11, 11, O), r(9, 17, 9, 9, '#B9D6B2'));
      p.push(r(11, 17, 5, 3, '#C26C4A')); // turtleneck collar
      p.push(r(13, 20, 1, 6, '#20243A'));
      // Arms
      if (mood === 'wave') {
        p.push(r(5, 11, 3, 6, O), r(6, 12, 1, 4, '#C26C4A'), r(6, 10, 2, 2, skin));
      } else {
        p.push(r(6, 17, 2, 8, O), r(7, 18, 1, 5, '#C26C4A'), r(7, 23, 1, 2, skin));
      }
      p.push(r(19, 17, 2, 8, O), r(19, 18, 1, 5, '#C26C4A'), r(19, 23, 1, 2, skin));
      // Tall slim trousers & dark shoes
      p.push(r(9, 26, 9, 8, O), r(10, 27, 3, 6, '#263445'), r(14, 27, 3, 6, '#263445'));
      p.push(r(13, 28, 1, 6, 'transparent'));
      p.push(r(9, 33, 4, 2, O), r(10, 33, 2, 1, '#F7F2E7'));
      p.push(r(14, 33, 4, 2, O), r(15, 33, 2, 1, '#F7F2E7'));
      return p;
    },

    // 8. INDIA — ANANYA (21): Twin low braids, square glasses, mustard cardigan over teal kurta & long skirt, stack of books
    'in-ananya'(mood) {
      const p = [];
      const skin = '#A27052', shade = '#82563C';
      p.push(r(7, 35, 14, 2, 'rgba(32,36,58,0.22)'));
      // Twin low braids falling on both sides
      p.push(r(6, 8, 3, 14, O), r(7, 9, 1, 11, '#1B161E'), r(7, 20, 1, 1, '#F2B66D'));
      p.push(r(19, 8, 3, 14, O), r(20, 9, 1, 11, '#1B161E'), r(20, 20, 1, 1, '#F2B66D'));
      // Hair crown & rounded face
      p.push(r(8, 4, 12, 4, O), r(9, 5, 10, 3, '#1B161E'));
      p.push(r(9, 7, 10, 9, O), r(10, 8, 8, 7, skin), r(10, 14, 8, 1, shade));
      drawEyesAndMouth(p, 13, 10, { eyes: 'wide', glasses: 'square', nose: false }, mood, shade);
      // Mustard cardigan over teal kurta + long flared skirt
      p.push(r(12, 16, 4, 2, shade));
      p.push(r(8, 17, 12, 8, O), r(9, 18, 10, 6, '#F2B66D'));
      p.push(r(12, 18, 4, 6, '#3B7278')); // inner kurta
      p.push(r(7, 24, 14, 9, O), r(8, 25, 12, 7, '#2E5B63'), r(8, 30, 12, 1, '#F2B66D'));
      // Arms
      if (mood === 'wave') {
        p.push(r(5, 12, 3, 6, O), r(6, 13, 1, 4, '#F2B66D'), r(6, 11, 2, 2, skin));
      } else {
        p.push(r(6, 18, 2, 6, O), r(7, 19, 1, 4, '#F2B66D'), r(7, 23, 1, 1, skin));
      }
      // Stack of university economics books held at right side
      p.push(r(19, 19, 6, 7, O), r(20, 20, 4, 2, '#B9DDF2'), r(20, 22, 4, 2, '#C85A68'), r(20, 24, 4, 1, '#F7F2E7'));
      // Sandals
      p.push(r(10, 33, 3, 2, O), r(15, 33, 3, 2, O));
      return p;
    },

    // 9. MEXICO — ELENA (31): Crown braid with colorful ribbon, warm adult silhouette, wide triangular Oaxaca woven poncho, dyed yarn basket
    'mx-elena'(mood) {
      const p = [];
      const skin = '#BE8C6A', shade = '#9C6D4F';
      p.push(r(6, 35, 16, 2, 'rgba(32,36,58,0.24)'));
      // Crown braided updo woven with vibrant ribbon
      p.push(r(8, 2, 12, 5, O), r(9, 3, 10, 3, '#1C171E'));
      p.push(r(10, 3, 2, 1, '#F2B66D'), r(13, 3, 2, 1, '#C84B4B'), r(16, 3, 2, 1, '#B9D6B2'));
      // Warm face
      p.push(r(9, 6, 10, 9, O), r(10, 7, 8, 7, skin), r(10, 13, 8, 1, shade));
      drawEyesAndMouth(p, 13, 9, { eyes: 'standard', nose: true }, mood, shade);
      // Iconic wide triangular woven Oaxaca poncho with geometric pattern!
      p.push(r(8, 16, 12, 3, O), r(6, 18, 16, 4, O), r(5, 21, 18, 5, O));
      p.push(r(9, 17, 10, 2, '#B44B48'), r(7, 19, 14, 3, '#B44B48'), r(6, 22, 16, 3, '#B44B48'));
      // Woven geometric diamond stripe across poncho
      p.push(r(7, 21, 14, 1, '#F2B66D'), r(9, 20, 2, 1, '#F7F2E7'), r(13, 20, 2, 1, '#F7F2E7'), r(17, 20, 2, 1, '#F7F2E7'));
      p.push(r(6, 24, 16, 1, '#B9D6B2'));
      // Wave arm peeking from poncho
      if (mood === 'wave') {
        p.push(r(3, 13, 3, 6, O), r(4, 14, 1, 3, '#F7F2E7'), r(4, 12, 2, 2, skin));
      }
      // Flowing navy woven skirt & shoes
      p.push(r(8, 26, 12, 7, O), r(9, 27, 10, 5, '#2E475C'), r(9, 31, 10, 1, '#F2B66D'));
      p.push(r(9, 33, 4, 2, O), r(15, 33, 4, 2, O));
      // Prop: Basket with dyed yarn balls
      p.push(r(20, 24, 6, 5, O), r(21, 25, 4, 3, '#D8A86C'));
      p.push(r(21, 23, 2, 2, '#B9DDF2'), r(23, 23, 2, 2, '#F2B66D'));
      return p;
    },

    // 10. AUSTRALIA — JARRAH (24): Tall poised silhouette, asymmetrical wavy hair + clip, gallery blazer over terracotta tee, wide trousers, art portfolio
    'au-jarrah'(mood) {
      const p = [];
      const skin = '#8C5E44', shade = '#6E4631';
      p.push(r(7, 35, 14, 2, 'rgba(32,36,58,0.22)'));
      // Asymmetrical wavy hair (longer on left, tucked on right) + gold hair clip
      p.push(r(7, 3, 13, 6, O), r(8, 4, 11, 4, '#211B20'));
      p.push(r(6, 7, 4, 10, O), r(7, 8, 2, 8, '#211B20'));
      p.push(r(17, 7, 3, 6, O), r(18, 8, 1, 4, '#211B20'));
      p.push(r(16, 6, 2, 1, '#F2B66D')); // gold hair clip
      // Face
      p.push(r(9, 6, 9, 9, O), r(10, 7, 7, 7, skin), r(10, 13, 7, 1, shade));
      drawEyesAndMouth(p, 13, 9, { eyes: 'calm', nose: true }, mood, shade);
      // Structured gallery blazer over warm terracotta shirt
      p.push(r(11, 15, 5, 2, shade));
      p.push(r(8, 16, 11, 10, O), r(9, 17, 9, 8, '#3B4D66'));
      p.push(r(12, 17, 3, 7, '#D97C54')); // inner terracotta tee
      p.push(r(11, 17, 1, 4, '#F7F2E7'), r(15, 17, 1, 4, '#F7F2E7')); // blazer lapels
      // Arms
      if (mood === 'wave') {
        p.push(r(5, 11, 3, 6, O), r(6, 12, 1, 4, '#3B4D66'), r(6, 10, 2, 2, skin));
      } else {
        p.push(r(6, 17, 2, 8, O), r(7, 18, 1, 5, '#3B4D66'), r(7, 23, 1, 2, skin));
      }
      p.push(r(19, 17, 2, 8, O), r(19, 18, 1, 5, '#3B4D66'), r(19, 23, 1, 2, skin));
      // Wide-leg dark charcoal trousers & shoes
      p.push(r(8, 25, 11, 9, O), r(9, 26, 4, 7, '#2A2838'), r(14, 26, 4, 7, '#2A2838'));
      p.push(r(13, 29, 1, 5, 'transparent'));
      p.push(r(9, 33, 4, 2, O), r(14, 33, 4, 2, O));
      // Prop: Large navy gallery art portfolio case!
      p.push(r(20, 21, 6, 9, O), r(21, 22, 4, 7, '#20243A'), r(22, 20, 2, 1, '#F2B66D'), r(22, 24, 2, 3, '#E08E62'));
      return p;
    }
  };

  MAG.renderPixelCharacterSVG = function (storyId, mood, label) {
    const builder = CHARACTERS[storyId] || CHARACTERS['ke-amina'];
    const parts = builder(mood || 'neutral');
    return `
      <svg class="px-char-svg mood-${mood || 'neutral'}" viewBox="0 0 28 38" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" role="img" aria-label="${label || '픽셀 캐릭터'}">
        ${parts.join('')}
      </svg>
    `;
  };
})(window);


/* ==================== js\magazine\map.js ==================== */
/**
 * 8 BILLION STORIES — EXPLORE: THE PIXEL WORLD MAP
 * Native-pixelated pastel retro world map renderer:
 * - Pastel Sky Blue ocean (#B9DDF2) with gentle pixel wave glints
 * - Pixelated Sage Green (#B9D6B2) & Cream (#F7F2E7) continents built from EBS.WORLD_LANDMASSES
 * - Decorative pixel clouds, twinkling 4-point stars, and a tiny pastel ringed planet
 * - Crisp 8-bit country markers + reusable EBS.PixelTraveler standing beside the active country
 * - Hover shows country name tooltip; click navigates directly to ONE DAY, ONE LIFE story
 */
(function (global) {
  const MAG = (global.EBS_MAG = global.EBS_MAG || {});

  const GRID_W = 280;
  const GRID_H = 128;

  let baseLayer = null;

  function projectEquirect(lon, lat, w, h) {
    const x = ((lon + 180) / 360) * w;
    const minLat = -58;
    const maxLat = 78;
    const clamped = Math.max(minLat, Math.min(maxLat, lat));
    const y = ((maxLat - clamped) / (maxLat - minLat)) * h;
    return [x, y];
  }

  function buildPixelBaseMap() {
    if (baseLayer) return baseLayer;

    const off = document.createElement('canvas');
    off.width = GRID_W;
    off.height = GRID_H;
    const ctx = off.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    // 1. Pastel Sky Blue ocean (#B9DDF2) with gentle latitude tint bands
    ctx.fillStyle = '#B9DDF2';
    ctx.fillRect(0, 0, GRID_W, GRID_H);

    ctx.fillStyle = '#AED5EC';
    ctx.fillRect(0, 0, GRID_W, 18);
    ctx.fillRect(0, GRID_H - 18, GRID_W, 18);

    // Subtle pixel dot graticule
    ctx.fillStyle = 'rgba(32, 36, 58, 0.08)';
    for (let x = 20; x < GRID_W; x += 24) {
      for (let y = 12; y < GRID_H; y += 6) {
        ctx.fillRect(x, y, 1, 1);
      }
    }
    for (let y = 20; y < GRID_H; y += 22) {
      for (let x = 8; x < GRID_W; x += 6) {
        ctx.fillRect(x, y, 1, 1);
      }
    }

    // 2. Rasterize real continent landmasses cleanly onto pixel grid
    const maskCanvas = document.createElement('canvas');
    maskCanvas.width = GRID_W;
    maskCanvas.height = GRID_H;
    const mctx = maskCanvas.getContext('2d');
    mctx.imageSmoothingEnabled = false;

    const landmasses = (global.EBS && global.EBS.WORLD_LANDMASSES) || [];
    landmasses.forEach((poly) => {
      mctx.fillStyle = poly.biome === 'arid' || poly.biome === 'savanna' ? '#020000' : '#010000';
      mctx.beginPath();
      poly.points.forEach(([lon, lat], idx) => {
        const [px, py] = projectEquirect(lon, lat, GRID_W, GRID_H);
        if (idx === 0) mctx.moveTo(Math.round(px), Math.round(py));
        else mctx.lineTo(Math.round(px), Math.round(py));
      });
      mctx.closePath();
      mctx.fill();
    });

    const maskData = mctx.getImageData(0, 0, GRID_W, GRID_H).data;
    const grid = new Uint8Array(GRID_W * GRID_H);
    for (let i = 0; i < GRID_W * GRID_H; i++) {
      grid[i] = maskData[i * 4];
    }

    // Paint pixelated continents: Sage Green (#B9D6B2), warm Cream-Sand (#ECE4CC / #F7F2E7), crisp coastline shadow
    for (let y = 0; y < GRID_H; y++) {
      for (let x = 0; x < GRID_W; x++) {
        const v = grid[y * GRID_W + x];
        if (!v) continue;

        const n = y > 0 ? grid[(y - 1) * GRID_W + x] : 0;
        const s = y < GRID_H - 1 ? grid[(y + 1) * GRID_W + x] : 0;
        const w = x > 0 ? grid[y * GRID_W + (x - 1)] : 0;
        const e = x < GRID_W - 1 ? grid[y * GRID_W + (x + 1)] : 0;
        const isCoast = !n || !s || !w || !e;

        if (!s) {
          // Southern pixel drop shadow in ocean
          if (y + 1 < GRID_H) {
            ctx.fillStyle = '#8FB7CF';
            ctx.fillRect(x, y + 1, 1, 1);
          }
        }

        if (isCoast) {
          ctx.fillStyle = '#6D8C6B';
        } else if (v === 2) {
          // Warm cream-sand savanna/arid biome with subtle pixel dither
          ctx.fillStyle = (x + y) % 3 === 0 ? '#EFE7D2' : '#E3D9BD';
        } else {
          // Soft pastel Sage Green with gentle pixel highlight dither
          ctx.fillStyle = (x + y) % 5 === 0 ? '#CBE2C5' : '#B9D6B2';
        }
        ctx.fillRect(x, y, 1, 1);
      }
    }

    // Subtle crisp border foam along northern coast
    for (let y = 1; y < GRID_H; y++) {
      for (let x = 0; x < GRID_W; x++) {
        if (grid[y * GRID_W + x] && !grid[(y - 1) * GRID_W + x]) {
          ctx.fillStyle = '#E5F2FA';
          ctx.fillRect(x, y - 1, 1, 1);
        }
      }
    }

    baseLayer = off;
    return baseLayer;
  }

  function drawPixelCloud(ctx, x, y, s) {
    ctx.fillStyle = '#F7F2E7';
    ctx.fillRect(x + 2 * s, y, 5 * s, s);
    ctx.fillRect(x + s, y + s, 7 * s, s);
    ctx.fillRect(x, y + 2 * s, 9 * s, s);
    ctx.fillStyle = '#DDEBF4';
    ctx.fillRect(x + s, y + 3 * s, 7 * s, s);
  }

  function drawPixelStar(ctx, x, y, s, bright) {
    ctx.fillStyle = bright ? '#F7F2E7' : '#F2B66D';
    ctx.fillRect(x, y - s, s, 3 * s);
    ctx.fillRect(x - s, y, 3 * s, s);
    if (bright) {
      ctx.fillStyle = '#F2B66D';
      ctx.fillRect(x, y, s, s);
    }
  }

  function drawMiniPlanet(ctx, x, y, s) {
    // Tiny decorative pastel planet in ocean corner
    ctx.fillStyle = '#F2B66D';
    ctx.fillRect(x + s, y, 3 * s, 5 * s);
    ctx.fillRect(x, y + s, 5 * s, 3 * s);
    ctx.fillStyle = '#F7F2E7';
    ctx.fillRect(x + s, y + s, s, s);
    // Pixel ring
    ctx.fillStyle = '#20243A';
    ctx.fillRect(x - 2 * s, y + 3 * s, 2 * s, s);
    ctx.fillRect(x + 5 * s, y + s, 2 * s, s);
    ctx.fillStyle = '#F7F2E7';
    ctx.fillRect(x - s, y + 2 * s, 7 * s, s);
  }

  MAG.WorldMap = {
    render(canvas, opts) {
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const w = canvas.width;
      const h = canvas.height;
      const tick = (opts && opts.tick) || 0;
      const hoverId = (opts && opts.hoverId) || null;
      const visitedSet = new Set((opts && opts.visitedCountries) || []);
      const countries = MAG.COUNTRIES || [];

      ctx.imageSmoothingEnabled = false;

      // 1. Blit pre-rendered pixelated world base map crisp & sharp
      const base = buildPixelBaseMap();
      ctx.drawImage(base, 0, 0, GRID_W, GRID_H, 0, 0, w, h);

      // 2. Gentle pixel wave glints in the ocean
      const waveShift = Math.floor(tick / 18) % 8;
      ctx.fillStyle = 'rgba(247, 242, 231, 0.55)';
      const waves = [
        [150, 260], [320, 380], [640, 355], [880, 405], [990, 175], [210, 165]
      ];
      waves.forEach(([wx, wy], i) => {
        const dx = ((waveShift + i * 2) % 6) * 2;
        ctx.fillRect(wx + dx, wy, 12, 3);
        ctx.fillRect(wx + dx + 16, wy + 3, 8, 3);
      });

      // 3. Decorative pixel clouds, twinkling stars, and tiny pastel planet around map edges
      const drift = Math.floor(tick / 14) % 24;
      drawPixelCloud(ctx, 28 + drift, 24, 4);
      drawPixelCloud(ctx, w - 120 - Math.floor(drift * 0.7), 34, 4);
      drawPixelCloud(ctx, 56 + Math.floor(drift * 0.5), h - 54, 3);

      const starFlash = Math.floor(tick / 20) % 2 === 0;
      drawPixelStar(ctx, 42, 92, 3, starFlash);
      drawPixelStar(ctx, w - 44, 118, 3, !starFlash);
      drawPixelStar(ctx, w - 68, h - 42, 3, starFlash);
      drawPixelStar(ctx, 134, h - 34, 2, !starFlash);

      drawMiniPlanet(ctx, w - 82, h - 86, 4);

      // 4. Draw all 10 country pixel markers
      const bob = Math.round(Math.sin(tick * 0.08) * 2);

      countries.forEach((c) => {
        const [mx, my] = projectEquirect(c.lon, c.lat, w, h);
        const rx = Math.round(mx);
        const ry = Math.round(my);
        const isHover = c.id === hoverId;
        const isVisited = visitedSet.has(c.id);

        ctx.save();

        // Pixel shadow under marker
        ctx.fillStyle = 'rgba(32, 36, 58, 0.25)';
        ctx.fillRect(rx - 6, ry + 5, 12, 4);

        const pinY = isHover ? ry - 4 + bob : ry;

        // Crisp 8-bit square pixel pin
        const size = isHover ? 16 : 12;
        const half = size / 2;

        // Outer Deep Navy pixel border
        ctx.fillStyle = '#20243A';
        ctx.fillRect(rx - half - 2, pinY - half - 2, size + 4, size + 4);

        // Pin fill: Visited = Sage-Teal, Published = Soft Orange, Upcoming = Cream
        if (isHover) {
          ctx.fillStyle = '#F2B66D';
        } else if (isVisited) {
          ctx.fillStyle = '#73A985';
        } else if (c.hasFullStory) {
          ctx.fillStyle = '#F2B66D';
        } else {
          ctx.fillStyle = '#F7F2E7';
        }
        ctx.fillRect(rx - half, pinY - half, size, size);

        // Inner pixel highlight glint
        ctx.fillStyle = '#F7F2E7';
        ctx.fillRect(rx - half + 2, pinY - half + 2, 3, 3);

        // If visited, tiny dark pixel checkmark/dot center
        if (isVisited && !isHover) {
          ctx.fillStyle = '#20243A';
          ctx.fillRect(rx - 2, pinY - 1, 4, 4);
        }

        // Tiny Pixel Traveler standing beside the hovered country!
        if (isHover && global.EBS && global.EBS.PixelTraveler) {
          global.EBS.PixelTraveler.draw(ctx, rx + 18, pinY + 8, 1.35, {
            pose: 'wave',
            facing: -1,
            timeSec: tick / 30,
            groundShadow: true
          });
        }

        ctx.restore();
      });

      // 5. Crisp hover tooltip box (only on hovered country, plus subtle always-on compact name tags)
      countries.forEach((c) => {
        const [mx, my] = projectEquirect(c.lon, c.lat, w, h);
        const rx = Math.round(mx);
        const ry = Math.round(my);
        const isHover = c.id === hoverId;
        const st = MAG.getStoryByCountryId(c.id);

        ctx.save();
        ctx.font = isHover
          ? '700 13px "Galmuri11", "Noto Sans KR", sans-serif'
          : '400 11px "Galmuri11", "Noto Sans KR", sans-serif';

        const text = isHover
          ? `${c.nameKo} (${c.nameEn})${st ? ` · ${st.name}` : ''}`
          : c.nameKo;
        const tw = ctx.measureText(text).width;
        const padX = isHover ? 10 : 6;
        const boxW = Math.ceil(tw + padX * 2);
        const boxH = isHover ? 26 : 19;

        let bx = Math.round(rx - boxW / 2);
        let by = ry + 13;

        // Prevent close-neighbor label overlaps (UA/DE, BD/IN)
        if (c.id === 'UA' || c.id === 'BD') by = ry - boxH - 13;
        if (c.id === 'IN') {
          bx = rx - boxW - 10;
          by = ry - 6;
        }
        if (c.id === 'BD') {
          bx = rx + 10;
          by = ry - 18;
        }
        if (isHover) {
          by = ry - boxH - 18;
          if (by < 8) by = ry + 16;
        }
        bx = Math.max(8, Math.min(w - boxW - 8, bx));

        if (isHover) {
          // 8-bit dark navy tooltip box with cream text & hard offset shadow
          ctx.fillStyle = 'rgba(32, 36, 58, 0.35)';
          ctx.fillRect(bx + 3, by + 3, boxW, boxH);
          ctx.fillStyle = '#20243A';
          ctx.fillRect(bx, by, boxW, boxH);
          ctx.strokeStyle = '#F2B66D';
          ctx.lineWidth = 2;
          ctx.strokeRect(bx + 1, by + 1, boxW - 2, boxH - 2);
          ctx.fillStyle = '#F7F2E7';
          ctx.textBaseline = 'middle';
          ctx.fillText(text, bx + padX, by + boxH / 2 + 1);
        } else {
          ctx.fillStyle = 'rgba(247, 242, 231, 0.92)';
          ctx.fillRect(bx, by, boxW, boxH);
          ctx.strokeStyle = 'rgba(32, 36, 58, 0.45)';
          ctx.lineWidth = 1;
          ctx.strokeRect(bx + 0.5, by + 0.5, boxW - 1, boxH - 1);
          ctx.fillStyle = '#20243A';
          ctx.textBaseline = 'middle';
          ctx.fillText(text, bx + padX, by + boxH / 2 + 0.5);
        }
        ctx.restore();
      });
    },

    hitTest(canvas, normX, normY) {
      if (!canvas) return null;
      const w = canvas.width;
      const h = canvas.height;
      const mx = normX * w;
      const my = normY * h;
      let closest = null;
      let bestDist = 32;

      (MAG.COUNTRIES || []).forEach((c) => {
        const [px, py] = projectEquirect(c.lon, c.lat, w, h);
        const d = Math.hypot(mx - px, my - py);
        if (d < bestDist) {
          bestDist = d;
          closest = c;
        }
      });
      return closest;
    }
  };
})(window);


/* ==================== js\magazine\app.js ==================== */
/**
 * 8 BILLION STORIES — ONE WORLD, MANY HANDS (PIXEL WORLD × HUMAN STORIES)
 * Unified Application Router & Screens:
 *   #home                   -> INTRO: Preserved 3D Rotating Pixel Earth + "ONE WORLD, MANY HANDS"
 *   #explore                -> EXPLORE: Interactive Pixel Art World Map -> clicks open #character/:id
 *   #character/:id          -> CHARACTER INTRO: Full-Body 2D RPG Pixel Character + Concise Profile
 *   #story/:id              -> STORY: Visual Novel / Story RPG Single-Screen Scene Progression + Story Complete
 *   #stories                -> STORIES: Meet the People Grid -> clicks open #character/:id
 *   #action/:topic/:focus   -> MY ACTION: Retro Quest Board (QUEST 01 LEARN / 02 SHARE / 03 TAKE ACTION)
 *   #journey                -> MY JOURNEY: Pixel Travel Journal & Scrapbook
 *   #about                  -> ABOUT: Manifesto & Editorial Transparency
 */
(function (global) {
  const MAG = (global.EBS_MAG = global.EBS_MAG || {});

  let introRafId = null;
  let mapRafId = null;
  let vnKeyHandler = null;
  let revealObserver = null;

  let hoverCountryId = null;
  let peopleFilter = 'all';
  const readerChoices = {};

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg) {
    const area = document.getElementById('toast-area');
    if (!area) return;
    const div = document.createElement('div');
    div.className = 'px-toast';
    div.textContent = msg;
    area.appendChild(div);
    global.setTimeout(() => div.remove(), 3000);
  }

  function imgTag(photo, className, altText, useThumb) {
    const src = (photo && (useThumb ? photo.thumb || photo.url : photo.url)) || '';
    const fallback = MAG.createFallbackSvg(
      (photo && photo.location) || '8 BILLION STORIES',
      (photo && photo.caption) || 'DOCUMENTARY PHOTOGRAPH'
    );
    return `<img class="${className}" src="${escapeHtml(src)}" alt="${escapeHtml(altText || (photo && photo.caption) || '')}" loading="eager" onerror="this.onerror=null;this.src='${fallback}'" />`;
  }

  // Crisp 14x14 Pixel Time Icons (Dawn / Morning / Clock / Afternoon / Sunset / Moon)
  function pixelTimeIcon(phase) {
    const p = String(phase || '').toUpperCase();
    if (p.includes('DAWN') || p.includes('MORNING')) {
      return `<svg class="px-time-svg" viewBox="0 0 14 14" width="16" height="16" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="6" y="1" width="2" height="2" fill="#F2B66D"/>
        <rect x="2" y="3" width="2" height="2" fill="#F2B66D"/>
        <rect x="10" y="3" width="2" height="2" fill="#F2B66D"/>
        <rect x="4" y="5" width="6" height="5" fill="#F2B66D"/>
        <rect x="5" y="6" width="4" height="3" fill="#F7F2E7"/>
        <rect x="1" y="10" width="12" height="2" fill="#20243A"/>
      </svg>`;
    }
    if (p.includes('DAILY')) {
      return `<svg class="px-time-svg" viewBox="0 0 14 14" width="16" height="16" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="3" y="1" width="8" height="12" fill="#20243A"/>
        <rect x="1" y="3" width="12" height="8" fill="#20243A"/>
        <rect x="3" y="3" width="8" height="8" fill="#F7F2E7"/>
        <rect x="6" y="4" width="2" height="4" fill="#20243A"/>
        <rect x="8" y="6" width="2" height="2" fill="#F2B66D"/>
      </svg>`;
    }
    if (p.includes('CHALLENGE')) {
      return `<svg class="px-time-svg" viewBox="0 0 14 14" width="16" height="16" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="6" y="1" width="2" height="2" fill="#F2B66D"/>
        <rect x="6" y="11" width="2" height="2" fill="#F2B66D"/>
        <rect x="1" y="6" width="2" height="2" fill="#F2B66D"/>
        <rect x="11" y="6" width="2" height="2" fill="#F2B66D"/>
        <rect x="4" y="4" width="6" height="6" fill="#20243A"/>
        <rect x="5" y="5" width="4" height="4" fill="#F2B66D"/>
      </svg>`;
    }
    if (p.includes('PERSONAL')) {
      return `<svg class="px-time-svg" viewBox="0 0 14 14" width="16" height="16" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="1" y="2" width="12" height="7" fill="#B9DDF2"/>
        <rect x="4" y="4" width="6" height="5" fill="#F2B66D"/>
        <rect x="1" y="9" width="12" height="3" fill="#B9D6B2"/>
        <rect x="1" y="9" width="12" height="1" fill="#20243A"/>
      </svg>`;
    }
    return `<svg class="px-time-svg" viewBox="0 0 14 14" width="16" height="16" shape-rendering="crispEdges" aria-hidden="true">
      <rect x="3" y="2" width="5" height="2" fill="#20243A"/>
      <rect x="2" y="4" width="4" height="6" fill="#20243A"/>
      <rect x="3" y="10" width="6" height="2" fill="#20243A"/>
      <rect x="3" y="4" width="2" height="6" fill="#F2B66D"/>
      <rect x="5" y="10" width="3" height="1" fill="#F2B66D"/>
      <rect x="10" y="3" width="2" height="2" fill="#F2B66D"/>
    </svg>`;
  }

  function clearPageLoops() {
    if (introRafId) {
      global.cancelAnimationFrame(introRafId);
      introRafId = null;
    }
    if (mapRafId) {
      global.cancelAnimationFrame(mapRafId);
      mapRafId = null;
    }
    if (vnKeyHandler) {
      global.removeEventListener('keydown', vnKeyHandler);
      vnKeyHandler = null;
    }
    if (revealObserver) {
      revealObserver.disconnect();
      revealObserver = null;
    }
  }

  function parseRoute() {
    const raw = (global.location.hash || '#home').replace(/^#/, '');
    const parts = raw.split('/').filter(Boolean);
    return { base: parts[0] || 'home', param: parts[1] || null, extra: parts[2] || null };
  }

  function navigateTo(hash) {
    if (global.location.hash === hash) {
      renderCurrentRoute();
    } else {
      global.location.hash = hash;
    }
  }

  function refreshNavCounts() {
    const pill = document.getElementById('nav-journey-pill');
    if (pill && MAG.Journey) {
      pill.textContent = String(MAG.Journey.getData().visitedCountries.length);
    }
  }

  function updateNavState(base) {
    const nav = document.getElementById('site-nav');
    const main = document.getElementById('page-main');
    const isHome = base === 'home';

    if (nav) nav.classList.toggle('hidden', isHome);
    if (main) main.classList.toggle('is-home', isHome);

    document.querySelectorAll('[data-nav]').forEach((link) => {
      const target = link.getAttribute('data-nav');
      const active =
        target === base ||
        (target === 'stories' && (base === 'story' || base === 'character'));
      link.classList.toggle('active', active);
    });

    refreshNavCounts();
  }

  function setupScrollReveals() {
    const items = document.querySelectorAll('.reveal-item');
    if (!items.length) return;
    if (!('IntersectionObserver' in global)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -20px 0px' }
    );
    items.forEach((el) => revealObserver.observe(el));
  }

  // Build Visual Novel scenes cleanly from existing MAG.STORIES data (zero data loss!)
  function buildVisualNovelScenes(story) {
    const moods = ['wave', 'neutral', 'thoughtful', 'happy', 'determined'];
    const positions = ['center', 'left', 'right', 'left', 'center'];

    if (story.status === 'published' && Array.isArray(story.chapters) && story.chapters.length > 0) {
      return story.chapters.map((ch, idx) => ({
        sceneNum: idx + 1,
        time: ch.time,
        phase: ch.phase,
        location: (ch.photo && ch.photo.location) || story.locationDetail,
        title: ch.title,
        photo: ch.photo || story.coverPhoto,
        mood: moods[idx % moods.length],
        position: positions[idx % positions.length],
        speaker: idx === 0 || idx === story.chapters.length - 1
          ? `${story.name} (${story.age}세 · ${story.countryKo})`
          : `${story.name}의 하루 · ${ch.phase}`,
        paragraphs: ch.paragraphs || [],
        choice: ch.choice || null
      }));
    }

    // For extensible upcoming countries (ZA, IN, MX, AU), construct a faithful 3-scene Visual Novel preview
    const c = MAG.getCountryById(story.countryId);
    const secondaryPhoto = (c && c.photo) || story.coverPhoto;
    return [
      {
        sceneNum: 1,
        time: '08:00 AM',
        phase: 'MORNING',
        location: story.locationDetail,
        title: `${story.name}의 아침이 시작되는 곳`,
        photo: story.coverPhoto,
        mood: 'wave',
        position: 'center',
        speaker: `${story.name} (${story.age}세 · ${story.countryKo})`,
        paragraphs: [
          story.tagline,
          story.profile.everyday
        ],
        choice: null
      },
      {
        sceneNum: 2,
        time: '01:30 PM',
        phase: 'THE CHALLENGE',
        location: story.locationDetail,
        title: '일상 속에서 마주한 고민과 관계',
        photo: secondaryPhoto,
        mood: 'thoughtful',
        position: 'left',
        speaker: `${story.name}의 하루 · DAILY LIFE`,
        paragraphs: [
          story.profile.familyAndFriends,
          story.profile.challenge
        ],
        choice: null
      },
      {
        sceneNum: 3,
        time: '06:30 PM',
        phase: 'REFLECTION',
        location: story.locationDetail,
        title: '취미, 꿈 그리고 스스로 내리는 선택',
        photo: story.coverPhoto,
        mood: 'determined',
        position: 'center',
        speaker: `${story.name} (${story.age}세 · ${story.countryKo})`,
        paragraphs: [
          `${story.profile.hobby} ${story.profile.dream}`,
          story.profile.choiceAndVoice
        ],
        choice: null
      }
    ];
  }

  // =========================================================================
  // 1. INTRO (#home) — PRESERVED 3D ROTATING PIXEL EARTH + "ONE WORLD, MANY HANDS"
  // =========================================================================
  function renderHomeIntro(main) {
    const REGIONS_KO = ['아프리카', '아시아', '유럽', '북아메리카', '남아메리카', '오세아니아', '북극', '남극'];
    const INTRO_DURATION = 18.5;

    let replayMode = false;
    let startTs = null;
    let activeRegionIdx = -1;
    let titleOpened = true;

    main.innerHTML = `
      <section id="screen-intro" class="screen-intro active" aria-label="8 BILLION STORIES — ONE WORLD, MANY HANDS 인트로">
        <canvas id="intro-canvas" class="intro-canvas" width="320" height="180"></canvas>

        <div class="intro-ui">
          <div class="intro-top">
            <span class="intro-eyebrow">8 BILLION STORIES</span>
            <div class="intro-top-actions">
              <button id="btn-skip-intro" class="px-btn px-btn-ghost px-btn-sm hidden" type="button">인트로 건너뛰기</button>
            </div>
          </div>

          <div id="intro-region-stage" class="intro-region-stage hidden" aria-live="polite">
            <div class="px-region-pill">
              <span class="intro-region-label">여행 중인 지역</span>
              <p id="intro-region-name" class="intro-region-name">아프리카</p>
            </div>
            <div id="intro-region-trail" class="intro-region-trail" aria-hidden="true"></div>
          </div>

          <div id="intro-caption-bar" class="intro-caption-bar hidden">
            <div class="px-caption-box">
              <p id="intro-narration" class="intro-narration">깊은 우주 속, 커다란 픽셀 지구가 천천히 회전합니다.</p>
              <div class="intro-timeline"><div id="intro-timeline-fill"></div></div>
            </div>
          </div>

          <div id="intro-title-block" class="intro-title-block">
            <h1 id="intro-step-title" class="intro-main-title intro-reveal visible">
              <span class="intro-title-line">ONE WORLD,</span>
              <span class="intro-title-line">MANY HANDS</span>
            </h1>
            <p id="intro-step-subtitle" class="intro-tagline intro-reveal visible">하나의 세계, 함께 만드는 변화</p>
            <p id="intro-step-copy" class="intro-lead intro-reveal visible">
              서로 다른 우리의 이야기가 만나,<br />함께 더 나은 세상을 만들어 갑니다.
            </p>
            <div id="intro-step-actions" class="intro-cta-row intro-reveal visible">
              <button id="btn-start-journey" class="px-btn px-btn-primary px-btn-lg" type="button">여행 시작하기 →</button>
              <button id="btn-replay-intro" class="px-btn px-btn-secondary" type="button">다시 보기</button>
            </div>
          </div>
        </div>
      </section>
    `;

    const canvas = document.getElementById('intro-canvas');
    const skipBtn = document.getElementById('btn-skip-intro');
    const regionStage = document.getElementById('intro-region-stage');
    const regionName = document.getElementById('intro-region-name');
    const regionTrail = document.getElementById('intro-region-trail');
    const captionBar = document.getElementById('intro-caption-bar');
    const narration = document.getElementById('intro-narration');
    const timelineFill = document.getElementById('intro-timeline-fill');
    const titleBlock = document.getElementById('intro-title-block');

    function revealEl(id) {
      const el = document.getElementById(id);
      if (el && !el.classList.contains('visible')) el.classList.add('visible');
    }

    function showCompletedTitle() {
      replayMode = false;
      titleOpened = true;
      startTs = null;
      skipBtn.classList.add('hidden');
      regionStage.classList.add('hidden');
      captionBar.classList.add('hidden');
      titleBlock.classList.remove('hidden');
      ['intro-step-title', 'intro-step-subtitle', 'intro-step-copy', 'intro-step-actions'].forEach(revealEl);
    }

    function startFullReplay() {
      replayMode = true;
      titleOpened = false;
      startTs = null;
      activeRegionIdx = -1;
      titleBlock.classList.add('hidden');
      regionStage.classList.add('hidden');
      captionBar.classList.remove('hidden');
      skipBtn.classList.remove('hidden');
      timelineFill.style.width = '0%';
      narration.textContent = '깊은 우주 속, 커다란 픽셀 지구가 천천히 회전합니다.';
      ['intro-step-title', 'intro-step-subtitle', 'intro-step-copy', 'intro-step-actions'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.classList.remove('visible');
      });
    }

    document.getElementById('btn-start-journey').addEventListener('click', () => {
      navigateTo('#explore');
    });

    document.getElementById('btn-replay-intro').addEventListener('click', () => {
      startFullReplay();
    });

    skipBtn.addEventListener('click', () => {
      showCompletedTitle();
    });

    function frame(ts) {
      if (!document.getElementById('intro-canvas')) {
        introRafId = null;
        return;
      }
      if (!startTs) startTs = ts;
      const elapsedSec = (ts - startTs) / 1000;

      if (global.EBS && global.EBS.PixelIntroCanvas) {
        global.EBS.PixelIntroCanvas.render(canvas, elapsedSec, !replayMode);
      }

      if (replayMode) {
        const pct = Math.min(100, (elapsedSec / INTRO_DURATION) * 100);
        timelineFill.style.width = `${pct.toFixed(1)}%`;

        if (elapsedSec < 4.2) {
          regionStage.classList.add('hidden');
          narration.textContent = '깊은 우주 속, 커다란 픽셀 지구가 천천히 회전합니다.';
        } else if (elapsedSec < 8.4) {
          regionStage.classList.add('hidden');
          narration.textContent = elapsedSec < 6.4
            ? '지구 위에 선 작은 여행자가 별빛 너머 세상을 바라봅니다.'
            : '서로 다른 이야기가 만나는 세계 여행을 시작합니다.';
        } else if (elapsedSec < 13.8) {
          const prog = (elapsedSec - 8.4) / 5.4;
          const idx = Math.min(REGIONS_KO.length - 1, Math.floor(prog * REGIONS_KO.length));
          regionStage.classList.remove('hidden');
          if (idx !== activeRegionIdx) {
            activeRegionIdx = idx;
            regionName.textContent = REGIONS_KO[idx];
            regionTrail.innerHTML = REGIONS_KO.map((r, i) => {
              const cls = i === idx ? 'current' : i < idx ? 'passed' : '';
              return `<span class="region-step-item ${cls}">${r}</span>`;
            }).join('');
          }
          narration.textContent = '빛나는 궤도를 따라 지구 곳곳의 이야기가 하나로 이어집니다.';
        } else {
          if (!titleOpened) {
            titleOpened = true;
            regionStage.classList.add('hidden');
            captionBar.classList.add('hidden');
            titleBlock.classList.remove('hidden');
            global.requestAnimationFrame(() => revealEl('intro-step-title'));
          }
          if (elapsedSec >= 15.2) revealEl('intro-step-subtitle');
          if (elapsedSec >= 16.6) revealEl('intro-step-copy');
          if (elapsedSec >= 17.8) {
            revealEl('intro-step-actions');
            skipBtn.classList.add('hidden');
            replayMode = false;
          }
        }
      }

      introRafId = global.requestAnimationFrame(frame);
    }

    introRafId = global.requestAnimationFrame(frame);
  }

  // =========================================================================
  // 2. EXPLORE (#explore) — THE PIXEL WORLD MAP -> OPENS CHARACTER INTRO
  // =========================================================================
  function openCountryCharacter(countryId) {
    const country = MAG.getCountryById(countryId);
    if (!country) return;
    const story = MAG.getStoryByCountryId(country.id);
    if (story) navigateTo(`#character/${story.id}`);
  }

  function renderExplore(main) {
    const visited = MAG.Journey.getData().visitedCountries;
    let mapTick = 0;

    main.innerHTML = `
      <div class="mag-container page-pad">
        <header class="px-page-header">
          <div class="px-kicker-row">
            <span class="px-badge sky">방문한 국가 ${visited.length} / ${MAG.COUNTRIES.length}</span>
          </div>
          <h1 class="px-page-title">어느 나라의 이야기를 만나볼까요?</h1>
          <p class="page-lead">
            지도에서 국가를 선택하면 그곳에 살아가는 인물을 만나고, 한 사람의 하루를 경험할 수 있습니다.
          </p>
        </header>

        <section class="pixel-map-card" aria-label="인터랙티브 픽셀 세계지도">
          <div class="pixel-map-frame">
            <canvas id="world-map-canvas" class="pixel-world-canvas" width="1120" height="512" aria-label="10개 국가 픽셀 세계지도"></canvas>
          </div>

          <div class="pixel-map-footer">
            <div class="map-legend-group">
              <span class="legend-item"><i class="px-sq orange"></i> 탐험 가능</span>
              <span class="legend-item"><i class="px-sq sage"></i> 방문 완료</span>
            </div>
            <span id="map-hover-hint" class="map-hover-hint">국가 위에 마우스를 올리고 클릭해 캐릭터를 만나보세요</span>
          </div>
        </section>

        <section class="country-strip-wrap" aria-label="10개 국가 빠른 선택">
          <div id="country-strip" class="country-strip">
            ${MAG.COUNTRIES.map((c) => {
              const st = MAG.getStoryByCountryId(c.id);
              const isVis = visited.includes(c.id);
              return `
                <button class="px-country-btn ${isVis ? 'visited' : ''}" type="button" data-country-id="${c.id}">
                  <span class="px-sq ${isVis ? 'sage' : c.hasFullStory ? 'orange' : 'cream'}"></span>
                  <span class="px-country-ko">${escapeHtml(c.nameKo)}</span>
                  ${st ? `<span class="px-country-person">${escapeHtml(st.name)}</span>` : ''}
                  ${isVis ? `<span class="px-stamp-check" title="방문함">✓</span>` : ''}
                </button>
              `;
            }).join('')}
          </div>
          <p class="explore-disclaimer">
            ※ 각 국가의 주제는 한 사람의 이야기를 여는 출발점이며, 특정 국가 전체의 모습을 단정 짓지 않습니다.
          </p>
        </section>
      </div>
    `;

    const canvas = document.getElementById('world-map-canvas');
    const strip = document.getElementById('country-strip');
    const hoverHint = document.getElementById('map-hover-hint');
    const defaultHint = '국가 위에 마우스를 올리고 클릭해 캐릭터를 만나보세요';

    function updateHoverHint(country) {
      if (!hoverHint) return;
      if (!country) {
        hoverHint.textContent = defaultHint;
        return;
      }
      const st = MAG.getStoryByCountryId(country.id);
      hoverHint.textContent = st
        ? `${country.nameKo} (${country.nameEn}) — ${st.name}(${st.age}세) 만나기 →`
        : `${country.nameKo} (${country.nameEn}) 탐험하기 →`;
    }

    function animateMap() {
      if (!document.getElementById('world-map-canvas')) {
        mapRafId = null;
        return;
      }
      mapTick += 1;
      MAG.WorldMap.render(canvas, {
        hoverId: hoverCountryId,
        visitedCountries: MAG.Journey.getData().visitedCountries,
        tick: mapTick
      });
      mapRafId = global.requestAnimationFrame(animateMap);
    }

    mapRafId = global.requestAnimationFrame(animateMap);

    canvas.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      const hit = MAG.WorldMap.hitTest(
        canvas,
        (e.clientX - rect.left) / rect.width,
        (e.clientY - rect.top) / rect.height
      );
      const nextHover = hit ? hit.id : null;
      if (nextHover !== hoverCountryId) {
        hoverCountryId = nextHover;
        canvas.style.cursor = hit ? 'pointer' : 'default';
        updateHoverHint(hit);
      }
    });

    canvas.addEventListener('mouseleave', () => {
      hoverCountryId = null;
      canvas.style.cursor = 'default';
      updateHoverHint(null);
    });

    canvas.addEventListener('click', (e) => {
      const rect = canvas.getBoundingClientRect();
      const hit = MAG.WorldMap.hitTest(
        canvas,
        (e.clientX - rect.left) / rect.width,
        (e.clientY - rect.top) / rect.height
      );
      if (hit) openCountryCharacter(hit.id);
    });

    strip.querySelectorAll('[data-country-id]').forEach((btn) => {
      const cid = btn.getAttribute('data-country-id');
      btn.addEventListener('mouseenter', () => {
        hoverCountryId = cid;
        updateHoverHint(MAG.getCountryById(cid));
      });
      btn.addEventListener('mouseleave', () => {
        hoverCountryId = null;
        updateHoverHint(null);
      });
      btn.addEventListener('click', () => openCountryCharacter(cid));
    });
  }

  // =========================================================================
  // 3. CHARACTER INTRO (#character/:id) — FULL-BODY 2D RPG PIXEL CHARACTER
  // =========================================================================
  function renderCharacterIntro(main, storyId) {
    const s = MAG.getStoryById(storyId);
    if (!s) {
      navigateTo('#explore');
      return;
    }

    main.innerHTML = `
      <div class="mag-container page-pad">
        <div class="char-top-bar">
          <a href="#explore" class="px-ui-btn sm cream" id="btn-char-back-map">← 세계 지도로</a>
        </div>

        <section class="char-intro-stage" aria-label="${escapeHtml(s.name)} 픽셀 캐릭터 소개">
          <!-- Left / Center: Full-Body 2D Retro RPG Pixel Character Stage -->
          <div class="char-sprite-panel">
            <div class="char-stage-sky">
              <span class="char-star s1" aria-hidden="true">✦</span>
              <span class="char-star s2" aria-hidden="true">★</span>
              <span class="char-star s3" aria-hidden="true">✦</span>
              <div class="char-sprite-wrap">
                ${MAG.renderPixelCharacterSVG(s.id, 'wave', `${s.name} 전신 픽셀 캐릭터`)}
              </div>
              <div class="char-stage-ground"></div>
            </div>
            <div class="char-stage-plate">
              <span class="px-badge orange">${escapeHtml(s.countryKo)}</span>
              <span class="char-plate-loc">${escapeHtml(s.locationDetail)}</span>
            </div>
          </div>

          <!-- Right: Concise RPG Character Info Card -->
          <div class="char-rpg-card">
            <div class="char-rpg-body">
              <div class="char-name-block">
                <h1 class="char-name-en">${escapeHtml(s.nameEn.toUpperCase())}</h1>
                <p class="char-name-ko">${escapeHtml(s.name)} · ${s.age}세 · ${escapeHtml(s.countryKo)}</p>
              </div>

              <div class="char-tagline-box">
                ${escapeHtml(s.tagline)}
              </div>

              <div class="char-meta-rows">
                <div class="char-meta-row">
                  <span class="char-meta-label">직업 · 현재</span>
                  <span class="char-meta-val">${escapeHtml(s.occupation)}</span>
                </div>
                <div class="char-meta-row">
                  <span class="char-meta-label">성격 · 관심사</span>
                  <span class="char-meta-val">${escapeHtml(s.profile.hobby)}</span>
                </div>
                <div class="char-meta-row">
                  <span class="char-meta-label">이야기 소개</span>
                  <span class="char-meta-val">${escapeHtml(s.profile.everyday)} ${escapeHtml(s.profile.dream)}</span>
                </div>
                <div class="char-meta-row">
                  <span class="char-meta-label">핵심 주제</span>
                  <span class="char-meta-val theme">${escapeHtml(s.theme)}</span>
                </div>
              </div>

              <div class="char-cta-row">
                <a href="#story/${s.id}" id="btn-start-story" class="px-ui-btn orange lg">이야기 시작하기 →</a>
                <a href="#explore" class="px-ui-btn cream">다른 국가 고르기</a>
              </div>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  // =========================================================================
  // 4. STORY (#story/:id) — VISUAL NOVEL / STORY RPG SINGLE-SCREEN STAGE
  //    + STORY COMPLETE SCREEN
  // =========================================================================
  function renderVisualNovelStory(main, storyId) {
    const s = MAG.getStoryById(storyId);
    if (!s) {
      navigateTo('#explore');
      return;
    }

    MAG.Journey.recordStoryVisit(s);
    refreshNavCounts();

    const scenes = buildVisualNovelScenes(s);
    const savedChoices = (readerChoices[s.id] = readerChoices[s.id] || {});
    let currentIdx = 0;
    let isComplete = false;
    let activeBgLayer = 'b';
    let currentBgUrl = '';
    let bgToken = 0;

    const actionObj = MAG.getActionById(s.actionId);

    // Preload all scene photos in background so transitions stay smooth
    scenes.forEach((sc) => {
      if (sc.photo && sc.photo.url) {
        const im = new Image();
        im.decoding = 'async';
        im.src = sc.photo.url;
      }
    });

    main.innerHTML = `
      <section id="vn-stage" class="vn-stage" aria-label="${escapeHtml(s.name)}의 하루 — 비주얼 노벨">
        <!-- Dual-Layer Real Documentary Background -->
        <div class="vn-bg-stack" aria-hidden="true">
          <img id="vn-bg-a" class="vn-bg-layer" alt="" />
          <img id="vn-bg-b" class="vn-bg-layer" alt="" />
        </div>
        <div class="vn-scrim" aria-hidden="true"></div>

        <!-- Top Story HUD -->
        <div class="vn-top-hud">
          <div class="vn-hud-left">
            <a href="#explore" class="px-ui-btn sm cream" id="btn-vn-map">← 세계 지도로</a>
            <a href="#character/${s.id}" class="px-ui-btn sm cream">캐릭터 소개</a>
            <button id="btn-vn-save" class="px-ui-btn sm ${MAG.Journey.isStorySaved(s.id) ? 'orange' : 'cream'}" type="button">
              ${MAG.Journey.isStorySaved(s.id) ? '★ 저장됨' : '☆ 저장'}
            </button>
          </div>

          <div class="vn-hud-right">
            <a id="vn-photo-credit" class="vn-credit-pill" href="#" target="_blank" rel="noopener noreferrer">
              사진 출처
            </a>
            <div id="vn-progress-pill" class="vn-progress-pill"></div>
          </div>
        </div>

        <!-- Dynamic Scene Content Container (Character + Dialogue OR Story Complete) -->
        <div id="vn-scene-body" class="vn-scene-body"></div>
      </section>
    `;

    const bgA = document.getElementById('vn-bg-a');
    const bgB = document.getElementById('vn-bg-b');
    const creditEl = document.getElementById('vn-photo-credit');
    const progressEl = document.getElementById('vn-progress-pill');
    const bodyEl = document.getElementById('vn-scene-body');

    const saveBtn = document.getElementById('btn-vn-save');
    saveBtn.addEventListener('click', () => {
      const nowSaved = MAG.Journey.toggleSaveStory(s.id);
      saveBtn.textContent = nowSaved ? '★ 저장됨' : '☆ 저장';
      saveBtn.classList.toggle('orange', nowSaved);
      saveBtn.classList.toggle('cream', !nowSaved);
      showToast(nowSaved ? `‘${s.name}의 하루’를 MY JOURNEY에 저장했습니다.` : '저장 목록에서 제거했습니다.');
    });

    function swapBackground(photo) {
      const p = photo || s.coverPhoto;
      if (creditEl) {
        creditEl.textContent = `📷 ${p.location} · Wikimedia Commons ↗`;
        creditEl.href = p.sourceUrl || 'https://commons.wikimedia.org/';
      }
      if (!p || !p.url || p.url === currentBgUrl) return;

      const token = ++bgToken;
      const nextKey = activeBgLayer === 'a' ? 'b' : 'a';
      const nextEl = nextKey === 'a' ? bgA : bgB;
      const prevEl = activeBgLayer === 'a' ? bgA : bgB;

      const loader = new Image();
      loader.decoding = 'async';
      loader.onload = () => {
        if (token !== bgToken) return;
        nextEl.src = p.url;
        nextEl.alt = p.caption || p.location;
        nextEl.classList.add('active');
        prevEl.classList.remove('active');
        activeBgLayer = nextKey;
        currentBgUrl = p.url;
      };
      loader.onerror = () => {
        if (token !== bgToken) return;
        if (!currentBgUrl) {
          nextEl.src = MAG.createFallbackSvg(p.location, p.caption);
          nextEl.classList.add('active');
          activeBgLayer = nextKey;
        }
      };
      loader.src = p.url;
    }

    function renderProgress() {
      if (!progressEl) return;
      if (isComplete) {
        progressEl.innerHTML = `<span class="vn-prog-text">완료 ✓</span>`;
        return;
      }
      progressEl.innerHTML = `
        <div class="vn-dots">
          ${scenes.map((_, i) => `<span class="vn-dot ${i < currentIdx ? 'done' : i === currentIdx ? 'active' : ''}"></span>`).join('')}
        </div>
        <span class="vn-prog-text">${currentIdx + 1} / ${scenes.length}</span>
      `;
    }

    function renderCompleteScreen() {
      isComplete = true;
      swapBackground(scenes[scenes.length - 1].photo);
      renderProgress();

      const ctxData = s.contextData || {
        title: actionObj.titleKo,
        sdgs: actionObj.sdgs,
        summary: actionObj.summary,
        stats: []
      };

      bodyEl.innerHTML = `
        <div class="vn-complete-wrap vn-fade-in">
          <div class="vn-complete-card">
            <div class="vn-complete-top">
              <div class="vn-complete-char">
                ${MAG.renderPixelCharacterSVG(s.id, 'wave', `${s.name} 인사하는 픽셀 캐릭터`)}
              </div>
              <div class="vn-complete-head-text">
                <h2>${escapeHtml(s.name)}의 이야기 완료</h2>
                <blockquote class="vn-closing-quote">${escapeHtml(s.tagline)}</blockquote>
              </div>
            </div>

            <div class="vn-complete-issue">
              <div class="vn-complete-issue-head">
                <h3>${escapeHtml(ctxData.title)}</h3>
                <div class="sdg-row" style="margin:0;">
                  ${ctxData.sdgs.map((sdg) => `<span class="px-sdg-badge">${escapeHtml(sdg)}</span>`).join('')}
                </div>
              </div>
              <p>${escapeHtml(ctxData.summary)}</p>

              ${ctxData.stats && ctxData.stats.length ? `
                <div class="vn-complete-stats">
                  ${ctxData.stats.map((st) => `
                    <div class="vn-mini-stat">
                      <strong>${escapeHtml(st.metric)}</strong>
                      <span>${escapeHtml(st.detail)}</span>
                      <a href="${escapeHtml(st.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(st.source)} (${escapeHtml(st.year)}) ↗</a>
                    </div>
                  `).join('')}
                </div>
              ` : ''}
            </div>

            <div class="vn-complete-actions">
              <a href="#action/${s.actionId}/learn" id="btn-complete-learn" class="px-ui-btn sky">더 알아보기</a>
              <a href="#action/${s.actionId}/take" id="btn-complete-action" class="px-ui-btn orange lg">실제 참여 방법 확인하기 →</a>
              <a href="#journey" class="px-ui-btn cream">MY JOURNEY 보기</a>
              <button id="btn-complete-replay" class="px-ui-btn ghost sm" type="button">장면 다시 보기</button>
            </div>
          </div>
        </div>
      `;

      document.getElementById('btn-complete-replay').addEventListener('click', () => {
        isComplete = false;
        currentIdx = 0;
        renderActiveScene();
      });
    }

    function renderActiveScene() {
      const sc = scenes[currentIdx];
      if (!sc) {
        renderCompleteScreen();
        return;
      }

      swapBackground(sc.photo);
      renderProgress();

      const prevScene = currentIdx > 0 ? scenes[currentIdx - 1] : null;
      const prevChoiceId = prevScene && prevScene.choice ? savedChoices[currentIdx - 1] : null;
      const prevChosenObj = prevChoiceId
        ? prevScene.choice.options.find((o) => o.id === prevChoiceId)
        : null;

      const thisChoiceId = sc.choice ? savedChoices[currentIdx] : null;
      const thisChosenObj = thisChoiceId
        ? sc.choice.options.find((o) => o.id === thisChoiceId)
        : null;

      const activeMood = thisChosenObj ? 'happy' : sc.mood;
      const isLast = currentIdx === scenes.length - 1;

      bodyEl.innerHTML = `
        <!-- Character Layer -->
        <div class="vn-character-stage pos-${sc.position} vn-fade-in">
          <div class="vn-char-figure">
            ${MAG.renderPixelCharacterSVG(s.id, activeMood, `${s.name} 픽셀 캐릭터`)}
          </div>
        </div>

        <!-- Bottom Visual Novel Pixel Dialogue Box -->
        <div class="vn-dialogue-wrap vn-fade-in">
          <div class="vn-dialogue-box">
            <div class="vn-dialogue-bar">
              <div class="vn-bar-left">
                ${pixelTimeIcon(sc.phase)}
                <span class="vn-scene-code">${escapeHtml(sc.time)}</span>
                <span class="vn-loc-tag">장소: ${escapeHtml(sc.location)}</span>
              </div>
              <span class="vn-speaker-pill">${escapeHtml(s.name)} (${s.age}세 · ${escapeHtml(s.countryKo)})</span>
            </div>

            <div class="vn-dialogue-content">
              <div class="vn-scene-title">${escapeHtml(sc.title)}</div>

              ${prevChosenObj ? `<p class="vn-echo-line">${escapeHtml(prevChosenObj.nextNote)}</p>` : ''}

              <div class="vn-paragraphs">
                ${sc.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
              </div>

              ${sc.choice ? `
                <div class="vn-choice-strip">
                  <div class="vn-choice-prompt">${escapeHtml(sc.choice.prompt)}</div>
                  <div class="vn-choice-btns">
                    ${sc.choice.options.map((opt) => `
                      <button
                        class="story-choice-btn ${thisChoiceId === opt.id ? 'selected' : ''}"
                        type="button"
                        data-vn-opt="${opt.id}"
                      >
                        ${escapeHtml(opt.label)}
                      </button>
                    `).join('')}
                  </div>
                  ${thisChosenObj ? `<p class="vn-choice-reply">${escapeHtml(thisChosenObj.response)}</p>` : ''}
                </div>
              ` : ''}
            </div>

            <div class="vn-controls-row">
              <button id="btn-vn-prev" class="px-ui-btn sm cream" type="button" ${currentIdx === 0 ? 'disabled' : ''}>
                ← 이전 장면 (PREV)
              </button>
              <span class="vn-photo-mini-cap">${escapeHtml(sc.photo.caption)}</span>
              <button id="btn-vn-next" class="px-ui-btn orange" type="button">
                ${isLast ? '이야기 완료 →' : 'NEXT →'}
              </button>
            </div>
          </div>
        </div>
      `;

      // Choice selection updates dialogue & character expression immediately
      bodyEl.querySelectorAll('[data-vn-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          savedChoices[currentIdx] = btn.getAttribute('data-vn-opt');
          renderActiveScene();
        });
      });

      const prevBtn = document.getElementById('btn-vn-prev');
      const nextBtn = document.getElementById('btn-vn-next');

      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          if (currentIdx > 0) {
            currentIdx -= 1;
            renderActiveScene();
            global.scrollTo(0, 0);
          }
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          if (isLast) {
            renderCompleteScreen();
            global.scrollTo(0, 0);
          } else {
            currentIdx += 1;
            renderActiveScene();
            global.scrollTo(0, 0);
          }
        });
      }
    }

    vnKeyHandler = (e) => {
      if (isComplete) return;
      if (e.key === 'ArrowRight') {
        if (currentIdx === scenes.length - 1) renderCompleteScreen();
        else {
          currentIdx += 1;
          renderActiveScene();
        }
      } else if (e.key === 'ArrowLeft' && currentIdx > 0) {
        currentIdx -= 1;
        renderActiveScene();
      }
    };
    global.addEventListener('keydown', vnKeyHandler);

    renderActiveScene();
  }

  // =========================================================================
  // 5. STORIES (#stories) — HUMAN STORIES GRID -> OPENS CHARACTER INTRO
  // =========================================================================
  function renderStoriesGrid(main) {
    const j = MAG.Journey.getData();
    const filtered = MAG.STORIES.filter((s) => {
      if (peopleFilter === 'published') return s.status === 'published';
      if (peopleFilter === 'upcoming') return s.status === 'upcoming';
      return true;
    });

    main.innerHTML = `
      <div class="mag-container page-pad">
        <header class="px-page-header">
          <h1 class="px-page-title">세계 곳곳의 사람들을 만나보세요</h1>
          <p class="page-lead">
            각 나라 사람들의 일상과 꿈, 고민을 담은 이야기입니다.
            인물을 선택하면 픽셀 캐릭터 소개를 거쳐 한 사람의 하루를 경험할 수 있습니다.
          </p>
        </header>

        <div class="people-filter-row">
          <div class="filter-tabs" role="tablist">
            <button class="px-tab ${peopleFilter === 'all' ? 'active' : ''}" type="button" data-filter="all">전체 (10)</button>
            <button class="px-tab ${peopleFilter === 'published' ? 'active' : ''}" type="button" data-filter="published">전체 이야기 (6)</button>
            <button class="px-tab ${peopleFilter === 'upcoming' ? 'active' : ''}" type="button" data-filter="upcoming">확장 아카이브 (4)</button>
          </div>
        </div>

        <section class="people-grid" aria-label="인물 이야기 목록">
          ${filtered.map((s) => {
            const isRead = j.readStories.includes(s.id);
            const isSaved = j.savedStories.includes(s.id);
            return `
              <article class="px-story-card reveal-item" data-open-char="${s.id}" tabindex="0" role="link" aria-label="${escapeHtml(s.name)} 캐릭터 소개 보기">
                <div class="person-photo-frame">
                  ${imgTag(s.coverPhoto, '', `${s.countryKo} ${s.coverPhoto.caption}`, true)}
                  <div class="person-photo-overlay">
                    <span class="person-photo-country">${escapeHtml(s.countryKo)}</span>
                  </div>
                </div>
                <div class="person-card-info">
                  <div class="person-card-head">
                    <h2 class="person-card-name">${escapeHtml(s.name)} <span class="person-card-en">${escapeHtml(s.nameEn)}</span></h2>
                    <span class="person-card-age">${s.age}세</span>
                  </div>
                  <p class="person-card-role">${escapeHtml(s.occupation)}</p>
                  <div class="person-card-bottom">
                    <span class="person-card-theme">${escapeHtml(s.theme)}</span>
                    <div class="person-mini-flags">
                      ${isRead ? '<span class="px-mini-flag read">읽음</span>' : ''}
                      ${isSaved ? '<span class="px-mini-flag saved">★ 저장</span>' : ''}
                    </div>
                  </div>
                </div>
              </article>
            `;
          }).join('')}
        </section>
      </div>
    `;

    main.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        peopleFilter = btn.getAttribute('data-filter');
        renderStoriesGrid(main);
      });
    });

    main.querySelectorAll('[data-open-char]').forEach((card) => {
      const id = card.getAttribute('data-open-char');
      card.addEventListener('click', () => navigateTo(`#character/${id}`));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          navigateTo(`#character/${id}`);
        }
      });
    });

    setupScrollReveals();
  }

  // =========================================================================
  // 6. MY ACTION (#action/:topic/:focus) — RETRO QUEST BOARD
  // =========================================================================
  function renderActionBoardBody(action) {
    const relatedStories = (action.relatedStoryIds || [])
      .map((id) => MAG.getStoryById(id))
      .filter(Boolean);
    const isInterested = MAG.Journey.isIssueInterested(action.id);

    return `
      <div class="quest-board-sheet">
        <div class="quest-sheet-header">
          <div>
            <h2 class="quest-sheet-title" style="margin-top:0;">${escapeHtml(action.titleKo)}</h2>
          </div>
          <button id="btn-interest-issue" class="px-ui-btn sm ${isInterested ? 'orange' : 'cream'}" type="button">
            ${isInterested ? '★ 관심 주제 저장됨' : '☆ 관심 주제로 담기'}
          </button>
        </div>

        <div class="sdg-row">
          ${action.sdgs.map((sdg) => `<span class="px-sdg-badge">${escapeHtml(sdg)}</span>`).join('')}
        </div>

        <p class="quest-summary-text">${escapeHtml(action.summary)}</p>

        <!-- 3 Retro Quest Participation Menus -->
        <div class="quest-menu-grid" aria-label="참여 퀘스트 메뉴">
          <button id="btn-quest-learn" class="quest-menu-card sky" type="button">
            <span class="quest-menu-tag">QUEST 01 — LEARN MORE</span>
            <strong>사회문제에 대해 더 알아보기</strong>
            <span class="quest-menu-desc">연결된 이야기와 SDGs 맥락 살펴보기</span>
          </button>
          <button id="btn-quest-share" class="quest-menu-card orange" type="button">
            <span class="quest-menu-tag">QUEST 02 — SHARE THE STORY</span>
            <strong>이야기 공유하기</strong>
            <span class="quest-menu-desc">주변에 전할 요약 문장과 링크 복사</span>
          </button>
          <button id="btn-quest-take" class="quest-menu-card sage" type="button">
            <span class="quest-menu-tag">QUEST 03 — TAKE ACTION</span>
            <strong>실제 참여 방법 확인하기</strong>
            <span class="quest-menu-desc">검증된 실제 기관·캠페인과 일상 실천</span>
          </button>
        </div>

        <div id="quest-share-panel" class="quest-share-panel hidden">
          <div class="quest-share-title">SHARE MESSAGE · 복사하여 주변과 나누어 보세요</div>
          <p id="quest-share-preview" class="quest-share-preview"></p>
        </div>

        <div id="quest-learn-section" class="quest-sub-block">
          <h3 class="quest-sub-title">QUEST 01 · 이 문제와 연결된 사람들의 이야기</h3>
          <div class="related-story-chips">
            ${relatedStories.map((st) => `
              <a class="px-country-btn" href="#character/${st.id}">
                <span class="px-sq orange"></span>
                <span>${escapeHtml(st.countryKo)} · ${escapeHtml(st.name)} (${st.age}세)</span>
              </a>
            `).join('')}
          </div>
        </div>

        <div id="quest-take-section" class="action-two-col">
          <div>
            <h3 class="quest-sub-title">QUEST 03 · 검증된 실제 기관과 참여 방법</h3>
            <div class="org-list">
              ${action.organizations.map((org) => `
                <article class="px-org-card">
                  <h4>${escapeHtml(org.name)}</h4>
                  <p>${escapeHtml(org.connection)}</p>
                  <div class="org-how"><strong>참여 방법:</strong> ${escapeHtml(org.howToJoin)}</div>
                  <a
                    class="px-ui-btn sm cream org-visit-link"
                    href="${escapeHtml(org.url)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-org-name="${escapeHtml(org.name)}"
                  >
                    공식 홈페이지 방문 ↗
                  </a>
                </article>
              `).join('')}
            </div>
          </div>

          <aside class="personal-steps-box">
            <h3 style="margin-top:0;">일상에서 시작하는 작은 행동</h3>
            <p class="personal-steps-sub">체크하면 점수나 경쟁 없이 나의 여정(MY JOURNEY)에 조용히 기록됩니다.</p>
            <ul class="personal-steps-list">
              ${action.personalActions.map((act, idx) => {
                const checked = MAG.Journey.isPersonalActionChecked(action.id, idx);
                return `
                  <li>
                    <label class="px-check-row ${checked ? 'checked' : ''}">
                      <input type="checkbox" data-step-idx="${idx}" ${checked ? 'checked' : ''} />
                      <span class="px-checkbox-box" aria-hidden="true">${checked ? '✓' : ''}</span>
                      <span>${escapeHtml(act)}</span>
                    </label>
                  </li>
                `;
              }).join('')}
            </ul>
          </aside>
        </div>
      </div>
    `;
  }

  function renderAction(main, topicId, focusSection) {
    let activeAction = MAG.getActionById(topicId);

    main.innerHTML = `
      <div class="mag-container page-pad">
        <header class="px-page-header">
          <h1 class="px-page-title">이야기에서 함께하는 행동으로</h1>
          <p class="page-lead">
            관심이 생긴 주제를 선택해 보세요. 검증된 국제기구·시민단체의 공식 참여 경로와
            일상에서 실천할 수 있는 작은 행동을 안내합니다.
          </p>
        </header>

        <div id="action-topic-bar" class="action-topic-bar" role="tablist" aria-label="사회문제 주제 선택">
          ${MAG.ACTIONS.map((a) => `
            <button class="px-tab ${a.id === activeAction.id ? 'active' : ''}" type="button" data-action-id="${a.id}">
              ${escapeHtml(a.titleEn)}
            </button>
          `).join('')}
        </div>

        <section id="action-detail" class="action-detail" aria-live="polite"></section>
      </div>
    `;

    const bar = document.getElementById('action-topic-bar');
    const detail = document.getElementById('action-detail');

    function mountBoard(action) {
      activeAction = action;
      detail.innerHTML = renderActionBoardBody(action);

      const interestBtn = document.getElementById('btn-interest-issue');
      interestBtn.addEventListener('click', () => {
        const nowOn = MAG.Journey.toggleInterestIssue(action.id);
        interestBtn.textContent = nowOn ? '★ 관심 주제 저장됨' : '☆ 관심 주제로 담기';
        interestBtn.classList.toggle('orange', nowOn);
        interestBtn.classList.toggle('cream', !nowOn);
        showToast(nowOn ? `‘${action.titleKo}’을 관심 주제로 담았습니다.` : '관심 주제에서 제외했습니다.');
      });

      document.getElementById('btn-quest-learn').addEventListener('click', () => {
        MAG.Journey.logAction(action.id, 'LEARN', `${action.titleKo} 자료 살펴보기`);
        const el = document.getElementById('quest-learn-section');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        showToast('연결된 이야기와 SDGs 자료를 확인해 보세요.');
      });

      document.getElementById('btn-quest-share').addEventListener('click', () => {
        const shareText = `[8 BILLION STORIES — ONE WORLD, MANY HANDS] ${action.titleKo} (${action.sdgs.join(', ')}) — 서로 다른 이야기가 만나 더 나은 세상을 만듭니다. ${global.location.href}`;
        const panel = document.getElementById('quest-share-panel');
        const preview = document.getElementById('quest-share-preview');
        preview.textContent = shareText;
        panel.classList.remove('hidden');

        if (global.navigator && global.navigator.clipboard && global.navigator.clipboard.writeText) {
          global.navigator.clipboard.writeText(shareText).catch(() => {});
        }
        MAG.Journey.logAction(action.id, 'SHARE', `${action.titleKo} 이야기 공유하기`);
        showToast('공유 문장을 준비하고 MY JOURNEY에 기록했습니다.');
      });

      document.getElementById('btn-quest-take').addEventListener('click', () => {
        const el = document.getElementById('quest-take-section');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });

      detail.querySelectorAll('.org-visit-link').forEach((link) => {
        link.addEventListener('click', () => {
          const orgName = link.getAttribute('data-org-name');
          MAG.Journey.logAction(action.id, 'ORG', `${orgName} 공식 페이지 확인`);
        });
      });

      detail.querySelectorAll('input[data-step-idx]').forEach((cb) => {
        cb.addEventListener('change', () => {
          const idx = Number(cb.getAttribute('data-step-idx'));
          const stepText = action.personalActions[idx];
          const checked = MAG.Journey.togglePersonalAction(action.id, idx, stepText);
          const label = cb.closest('.px-check-row');
          label.classList.toggle('checked', checked);
          const box = label.querySelector('.px-checkbox-box');
          if (box) box.textContent = checked ? '✓' : '';
          showToast(checked ? '작은 실천을 MY JOURNEY에 기록했습니다.' : '실천 체크를 해제했습니다.');
        });
      });
    }

    mountBoard(activeAction);

    if (focusSection === 'take') {
      global.setTimeout(() => {
        const el = document.getElementById('quest-take-section');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    } else if (focusSection === 'learn') {
      global.setTimeout(() => {
        const el = document.getElementById('quest-learn-section');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 120);
    }

    bar.querySelectorAll('[data-action-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-action-id');
        bar.querySelectorAll('[data-action-id]').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-action-id') === id);
        });
        mountBoard(MAG.getActionById(id));
      });
    });
  }

  // =========================================================================
  // 7. MY JOURNEY (#journey) — PIXEL TRAVEL SCRAPBOOK
  // =========================================================================
  function renderJourney(main) {
    const j = MAG.Journey.getData();
    const readStories = j.readStories.map((id) => MAG.getStoryById(id)).filter(Boolean);
    const savedStories = j.savedStories.map((id) => MAG.getStoryById(id)).filter(Boolean);
    const interestedActions = j.interestedIssues.map((id) => MAG.getActionById(id)).filter(Boolean);

    main.innerHTML = `
      <div class="mag-container page-pad">
        <header class="px-page-header">
          <div class="px-kicker-row">
            <span class="px-badge sky">방문 ${j.visitedCountries.length} / ${MAG.COUNTRIES.length}개국</span>
          </div>
          <h1 class="px-page-title">나의 세계 여행 일지</h1>
          <p class="page-lead">
            지금까지 방문한 국가, 경험한 이야기, 저장한 이야기, 관심 있는 사회문제와 참여 기록이 차곡차곡 쌓이는 공간입니다.
          </p>
        </header>

        <section class="journey-summary-strip" aria-label="여정 요약">
          <div class="journey-stat-tile">
            <span class="journey-stat-label">방문한 국가</span>
            <strong class="journey-stat-num">${j.visitedCountries.length} / ${MAG.COUNTRIES.length}</strong>
          </div>
          <div class="journey-stat-tile">
            <span class="journey-stat-label">읽은 이야기</span>
            <strong class="journey-stat-num">${readStories.length}편</strong>
          </div>
          <div class="journey-stat-tile">
            <span class="journey-stat-label">저장한 이야기</span>
            <strong class="journey-stat-num">${savedStories.length}편</strong>
          </div>
          <div class="journey-stat-tile">
            <span class="journey-stat-label">관심 사회문제</span>
            <strong class="journey-stat-num">${interestedActions.length}개</strong>
          </div>
          <div class="journey-stat-tile">
            <span class="journey-stat-label">참여 기록</span>
            <strong class="journey-stat-num">${j.actionLog.length}건</strong>
          </div>
        </section>

        <section class="scrapbook-section">
          <div class="scrapbook-head">
            <h2>01 · 내가 방문한 국가 스탬프</h2>
            <a href="#explore" class="px-ui-btn sm cream">픽셀 지도에서 더 탐험하기 →</a>
          </div>
          <div class="passport-stamp-grid">
            ${MAG.COUNTRIES.map((c) => {
              const stamped = j.visitedCountries.includes(c.id);
              const st = MAG.getStoryByCountryId(c.id);
              return `
                <a class="passport-stamp ${stamped ? 'stamped' : ''}" href="#character/${st ? st.id : ''}">
                  <span class="stamp-code">${escapeHtml(c.id)}</span>
                  <strong class="stamp-name">${escapeHtml(c.nameKo)}</strong>
                  <span class="stamp-status">${stamped ? '★ VISITED' : 'UNVISITED'}</span>
                </a>
              `;
            }).join('')}
          </div>
        </section>

        <section class="scrapbook-section">
          <div class="scrapbook-head">
            <h2>02 · 내가 읽은 이야기 (${readStories.length})</h2>
          </div>
          ${readStories.length === 0 ? `
            <div class="scrapbook-empty">
              <p>아직 경험한 이야기가 없습니다. 픽셀 세계지도에서 첫 번째 국가를 선택해 보세요.</p>
              <a href="#explore" class="px-ui-btn orange sm">세계 지도로 이동 →</a>
            </div>
          ` : `
            <div class="scrapbook-cards-grid">
              ${readStories.map((st) => `
                <article class="scrapbook-story-card">
                  <div class="scrapbook-thumb">
                    ${imgTag(st.coverPhoto, '', st.coverPhoto.caption, true)}
                  </div>
                  <div class="scrapbook-story-body">
                    <span class="px-badge sky">${escapeHtml(st.countryKo)}</span>
                    <h3>${escapeHtml(st.name)}, ${st.age}세</h3>
                    <p>${escapeHtml(st.tagline)}</p>
                    <a href="#story/${st.id}" class="px-ui-btn sm cream">이야기 다시 보기 →</a>
                  </div>
                </article>
              `).join('')}
            </div>
          `}
        </section>

        <section class="scrapbook-section">
          <div class="scrapbook-head">
            <h2>03 · 저장한 이야기 (${savedStories.length})</h2>
          </div>
          ${savedStories.length === 0 ? `
            <div class="scrapbook-empty">
              <p>스토리 화면 상단의 <strong>☆ 저장</strong> 버튼을 누르면 오래 기억하고 싶은 이야기가 여기에 스크랩됩니다.</p>
            </div>
          ` : `
            <div class="scrapbook-cards-grid">
              ${savedStories.map((st) => `
                <article class="scrapbook-story-card saved">
                  <div class="scrapbook-thumb">
                    ${imgTag(st.coverPhoto, '', st.coverPhoto.caption, true)}
                  </div>
                  <div class="scrapbook-story-body">
                    <span class="px-badge orange">★ SAVED · ${escapeHtml(st.countryKo)}</span>
                    <h3>${escapeHtml(st.name)}, ${st.age}세</h3>
                    <p>${escapeHtml(st.theme)}</p>
                    <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                      <a href="#story/${st.id}" class="px-ui-btn sm cream">다시 읽기 →</a>
                      <button class="px-ui-btn sm ghost" type="button" data-unsave-story="${st.id}">저장 해제</button>
                    </div>
                  </div>
                </article>
              `).join('')}
            </div>
          `}
        </section>

        <div class="journey-two-col">
          <section class="scrapbook-section">
            <div class="scrapbook-head">
              <h2>04 · 관심 있는 사회문제</h2>
            </div>
            ${interestedActions.length === 0 ? `
              <div class="scrapbook-empty">
                <p>MY ACTION에서 관심 있는 주제를 담으면 여기에 정리됩니다.</p>
                <a href="#action" class="px-ui-btn sm sky">MY ACTION 가기 →</a>
              </div>
            ` : `
              <div class="journey-issue-list">
                ${interestedActions.map((act) => `
                  <a class="journey-issue-card" href="#action/${act.id}">
                    <span class="px-badge orange">${escapeHtml(act.titleEn)}</span>
                    <strong>${escapeHtml(act.titleKo)}</strong>
                    <div class="sdg-row" style="margin:0.35rem 0 0;">
                      ${act.sdgs.map((sdg) => `<span class="px-sdg-badge">${escapeHtml(sdg)}</span>`).join('')}
                    </div>
                  </a>
                `).join('')}
              </div>
            `}
          </section>

          <section class="scrapbook-section">
            <div class="scrapbook-head">
              <h2>05 · 참여한 활동 기록</h2>
            </div>
            ${j.actionLog.length === 0 ? `
              <div class="scrapbook-empty">
                <p>MY ACTION에서 이야기 공유, 공식 기관 확인, 일상 실천을 체크하면 기록이 차곡차곡 쌓입니다.</p>
              </div>
            ` : `
              <ul class="journey-log-list">
                ${j.actionLog.map((item) => `
                  <li class="journey-log-item">
                    <span class="px-badge ${item.type === 'PRACTICE' ? 'sage' : item.type === 'SHARE' ? 'orange' : 'sky'}">${escapeHtml(item.type)}</span>
                    <span>${escapeHtml(item.label)}</span>
                  </li>
                `).join('')}
              </ul>
            `}
          </section>
        </div>

        <div class="journey-reset-row">
          <button id="btn-reset-journey" class="px-ui-btn sm ghost" type="button">여행 기록 초기화</button>
        </div>
      </div>
    `;

    main.querySelectorAll('[data-unsave-story]').forEach((btn) => {
      btn.addEventListener('click', () => {
        MAG.Journey.toggleSaveStory(btn.getAttribute('data-unsave-story'));
        renderJourney(main);
        showToast('저장 목록에서 제거했습니다.');
      });
    });

    const resetBtn = document.getElementById('btn-reset-journey');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (global.confirm('지금까지 MY JOURNEY에 저장된 방문 국가, 읽은 이야기, 참여 기록을 초기화할까요?')) {
          MAG.Journey.reset();
          refreshNavCounts();
          renderJourney(main);
          showToast('여행 기록을 초기화했습니다.');
        }
      });
    }
  }

  // =========================================================================
  // 8. ABOUT (#about) — PROJECT MANIFESTO & TRANSPARENCY
  // =========================================================================
  function renderAbout(main) {
    main.innerHTML = `
      <div class="mag-narrow page-pad">
        <header class="px-page-header" style="border-bottom:none; margin-bottom:1.25rem;">
          <h1 class="px-page-title">하나의 세계, 함께 만드는 변화</h1>
        </header>

        <blockquote class="about-quote-card">
          “80억 명의 사람에게는 80억 개의 이야기가 있습니다.<br /><br />
          서로 다른 우리의 이야기가 만나, 함께 더 나은 세상을 만들어 갑니다.<br /><br />
          한 사람의 하루를 통해 다른 삶을 이해하고, 협력과 참여로 연결된 세계를 발견합니다.”
        </blockquote>

        <section class="about-principles">
          <article class="px-principle-card">
            <h3>PIXEL WORLD × HUMAN STORIES</h3>
            <p>
              픽셀아트 지구와 세계지도, 전신 2D 픽셀 캐릭터로 친근하게 여행을 시작하고,
              실제 다큐멘터리 사진과 비주얼 노벨 장면 전환을 통해 각 나라 사람들의 하루를 진중하게 경험합니다.
            </p>
          </article>
          <article class="px-principle-card">
            <h3>다층적인 삶과 존엄의 기록</h3>
            <p>
              경제 발전 수준과 무관하게 모든 사회에는 각자의 고민과 꿈이 공존합니다.
              우리는 인물들을 피해자로만 그리지 않고 평범한 일상, 취미, 가족, 주체적인 선택을 함께 보여줍니다.
            </p>
          </article>
          <article class="px-principle-card">
            <h3>가상 인물과 실제 자료의 명확한 구분</h3>
            <p>
              등장하는 인물은 모두 <strong>FICTIONAL COMPOSITE(복합 가상 인물)</strong>로 명시하며,
              배경 사진은 실제 지역 환경을 담은 Wikimedia Commons 다큐멘터리 사진(출처 링크 표기)만 사용합니다.
            </p>
          </article>
          <article class="px-principle-card">
            <h3>검증된 기관과 연대의 실천</h3>
            <p>
              UN Women, UNICEF, UNESCO, ILO, UNHCR, IOM, WMO, IPCC, UN-Habitat 등 공인 기관의
              실제 자료와 참여 방법만 연결하며, 사회 참여를 점수나 경쟁으로 표현하지 않습니다.
            </p>
          </article>
        </section>

        <div class="handoff-actions" style="justify-content:flex-start;">
          <a href="#explore" class="px-ui-btn orange">픽셀 세계지도 탐험하기 →</a>
          <a href="#action" class="px-ui-btn sky">MY ACTION 참여하기</a>
          <a href="#journey" class="px-ui-btn cream">MY JOURNEY 일지 보기</a>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // ROUTER ENTRY
  // =========================================================================
  function renderCurrentRoute() {
    clearPageLoops();
    const { base, param, extra } = parseRoute();
    const main = document.getElementById('page-main');
    if (!main) return;

    updateNavState(base);
    global.scrollTo(0, 0);

    if (base === 'home') {
      renderHomeIntro(main);
    } else if (base === 'explore') {
      renderExplore(main);
    } else if (base === 'character') {
      renderCharacterIntro(main, param);
    } else if (base === 'story') {
      renderVisualNovelStory(main, param);
    } else if (base === 'stories') {
      renderStoriesGrid(main);
    } else if (base === 'action') {
      renderAction(main, param, extra);
    } else if (base === 'journey') {
      renderJourney(main);
    } else if (base === 'about') {
      renderAbout(main);
    } else {
      renderHomeIntro(main);
    }
  }

  global.addEventListener('hashchange', renderCurrentRoute);
  document.addEventListener('DOMContentLoaded', renderCurrentRoute);
})(window);

