export type GenderCategory = '남성' | '여성';
export type FitSilhouette = '전체' | '오버사이즈' | '릴렉스' | '테일러드';
export type FitGoal = '크롭' | '스탠다드' | '세미오버' | '오버핏';
export type MoodStyle = '스트릿' | '캐주얼' | '미니멀' | '워크웨어' | '캠퍼스';
export type TpoCategory =
  | '전체'
  | '스트릿'
  | '미니멀'
  | '워크웨어'
  | '데이트룩'
  | '캠퍼스'
  | '아우터';

export type PriceTier = '전체' | '10만 이하' | '10~20만' | '20~30만' | '30만 이상';

export interface PriceTierMeta {
  id: Exclude<PriceTier, '전체'>;
  label: string;
  rangeLabel: string;
  positioning: string;
  summary: string;
}

export interface BrandRecommendation {
  id: string;
  gender: GenderCategory;
  tier: Exclude<PriceTier, '전체'>;
  brand: string;
  englishName: string;
  priceRange: string;
  avgPrice: number;
  signatureMoods: MoodStyle[];
  tagline: string;
  whyRecommend: string;
  silhouetteHighlight: string;
  bestProduct: ProductItem;
}

export interface ProductColorVariant {
  name: string;
  hex: string;
  toneNote: string;
  filterStyle: string;
}

export type GarmentPixelMode =
  | 'dark-fabric'
  | 'blue-denim'
  | 'light-neutral'
  | 'medium-wool'
  | 'slate-pants'
  | 'leather-jacket';

export interface GarmentMaskSpec {
  polygon: [number, number][];
  excludePolygons?: [number, number][][];
  mode: GarmentPixelMode;
}

export interface ModelFitSample {
  size: string;
  modelName: string;
  heightCm: number;
  weightKg: number;
  bodyType: string;
  fitFeel: string;
  lengthNote: string;
  shoulderNote: string;
  image: string;
}

export interface ProductItem {
  id: string;
  gender: GenderCategory | '공용';
  brand: string;
  name: string;
  price: number;
  image: string;
  category: Exclude<TpoCategory, '전체'>;
  tpo: string[];
  fit: Exclude<FitSilhouette, '전체'>;
  sizes: string[];
  recommendedSpec: string;
  fabricNote: string;
  garmentMask: GarmentMaskSpec;
  colors: ProductColorVariant[];
  modelFits: ModelFitSample[];
}

export interface LookbookHotspot {
  id: string;
  xPercent: number;
  yPercent: number;
  product: ProductItem;
}

export interface LookbookCard {
  id: string;
  gender: GenderCategory;
  title: string;
  creator: string;
  modelHeightCm: number;
  modelWeightKg: number;
  heightRange: [number, number];
  weightRange: [number, number];
  fit: Exclude<FitSilhouette, '전체'>;
  tpo: Exclude<TpoCategory, '전체'>[];
  image: string;
  aspectClass: string;
  spanClass: string;
  likes: number;
  hotspots: LookbookHotspot[];
}

export interface VoteBattleData {
  id: string;
  gender: GenderCategory;
  title: string;
  prompt: string;
  lookA: {
    id: 'A';
    label: string;
    title: string;
    subtitle: string;
    image: string;
    initialVotes: number;
    product: ProductItem;
  };
  lookB: {
    id: 'B';
    label: string;
    title: string;
    subtitle: string;
    image: string;
    initialVotes: number;
    product: ProductItem;
  };
}

export interface RankingProduct extends ProductItem {
  rank: number;
  weeklyGrowth: string;
}

export interface ChatMessage {
  id: string;
  sender: string;
  initials: string;
  text: string;
  timestamp: string;
  isSelf?: boolean;
  sharedProduct?: ProductItem;
}

export interface JointCartItem {
  product: ProductItem;
  size: string;
  colorName?: string;
  colorHex?: string;
  quantity: number;
  addedBy: string;
}

export interface PersonalCartItem {
  product: ProductItem;
  size: string;
  colorName?: string;
  colorHex?: string;
  quantity: number;
}

export interface MoodCombination {
  mood: MoodStyle;
  gender: GenderCategory;
  headline: string;
  summary: string;
  silhouetteRule: string;
  palette: { label: string; hex: string }[];
  featuredImage: string;
  items: {
    role: string;
    stylingTip: string;
    recommendedFit: FitGoal;
    product: ProductItem;
  }[];
}

export type FitFeedbackType = '딱 맞음' | '크게 나옴' | '작게 나옴';

export interface SnapReview {
  id: string;
  gender: GenderCategory;
  authorHandle: string;
  heightCm: number;
  weightKg: number;
  purchasedSize: string;
  purchasedColor: string;
  fitFeedback: FitFeedbackType;
  mood: MoodStyle;
  rating: number;
  reviewText: string;
  snapImage: string;
  product: ProductItem;
  helpfulCount: number;
  createdAt: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_seoul_editorial_1794813213863.jpg';

export const BRAND_HOMEPAGE_URLS: Record<string, string> = {
  디스이즈네버댓: 'https://thisisneverthat.com',
  '디스이즈네버댓 우먼': 'https://thisisneverthat.com',
  '케일 아카이브': 'https://cayl.co.kr',
  '케일 우먼': 'https://cayl.co.kr',
  '앤더슨벨 맨': 'https://anderssonbell.com',
  앤더슨벨: 'https://anderssonbell.com',
  유니폼브릿지: 'https://uniformbridge.com',
  브라운브레스: 'https://brownbreath.com/',
  포터리: 'https://ptry.co.kr',
  '예일 코리아': 'https://yaleapparel.co.kr',
  '무신사 스탠다드': 'https://www.musinsa.com/brands/musinsastandard',
  '무신사 스탠다드 우먼': 'https://www.musinsa.com/brands/musinsastandard',
  트릴리온: 'https://thetrillion.co.kr',
  쿠어: 'https://coor.kr',
  로우클래식: 'https://lowclassic.com',
  '인사일런스 우먼': 'https://www.insilence.co.kr',
  '쿠로 스튜디오': 'https://www.kurostudio.my',
  '마르디 메크르디': 'https://mardimercredi.com',
  스컬프터: 'https://sculptorpage.com',
  마뗑킴: 'https://matinkim.com',
  인스턴트펑크: 'https://instantfunk.kr',
  '호제 아카이브': 'https://hoze.kr',
};

export function getBrandHomepageUrl(brandName: string): string {
  return (
    BRAND_HOMEPAGE_URLS[brandName] ??
    `https://www.musinsa.com/search/goods?keyword=${encodeURIComponent(brandName)}`
  );
}

export function resolveAssetUrl(src: string): string {
  if (
    !src ||
    src.startsWith('data:') ||
    src.startsWith('http://') ||
    src.startsWith('https://') ||
    src.startsWith('blob:')
  ) {
    return src;
  }
  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanSrc = src.startsWith('/') ? src.slice(1) : src;
  return `${normalizedBase}${cleanSrc}`;
}

export function formatKrw(amount: number): string {
  return `${amount.toLocaleString('ko-KR')}원`;
}

export function getPriceTier(price: number): Exclude<PriceTier, '전체'> {
  if (price < 100000) return '10만 이하';
  if (price < 200000) return '10~20만';
  if (price < 300000) return '20~30만';
  return '30만 이상';
}

export function recommendSizeByGoal(
  height: number | '',
  weight: number | '',
  fitGoal: FitGoal,
  availableSizes: string[],
  gender: GenderCategory = '남성',
): { size: string; explanation: string } {
  if (availableSizes.length === 1) {
    return {
      size: availableSizes[0],
      explanation: `원사이즈(${availableSizes[0]}) 제품으로 ${gender} 체형에 관계없이 동일한 실루엣으로 착용 가능합니다.`,
    };
  }

  const defaultH = gender === '여성' ? 164 : 176;
  const defaultW = gender === '여성' ? 52 : 70;
  const h = height === '' ? defaultH : height;
  const w = weight === '' ? defaultW : weight;

  let baseIdx = 1;
  if (gender === '여성') {
    if (h < 161 && w < 49) baseIdx = 0;
    else if (h < 168 && w < 57) baseIdx = 1;
    else if (h < 175 && w < 65) baseIdx = 2;
    else baseIdx = 3;
  } else {
    if (h < 170 && w < 62) baseIdx = 0;
    else if (h < 177 && w < 72) baseIdx = 1;
    else if (h < 184 && w < 82) baseIdx = 2;
    else baseIdx = 3;
  }

  let adjustedIdx = baseIdx;
  if (fitGoal === '크롭') {
    adjustedIdx = Math.max(0, baseIdx - 1);
  } else if (fitGoal === '세미오버') {
    adjustedIdx = Math.min(3, baseIdx + (gender === '여성' ? (w >= 54 ? 1 : 0) : w >= 70 ? 1 : 0));
  } else if (fitGoal === '오버핏') {
    adjustedIdx = Math.min(3, baseIdx + 1);
  }

  const standardOrder = ['S', 'M', 'L', 'XL'];
  const targetLabel = standardOrder[adjustedIdx];
  let resolvedSize = availableSizes[availableSizes.length - 1];

  if (availableSizes.includes(targetLabel)) {
    resolvedSize = targetLabel;
  } else {
    const clampedIdx = Math.min(adjustedIdx, availableSizes.length - 1);
    resolvedSize = availableSizes[clampedIdx];
  }

  const goalDescriptions: Record<FitGoal, string> = {
    크롭: `${gender} ${h}cm / ${w}kg 기준 경쾌한 크롭·세미타이트 비율을 위해 한 단계 낮춘 ${resolvedSize} 사이즈를 추천합니다.`,
    스탠다드: `${gender} ${h}cm / ${w}kg 기준 가장 균형 잡힌 스탠다드 정핏으로 ${resolvedSize} 사이즈가 적합합니다.`,
    세미오버: `${gender} ${h}cm / ${w}kg 기준 자연스러운 어깨 드롭과 여유 기장을 위해 ${resolvedSize} 사이즈를 추천합니다.`,
    오버핏: `${gender} ${h}cm / ${w}kg 기준 루즈하고 입체적인 오버핏 실루엣을 위해 ${resolvedSize} 사이즈를 추천합니다.`,
  };

  return {
    size: resolvedSize,
    explanation: goalDescriptions[fitGoal],
  };
}

const MENS_MODEL_FITS = (
  primaryImg: string,
  altImgA: string,
  altImgB: string,
): ModelFitSample[] => [
  {
    size: 'S',
    modelName: '민준 (남성 슬림)',
    heightCm: 170,
    weightKg: 60,
    bodyType: '슬림 · 보통 어깨',
    fitFeel: '세미 크롭 / 단정한 정핏',
    lengthNote: '벨트라인 아래 골반 윗선 기장',
    shoulderNote: '어깨선이 깔끔하게 떨어지는 핏',
    image: altImgA,
  },
  {
    size: 'M',
    modelName: '현우 (남성 표준)',
    heightCm: 176,
    weightKg: 69,
    bodyType: '표준 · 균형 체형',
    fitFeel: '스탠다드 / 세미 릴렉스',
    lengthNote: '힙 1/3을 덮는 안정적인 기장',
    shoulderNote: '얇은 니트·셔츠 레이어드 여유',
    image: primaryImg,
  },
  {
    size: 'L',
    modelName: '태오 (남성 건장)',
    heightCm: 182,
    weightKg: 78,
    bodyType: '넓은 어깨 · 역삼각',
    fitFeel: '릴렉스 / 루즈 실루엣',
    lengthNote: '힙 중간까지 내려오는 여유 기장',
    shoulderNote: '가슴과 암홀 품이 넉넉한 핏',
    image: altImgB,
  },
  {
    size: 'XL',
    modelName: '도윤 (남성 볼드)',
    heightCm: 187,
    weightKg: 86,
    bodyType: '장신 · 탄탄한 체격',
    fitFeel: '풀 오버사이즈',
    lengthNote: '힙을 충분히 덮는 롱 아웃라인',
    shoulderNote: '헤비 후드 위에도 편안한 어깨 드롭',
    image: primaryImg,
  },
];

const WOMENS_MODEL_FITS = (
  primaryImg: string,
  altImgA: string,
  altImgB: string,
): ModelFitSample[] => [
  {
    size: 'S',
    modelName: '지수 (여성 쁘띠)',
    heightCm: 158,
    weightKg: 46,
    bodyType: '아담 · 슬림 체형',
    fitFeel: '크롭 / 정핏 실루엣',
    lengthNote: '허리 라인을 살려주는 경쾌한 기장',
    shoulderNote: '어깨 1cm 살짝 드롭되는 단정한 핏',
    image: altImgA,
  },
  {
    size: 'M',
    modelName: '서연 (여성 표준)',
    heightCm: 165,
    weightKg: 52,
    bodyType: '표준 · 균형 체형',
    fitFeel: '스탠다드 / 세미 릴렉스',
    lengthNote: '골반을 자연스럽게 덮는 데일리 기장',
    shoulderNote: '이너 티셔츠·니트와 편안한 품',
    image: primaryImg,
  },
  {
    size: 'L',
    modelName: '하린 (여성 톨)',
    heightCm: 172,
    weightKg: 58,
    bodyType: '장신 · 스트레이트 체형',
    fitFeel: '오버사이즈 드레이프',
    lengthNote: '힙 중간을 덮어주는 시크한 기장',
    shoulderNote: '소매와 어깨에 자연스러운 루즈 볼륨',
    image: altImgB,
  },
];

export const PRODUCTS: Record<string, ProductItem> = {
  // === 남성 라인 (MEN) ===
  mensUtilityShell: {
    id: 'prod-mens-utility-shell',
    gender: '남성',
    brand: '디스이즈네버댓',
    name: 'M-테크 3L 유틸리티 쉘 자켓',
    price: 278000,
    image: '/src/assets/images/lookbook_mens_street_1794815227321.jpg',
    category: '아우터',
    tpo: ['스트릿', '캠퍼스', '아우터'],
    fit: '오버사이즈',
    sizes: ['S', 'M', 'L', 'XL'],
    recommendedSpec: '남성 170–188cm · 드롭 숄더 유틸리티 쉘',
    fabricNote: '고밀도 매트 립스탑 나일론과 멀티 카고 포켓, 방수 투웨이 지퍼 사양.',
    garmentMask: {
      polygon: [
        [0.42, 0.225],
        [0.54, 0.225],
        [0.65, 0.27],
        [0.68, 0.41],
        [0.65, 0.52],
        [0.33, 0.52],
        [0.35, 0.37],
        [0.38, 0.27],
      ],
      excludePolygons: [
        [
          [0.45, 0.25],
          [0.51, 0.25],
          [0.49, 0.44],
          [0.45, 0.44],
        ],
      ],
      mode: 'dark-fabric',
    },
    colors: [
      {
        name: '매트 블랙',
        hex: '#18181b',
        toneNote: '빛 반사가 적은 무광 차콜 블랙',
        filterStyle: 'brightness(1) contrast(1.04)',
      },
      {
        name: '딥 인디고',
        hex: '#312e81',
        toneNote: '어반 나이트 무드의 짙은 인디고 네이비',
        filterStyle: 'hue-rotate(210deg) saturate(1.35) brightness(0.96)',
      },
      {
        name: '다크 올리브',
        hex: '#3f4a3c',
        toneNote: '밀리터리 톤의 묵직한 카키 올리브',
        filterStyle: 'sepia(0.25) hue-rotate(45deg) saturate(1.15)',
      },
    ],
    modelFits: MENS_MODEL_FITS(
      '/src/assets/images/lookbook_mens_street_1794815227321.jpg',
      '/src/assets/images/lookbook_denim_workwear_1794813215013.jpg',
      '/src/assets/images/vote_look_b_1794813215326.jpg',
    ),
  },
  mensCargoPants: {
    id: 'prod-mens-cargo',
    gender: '남성',
    brand: '케일 아카이브',
    name: 'M-스트랩 나일론 파라슈트 카고',
    price: 184000,
    image: '/src/assets/images/product_mens_cargo_pants_1796023444863.jpg',
    category: '스트릿',
    tpo: ['스트릿', '캠퍼스'],
    fit: '오버사이즈',
    sizes: ['S', 'M', 'L', 'XL'],
    recommendedSpec: '남성 170–188cm · 입체 무릎 턱 와이드',
    fabricNote: '내구성 높은 타슬란 나일론에 버클 스트랩과 밑단 스토퍼를 결합했습니다.',
    garmentMask: {
      polygon: [
        [0.455, 0.43],
        [0.555, 0.43],
        [0.565, 0.57],
        [0.56, 0.895],
        [0.505, 0.895],
        [0.50, 0.63],
        [0.495, 0.895],
        [0.44, 0.895],
        [0.44, 0.56],
      ],
      excludePolygons: [
        [
          [0.435, 0.495],
          [0.47, 0.495],
          [0.465, 0.60],
          [0.435, 0.60],
        ],
      ],
      mode: 'slate-pants',
    },
    colors: [
      {
        name: '슬레이트 그레이',
        hex: '#475569',
        toneNote: '차가운 콘크리트 무드의 쿨 그레이',
        filterStyle: 'brightness(1.02)',
      },
      {
        name: '옵시디언 블랙',
        hex: '#141418',
        toneNote: '매트한 순수 블랙 톤',
        filterStyle: 'brightness(0.84) contrast(1.12)',
      },
    ],
    modelFits: MENS_MODEL_FITS(
      '/src/assets/images/product_mens_cargo_pants_1796023444863.jpg',
      '/src/assets/images/lookbook_mens_street_1794815227321.jpg',
      '/src/assets/images/lookbook_mens_minimal_1794815227616.jpg',
    ),
  },
  mensDoubleBlazer: {
    id: 'prod-mens-double-blazer',
    gender: '남성',
    brand: '앤더슨벨 맨',
    name: 'M-아키텍처 더블 브레스티드 울 자켓',
    price: 368000,
    image: '/src/assets/images/lookbook_mens_minimal_1794815227616.jpg',
    category: '미니멀',
    tpo: ['미니멀', '데이트룩', '아우터'],
    fit: '테일러드',
    sizes: ['S', 'M', 'L', 'XL'],
    recommendedSpec: '남성 169–187cm · 구조적인 파워 숄더',
    fabricNote: '탄탄한 100% 버진 울 캐시미어 블렌드와 정교한 피크드 라펠 마감.',
    garmentMask: {
      polygon: [
        [0.45, 0.19],
        [0.55, 0.19],
        [0.66, 0.23],
        [0.69, 0.38],
        [0.70, 0.55],
        [0.64, 0.59],
        [0.38, 0.59],
        [0.31, 0.55],
        [0.31, 0.39],
        [0.33, 0.23],
      ],
      excludePolygons: [
        [
          [0.45, 0.18],
          [0.55, 0.18],
          [0.52, 0.36],
          [0.46, 0.36],
        ],
      ],
      mode: 'dark-fabric',
    },
    colors: [
      {
        name: '옵시디언 블랙',
        hex: '#111114',
        toneNote: '은은한 울 광택이 돋보이는 블랙',
        filterStyle: 'brightness(1)',
      },
      {
        name: '차콜 그레이',
        hex: '#3f3f46',
        toneNote: '포멀하고 지적인 미드 차콜',
        filterStyle: 'brightness(1.16) contrast(0.95)',
      },
    ],
    modelFits: MENS_MODEL_FITS(
      '/src/assets/images/lookbook_mens_minimal_1794815227616.jpg',
      '/src/assets/images/vote_look_b_1794813215326.jpg',
      '/src/assets/images/lookbook_mens_street_1794815227321.jpg',
    ),
  },
  mensSelvedgeChore: {
    id: 'prod-selvedge-chore',
    gender: '남성',
    brand: '유니폼브릿지',
    name: 'M-14oz 로우 셀비지 초어 재킷',
    price: 218000,
    image: '/src/assets/images/lookbook_denim_workwear_1794813215013.jpg',
    category: '워크웨어',
    tpo: ['워크웨어', '캠퍼스', '아우터'],
    fit: '릴렉스',
    sizes: ['S', 'M', 'L', 'XL'],
    recommendedSpec: '남성 168–188cm · 박시한 헤리티지 워크 핏',
    fabricNote: '인디고 로프 다잉 셀비지 데님과 브라스 캔톤 버튼 조합.',
    garmentMask: {
      polygon: [
        [0.43, 0.21],
        [0.55, 0.20],
        [0.62, 0.34],
        [0.61, 0.48],
        [0.56, 0.51],
        [0.40, 0.49],
        [0.41, 0.35],
      ],
      mode: 'blue-denim',
    },
    colors: [
      {
        name: '로우 인디고',
        hex: '#1e3a8a',
        toneNote: '경년 변화를 즐길 수 있는 생지 인디고',
        filterStyle: 'brightness(1)',
      },
      {
        name: '워시드 블랙',
        hex: '#27272a',
        toneNote: '빈티지 워싱 흑청 데님',
        filterStyle: 'grayscale(0.88) contrast(1.08)',
      },
    ],
    modelFits: MENS_MODEL_FITS(
      '/src/assets/images/lookbook_denim_workwear_1794813215013.jpg',
      '/src/assets/images/lookbook_mens_street_1794815227321.jpg',
      '/src/assets/images/vote_look_b_1794813215326.jpg',
    ),
  },
  mensCarpenterPants: {
    id: 'prod-carpenter-pants',
    gender: '남성',
    brand: '브라운브레스',
    name: 'M-더블니 워시드 덕 카펜터 팬츠',
    price: 149000,
    image: '/src/assets/images/lookbook_denim_workwear_1794813215013.jpg',
    category: '워크웨어',
    tpo: ['워크웨어', '스트릿'],
    fit: '오버사이즈',
    sizes: ['S', 'M', 'L', 'XL'],
    recommendedSpec: '남성 170–189cm · 스트레이트 와이드 실루엣',
    fabricNote: '엔자임 워싱 가공을 거친 12oz 오가닉 코튼 덕 캔버스.',
    garmentMask: {
      polygon: [
        [0.45, 0.50],
        [0.57, 0.50],
        [0.62, 0.84],
        [0.57, 0.85],
        [0.51, 0.63],
        [0.49, 0.87],
        [0.43, 0.86],
        [0.44, 0.63],
      ],
      mode: 'slate-pants',
    },
    colors: [
      {
        name: '차콜 덕',
        hex: '#333338',
        toneNote: '가먼트 워싱으로 부드럽게 빛바랜 차콜',
        filterStyle: 'brightness(1)',
      },
      {
        name: '샌드 브라운',
        hex: '#78634a',
        toneNote: '워크웨어 정통 감성의 웜 탄 브라운',
        filterStyle: 'sepia(0.55) saturate(1.2)',
      },
    ],
    modelFits: MENS_MODEL_FITS(
      '/src/assets/images/lookbook_denim_workwear_1794813215013.jpg',
      '/src/assets/images/lookbook_mens_street_1794815227321.jpg',
      '/src/assets/images/lookbook_mens_minimal_1794815227616.jpg',
    ),
  },
  mensBalmacaanCoat: {
    id: 'prod-balmacaan-coat',
    gender: '남성',
    brand: '포터리',
    name: 'M-래글런 슬레이트 울 발마칸 코트',
    price: 428000,
    image: '/src/assets/images/vote_look_b_1794813215326.jpg',
    category: '아우터',
    tpo: ['미니멀', '데이트룩', '아우터'],
    fit: '오버사이즈',
    sizes: ['S', 'M', 'L', 'XL'],
    recommendedSpec: '남성 170–190cm · 여유로운 래글런 A라인',
    fabricNote: '이탈리아 버진 울 이중지 원단과 천연 소뿔 단추 적용.',
    garmentMask: {
      polygon: [
        [0.35, 0.20],
        [0.45, 0.18],
        [0.55, 0.18],
        [0.66, 0.22],
        [0.70, 0.42],
        [0.68, 0.51],
        [0.72, 0.67],
        [0.34, 0.70],
        [0.35, 0.52],
        [0.31, 0.47],
        [0.33, 0.32],
      ],
      excludePolygons: [
        [
          [0.44, 0.19],
          [0.55, 0.19],
          [0.59, 0.45],
          [0.60, 0.70],
          [0.40, 0.70],
          [0.42, 0.44],
        ],
      ],
      mode: 'medium-wool',
    },
    colors: [
      {
        name: '슬레이트 그레이',
        hex: '#525866',
        toneNote: '세련된 도시 감성의 쿨 슬레이트 멜란지',
        filterStyle: 'brightness(1)',
      },
      {
        name: '다크 네이비',
        hex: '#172554',
        toneNote: '클래식하고 단정한 딥 네이비 울',
        filterStyle: 'hue-rotate(195deg) saturate(1.3) brightness(0.88)',
      },
    ],
    modelFits: MENS_MODEL_FITS(
      '/src/assets/images/vote_look_b_1794813215326.jpg',
      '/src/assets/images/lookbook_mens_minimal_1794815227616.jpg',
      '/src/assets/images/hero_seoul_editorial_1794813213863.jpg',
    ),
  },
  mensHeavyHoodie: {
    id: 'prod-heavy-hoodie',
    gender: '남성',
    brand: '예일 코리아',
    name: 'M-520gsm 피그먼트 헤비 플리스 후디',
    price: 98000,
    image: '/src/assets/images/product_mens_heavy_hoodie_1796023446414.jpg',
    category: '캠퍼스',
    tpo: ['캠퍼스', '스트릿'],
    fit: '오버사이즈',
    sizes: ['S', 'M', 'L', 'XL'],
    recommendedSpec: '남성 168–188cm · 각 잡힌 2중 후드 볼륨',
    fabricNote: '고중량 코마 프렌치 테리 원단에 텀블 워싱으로 수축 최소화.',
    garmentMask: {
      polygon: [
        [0.44, 0.175],
        [0.565, 0.175],
        [0.60, 0.24],
        [0.64, 0.43],
        [0.625, 0.53],
        [0.58, 0.605],
        [0.43, 0.605],
        [0.39, 0.53],
        [0.375, 0.41],
        [0.405, 0.25],
      ],
      excludePolygons: [
        [
          [0.465, 0.14],
          [0.54, 0.14],
          [0.535, 0.26],
          [0.47, 0.26],
        ],
      ],
      mode: 'light-neutral',
    },
    colors: [
      {
        name: '헤더 애쉬',
        hex: '#71717a',
        toneNote: '레이어드에 가장 활용도 높은 멜란지 애쉬 그레이',
        filterStyle: 'brightness(1)',
      },
      {
        name: '차콜 피그먼트',
        hex: '#27272a',
        toneNote: '빈티지 워싱 질감이 도드라지는 딥 차콜',
        filterStyle: 'brightness(0.8) contrast(1.1)',
      },
    ],
    modelFits: MENS_MODEL_FITS(
      '/src/assets/images/product_mens_heavy_hoodie_1796023446414.jpg',
      '/src/assets/images/lookbook_denim_workwear_1794813215013.jpg',
      '/src/assets/images/lookbook_mens_street_1794815227321.jpg',
    ),
  },
  mensStandardSlacks: {
    id: 'prod-mens-standard-slacks',
    gender: '남성',
    brand: '무신사 스탠다드',
    name: 'M-세미 와이드 히든 밴딩 슬랙스',
    price: 53900,
    image: '/src/assets/images/product_mens_slacks_minimal_1796022640410.jpg',
    category: '미니멀',
    tpo: ['미니멀', '캠퍼스', '데이트룩'],
    fit: '릴렉스',
    sizes: ['S', 'M', 'L', 'XL'],
    recommendedSpec: '남성 168–188cm · 4계절 T/R 사방 스판',
    fabricNote: '구김이 적고 복원력이 뛰어난 T/R 혼방 트윌에 허리 히든 밴딩을 적용했습니다.',
    garmentMask: {
      polygon: [
        [0.445, 0.455],
        [0.565, 0.455],
        [0.565, 0.875],
        [0.51, 0.875],
        [0.50, 0.61],
        [0.495, 0.875],
        [0.445, 0.875],
      ],
      mode: 'dark-fabric',
    },
    colors: [
      {
        name: '딥 블랙',
        hex: '#111114',
        toneNote: '어떤 상의에도 무난히 어울리는 스탠다드 블랙',
        filterStyle: 'brightness(1)',
      },
      {
        name: '다크 슬레이트',
        hex: '#3f3f46',
        toneNote: '가벼운 모노톤 코디에 어울리는 차콜 그레이',
        filterStyle: 'brightness(1.16) contrast(0.95)',
      },
      {
        name: '미드나잇 네이비',
        hex: '#1e293b',
        toneNote: '포멀한 비즈니스 캐주얼에 어울리는 딥 네이비',
        filterStyle: 'hue-rotate(210deg) saturate(1.3)',
      },
    ],
    modelFits: MENS_MODEL_FITS(
      '/src/assets/images/product_mens_slacks_minimal_1796022640410.jpg',
      '/src/assets/images/lookbook_mens_minimal_1794815227616.jpg',
      '/src/assets/images/lookbook_mens_street_1794815227321.jpg',
    ),
  },
  mensTrillionSweat: {
    id: 'prod-mens-trillion-sweat',
    gender: '남성',
    brand: '트릴리온',
    name: 'M-헤비 코튼 투웨이 스웨트 아노락',
    price: 74000,
    image: '/src/assets/images/product_mens_sweat_anorak_1796022642114.jpg',
    category: '캠퍼스',
    tpo: ['캠퍼스', '스트릿'],
    fit: '오버사이즈',
    sizes: ['S', 'M', 'L', 'XL'],
    recommendedSpec: '남성 169–187cm · 드롭 숄더 데일리 스웨트',
    fabricNote: '탄탄한 고밀도 쭈리 면 원단과 넥라인 포인트로 가성비 높은 데일리 웨어.',
    garmentMask: {
      polygon: [
        [0.48, 0.21],
        [0.56, 0.21],
        [0.605, 0.35],
        [0.59, 0.52],
        [0.425, 0.52],
        [0.415, 0.36],
      ],
      excludePolygons: [
        [
          [0.495, 0.21],
          [0.54, 0.21],
          [0.52, 0.3],
          [0.498, 0.28],
        ],
      ],
      mode: 'dark-fabric',
    },
    colors: [
      {
        name: '피그먼트 차콜',
        hex: '#27272a',
        toneNote: '워싱감이 은은한 다크 차콜',
        filterStyle: 'brightness(1)',
      },
      {
        name: '딥 인디고',
        hex: '#1e3a8a',
        toneNote: '차분한 네이비 인디고 컬러',
        filterStyle: 'hue-rotate(210deg) saturate(1.35)',
      },
      {
        name: '포레스트 올리브',
        hex: '#3f4a3c',
        toneNote: '캠퍼스 룩에 어울리는 톤다운 카키',
        filterStyle: 'sepia(0.25) hue-rotate(45deg) saturate(1.15)',
      },
    ],
    modelFits: MENS_MODEL_FITS(
      '/src/assets/images/product_mens_sweat_anorak_1796022642114.jpg',
      '/src/assets/images/lookbook_denim_workwear_1794813215013.jpg',
      '/src/assets/images/lookbook_mens_street_1794815227321.jpg',
    ),
  },
  mensCoorCoat: {
    id: 'prod-mens-coor-coat',
    gender: '남성',
    brand: '쿠어',
    name: 'M-울 캐시미어 발마칸 오버코트',
    price: 349000,
    image: '/src/assets/images/product_mens_cashmere_coat_1796022641699.jpg',
    category: '아우터',
    tpo: ['미니멀', '데이트룩', '아우터'],
    fit: '오버사이즈',
    sizes: ['S', 'M', 'L', 'XL'],
    recommendedSpec: '남성 170–189cm · 릴렉스 캐시미어 드레이프',
    fabricNote: '메리노 울·캐시미어 혼방 이중지 원단으로 가벼우면서도 깊은 드레이프를 유지합니다.',
    garmentMask: {
      polygon: [
        [0.46, 0.25],
        [0.555, 0.25],
        [0.59, 0.34],
        [0.595, 0.57],
        [0.595, 0.72],
        [0.42, 0.72],
        [0.41, 0.55],
        [0.425, 0.33],
      ],
      excludePolygons: [
        [
          [0.465, 0.27],
          [0.505, 0.27],
          [0.505, 0.65],
          [0.465, 0.65],
        ],
      ],
      mode: 'medium-wool',
    },
    colors: [
      {
        name: '차콜 슬레이트',
        hex: '#363d47',
        toneNote: '차분한 모던 그레이시 슬레이트',
        filterStyle: 'brightness(1)',
      },
      {
        name: '딥 네이비',
        hex: '#172554',
        toneNote: '격식 있는 미드나잇 네이비',
        filterStyle: 'hue-rotate(195deg) saturate(1.3) brightness(0.9)',
      },
      {
        name: '에스프레소 브라운',
        hex: '#4a3a2f',
        toneNote: '따뜻한 겨울 감성의 다크 브라운',
        filterStyle: 'sepia(0.45) contrast(1.05)',
      },
    ],
    modelFits: MENS_MODEL_FITS(
      '/src/assets/images/product_mens_cashmere_coat_1796022641699.jpg',
      '/src/assets/images/lookbook_mens_minimal_1794815227616.jpg',
      '/src/assets/images/hero_seoul_editorial_1794813213863.jpg',
    ),
  },

  // === 여성 라인 (WOMEN) ===
  womensNylonParka: {
    id: 'prod-womens-parka',
    gender: '여성',
    brand: '디스이즈네버댓 우먼',
    name: 'W-고어쉘 유틸리티 마운틴 파카',
    price: 258000,
    image: '/src/assets/images/lookbook_gorp_street_1794813214128.jpg',
    category: '아우터',
    tpo: ['스트릿', '캠퍼스', '아우터'],
    fit: '오버사이즈',
    sizes: ['S', 'M', 'L'],
    recommendedSpec: '여성 156–175cm · 드롭 숄더 유틸리티 쉘',
    fabricNote: '3레이어 매트 립스탑 나일론과 허리 스트링 볼륨 조절 기능.',
    garmentMask: {
      polygon: [
        [0.39, 0.19],
        [0.58, 0.18],
        [0.68, 0.25],
        [0.70, 0.44],
        [0.67, 0.55],
        [0.47, 0.56],
        [0.47, 0.43],
        [0.34, 0.56],
        [0.32, 0.34],
      ],
      mode: 'dark-fabric',
    },
    colors: [
      {
        name: '매트 블랙',
        hex: '#18181b',
        toneNote: '빛 반사가 적은 무광 차콜 블랙 톤',
        filterStyle: 'brightness(1) contrast(1.04)',
      },
      {
        name: '딥 인디고',
        hex: '#312e81',
        toneNote: '자연광에서 은은한 인디고 빛이 감도는 네이비',
        filterStyle: 'hue-rotate(210deg) saturate(1.35) brightness(0.96)',
      },
      {
        name: '스톤 올리브',
        hex: '#3f4a3c',
        toneNote: '고프코어 감성의 톤다운 올리브 카키',
        filterStyle: 'sepia(0.25) hue-rotate(45deg) saturate(1.15)',
      },
    ],
    modelFits: WOMENS_MODEL_FITS(
      '/src/assets/images/lookbook_gorp_street_1794813214128.jpg',
      '/src/assets/images/vote_look_a_1794813215884.jpg',
      '/src/assets/images/lookbook_knit_date_1794813215814.jpg',
    ),
  },
  womensSlateCargo: {
    id: 'prod-womens-cargo',
    gender: '여성',
    brand: '케일 우먼',
    name: 'W-와이드 벨티드 나일론 카고 팬츠',
    price: 169000,
    image: '/src/assets/images/product_womens_slate_cargo_1796023447077.jpg',
    category: '스트릿',
    tpo: ['스트릿', '캠퍼스'],
    fit: '릴렉스',
    sizes: ['S', 'M', 'L'],
    recommendedSpec: '여성 155–174cm · 하이웨이스트 입체 카고',
    fabricNote: '가벼운 생활 방수 타슬란 나일론에 허리 비조와 밑단 스트링 적용.',
    garmentMask: {
      polygon: [
        [0.445, 0.39],
        [0.555, 0.39],
        [0.57, 0.53],
        [0.59, 0.72],
        [0.585, 0.885],
        [0.525, 0.885],
        [0.505, 0.62],
        [0.485, 0.885],
        [0.43, 0.885],
        [0.425, 0.65],
        [0.43, 0.50],
      ],
      mode: 'slate-pants',
    },
    colors: [
      {
        name: '슬레이트 그레이',
        hex: '#475569',
        toneNote: '시크한 콘크리트 쿨 그레이',
        filterStyle: 'brightness(1.02)',
      },
      {
        name: '옵시디언',
        hex: '#141418',
        toneNote: '다리가 길어 보이는 다크 블랙',
        filterStyle: 'brightness(0.84) contrast(1.12)',
      },
    ],
    modelFits: WOMENS_MODEL_FITS(
      '/src/assets/images/product_womens_slate_cargo_1796023447077.jpg',
      '/src/assets/images/lookbook_gorp_street_1794813214128.jpg',
      '/src/assets/images/vote_look_a_1794813215884.jpg',
    ),
  },
  womensObsidianBlazer: {
    id: 'prod-obsidian-blazer',
    gender: '여성',
    brand: '앤더슨벨',
    name: 'W-스트럭처드 더블 울 박스 블레이저',
    price: 342000,
    image: '/src/assets/images/lookbook_minimal_blazer_1794813214294.jpg',
    category: '미니멀',
    tpo: ['미니멀', '데이트룩', '아우터'],
    fit: '테일러드',
    sizes: ['S', 'M', 'L'],
    recommendedSpec: '여성 156–175cm · 탄탄한 건축적 숄더 라인',
    fabricNote: '100% 호주산 메리노 울 트윌과 큐프라 하프 라이닝 마감.',
    garmentMask: {
      polygon: [
        [0.35, 0.21],
        [0.46, 0.19],
        [0.56, 0.19],
        [0.66, 0.23],
        [0.70, 0.42],
        [0.67, 0.56],
        [0.34, 0.57],
        [0.32, 0.40],
      ],
      excludePolygons: [
        [
          [0.45, 0.19],
          [0.55, 0.19],
          [0.56, 0.58],
          [0.41, 0.58],
        ],
      ],
      mode: 'dark-fabric',
    },
    colors: [
      {
        name: '옵시디언 블랙',
        hex: '#111114',
        toneNote: '매끄러운 울 광택이 살아있는 딥 블랙',
        filterStyle: 'brightness(1)',
      },
      {
        name: '스모크 차콜',
        hex: '#3f3f46',
        toneNote: '부드럽고 지적인 분위기의 미드 차콜',
        filterStyle: 'brightness(1.16) contrast(0.95)',
      },
      {
        name: '미드나잇 인디고',
        hex: '#1e1b4b',
        toneNote: '포멀과 데일리를 넘나드는 딥 네이비',
        filterStyle: 'hue-rotate(215deg) saturate(1.4)',
      },
    ],
    modelFits: WOMENS_MODEL_FITS(
      '/src/assets/images/lookbook_minimal_blazer_1794813214294.jpg',
      '/src/assets/images/lookbook_knit_date_1794813215814.jpg',
      '/src/assets/images/vote_look_a_1794813215884.jpg',
    ),
  },
  womensPleatedSlacks: {
    id: 'prod-pleated-slacks',
    gender: '여성',
    brand: '로우클래식',
    name: 'W-딥 더블 플리츠 와이드 슬랙스',
    price: 198000,
    image: '/src/assets/images/lookbook_minimal_blazer_1794813214294.jpg',
    category: '미니멀',
    tpo: ['미니멀', '데이트룩'],
    fit: '릴렉스',
    sizes: ['S', 'M', 'L'],
    recommendedSpec: '여성 156–175cm · 발등을 덮는 롱 드레이프',
    fabricNote: '구김이 적은 고밀도 하이 트위스트 차콜 울 블렌드.',
    garmentMask: {
      polygon: [
        [0.41, 0.38],
        [0.60, 0.38],
        [0.63, 0.58],
        [0.68, 0.92],
        [0.58, 0.92],
        [0.51, 0.63],
        [0.46, 0.92],
        [0.37, 0.92],
        [0.38, 0.58],
      ],
      excludePolygons: [
        [
          [0.33, 0.38],
          [0.41, 0.38],
          [0.39, 0.57],
          [0.33, 0.57],
        ],
        [
          [0.60, 0.38],
          [0.69, 0.38],
          [0.69, 0.57],
          [0.60, 0.57],
        ],
      ],
      mode: 'slate-pants',
    },
    colors: [
      {
        name: '다크 차콜',
        hex: '#27272a',
        toneNote: '은은한 멜란지 조직감이 보이는 딥 차콜',
        filterStyle: 'brightness(1)',
      },
      {
        name: '제트 블랙',
        hex: '#09090b',
        toneNote: '미니멀 셋업에 최적화된 순수 블랙',
        filterStyle: 'brightness(0.86) contrast(1.1)',
      },
    ],
    modelFits: WOMENS_MODEL_FITS(
      '/src/assets/images/lookbook_minimal_blazer_1794813214294.jpg',
      '/src/assets/images/lookbook_knit_date_1794813215814.jpg',
      '/src/assets/images/lookbook_gorp_street_1794813214128.jpg',
    ),
  },
  womensMohairCardigan: {
    id: 'prod-mohair-cardigan',
    gender: '여성',
    brand: '인사일런스 우먼',
    name: 'W-브러시드 인디고 모헤어 가디건',
    price: 168000,
    image: '/src/assets/images/lookbook_knit_date_1794813215814.jpg',
    category: '데이트룩',
    tpo: ['데이트룩', '미니멀', '캠퍼스'],
    fit: '릴렉스',
    sizes: ['S', 'M', 'L'],
    recommendedSpec: '여성 155–173cm · 부드러운 헤어리 텍스처',
    fabricNote: '키드 모헤어와 메리노 울 혼방으로 가볍고 포근한 보온감.',
    garmentMask: {
      polygon: [
        [0.35, 0.23],
        [0.46, 0.21],
        [0.58, 0.21],
        [0.68, 0.26],
        [0.72, 0.45],
        [0.68, 0.60],
        [0.57, 0.60],
        [0.57, 0.42],
        [0.45, 0.42],
        [0.44, 0.60],
        [0.31, 0.60],
        [0.31, 0.44],
      ],
      excludePolygons: [
        [
          [0.45, 0.22],
          [0.58, 0.22],
          [0.59, 0.46],
          [0.44, 0.46],
        ],
      ],
      mode: 'blue-denim',
    },
    colors: [
      {
        name: '미드나잇 인디고',
        hex: '#1e295b',
        toneNote: '조명에 따라 깊이감이 달라지는 딥 블루 인디고',
        filterStyle: 'brightness(1)',
      },
      {
        name: '모스 차콜',
        hex: '#363b38',
        toneNote: '차분하고 감성적인 그레이시 차콜',
        filterStyle: 'grayscale(0.75) brightness(1.06)',
      },
    ],
    modelFits: WOMENS_MODEL_FITS(
      '/src/assets/images/lookbook_knit_date_1794813215814.jpg',
      '/src/assets/images/lookbook_minimal_blazer_1794813214294.jpg',
      '/src/assets/images/vote_look_a_1794813215884.jpg',
    ),
  },
  womensLeatherBomber: {
    id: 'prod-leather-bomber',
    gender: '여성',
    brand: '쿠로 스튜디오',
    name: 'W-크롭 램스킨 플라이트 블루종',
    price: 465000,
    image: '/src/assets/images/vote_look_a_1794813215884.jpg',
    category: '아우터',
    tpo: ['스트릿', '데이트룩', '아우터'],
    fit: '테일러드',
    sizes: ['S', 'M', 'L'],
    recommendedSpec: '여성 156–174cm · 하이웨이스트 크롭 기장',
    fabricNote: '베지터블 태닝 매트 양가죽과 탄탄한 헤비 립 커프스.',
    garmentMask: {
      polygon: [
        [0.38, 0.20],
        [0.58, 0.20],
        [0.66, 0.27],
        [0.68, 0.40],
        [0.63, 0.47],
        [0.34, 0.47],
        [0.31, 0.36],
      ],
      excludePolygons: [
        [
          [0.44, 0.21],
          [0.56, 0.21],
          [0.54, 0.44],
          [0.44, 0.44],
        ],
      ],
      mode: 'leather-jacket',
    },
    colors: [
      {
        name: '매트 제트 블랙',
        hex: '#121215',
        toneNote: '자연스러운 가죽 결이 살아있는 저광택 블랙',
        filterStyle: 'brightness(1)',
      },
      {
        name: '에스프레소 브라운',
        hex: '#3b2820',
        toneNote: '빈티지한 깊이가 느껴지는 짙은 다크 브라운',
        filterStyle: 'sepia(0.45) contrast(1.08) brightness(0.95)',
      },
    ],
    modelFits: WOMENS_MODEL_FITS(
      '/src/assets/images/vote_look_a_1794813215884.jpg',
      '/src/assets/images/lookbook_knit_date_1794813215814.jpg',
      '/src/assets/images/lookbook_gorp_street_1794813214128.jpg',
    ),
  },
  womensStandardSlacks: {
    id: 'prod-womens-standard-slacks',
    gender: '여성',
    brand: '무신사 스탠다드 우먼',
    name: 'W-하이웨이스트 와이드 데일리 슬랙스',
    price: 59900,
    image: '/src/assets/images/product_womens_standard_slacks_1796023447899.jpg',
    category: '미니멀',
    tpo: ['미니멀', '캠퍼스', '데이트룩'],
    fit: '릴렉스',
    sizes: ['S', 'M', 'L'],
    recommendedSpec: '여성 155–174cm · 롱 레그 하이웨이스트',
    fabricNote: '탄력 있는 T/R 스트레치 원단으로 하루 종일 편안하고 흐트러짐 없는 실루엣.',
    garmentMask: {
      polygon: [
        [0.45, 0.415],
        [0.555, 0.415],
        [0.57, 0.58],
        [0.56, 0.905],
        [0.505, 0.905],
        [0.50, 0.62],
        [0.495, 0.905],
        [0.435, 0.905],
        [0.435, 0.58],
      ],
      excludePolygons: [
        [
          [0.40, 0.47],
          [0.45, 0.47],
          [0.45, 0.585],
          [0.40, 0.585],
        ],
      ],
      mode: 'slate-pants',
    },
    colors: [
      {
        name: '다크 차콜',
        hex: '#27272a',
        toneNote: '사계절 활용 가능한 차분한 차콜',
        filterStyle: 'brightness(1)',
      },
      {
        name: '제트 블랙',
        hex: '#09090b',
        toneNote: '깔끔한 오피스·캠퍼스용 블랙',
        filterStyle: 'brightness(0.86) contrast(1.1)',
      },
    ],
    modelFits: WOMENS_MODEL_FITS(
      '/src/assets/images/product_womens_standard_slacks_1796023447899.jpg',
      '/src/assets/images/lookbook_minimal_blazer_1794813214294.jpg',
      '/src/assets/images/lookbook_knit_date_1794813215814.jpg',
    ),
  },
  womensMardiKnit: {
    id: 'prod-womens-mardi-knit',
    gender: '여성',
    brand: '마르디 메크르디',
    name: 'W-소프트 크루넥 시그니처 니트',
    price: 89000,
    image: '/src/assets/images/product_womens_knit_casual_1796022642848.jpg',
    category: '데이트룩',
    tpo: ['데이트룩', '캠퍼스'],
    fit: '릴렉스',
    sizes: ['S', 'M', 'L'],
    recommendedSpec: '여성 155–173cm · 감각적인 세미 루즈 핏',
    fabricNote: '부드러운 울 블렌드 게이지로 피부 자극 없이 단독 또는 아우터 이너로 착용하기 좋습니다.',
    garmentMask: {
      polygon: [
        [0.47, 0.255],
        [0.56, 0.255],
        [0.608, 0.35],
        [0.605, 0.46],
        [0.555, 0.465],
        [0.445, 0.465],
        [0.42, 0.45],
        [0.43, 0.33],
      ],
      mode: 'blue-denim',
    },
    colors: [
      {
        name: '미드나잇 네이비',
        hex: '#1e295b',
        toneNote: '얼굴빛을 정돈해 주는 딥 네이비',
        filterStyle: 'brightness(1)',
      },
      {
        name: '스톤 차콜',
        hex: '#363b38',
        toneNote: '은은한 모노톤 차콜 그레이',
        filterStyle: 'grayscale(0.75) brightness(1.06)',
      },
      {
        name: '딥 버건디',
        hex: '#581c2c',
        toneNote: '따뜻한 프렌치 포인트 버건디',
        filterStyle: 'hue-rotate(135deg) saturate(1.25)',
      },
    ],
    modelFits: WOMENS_MODEL_FITS(
      '/src/assets/images/product_womens_knit_casual_1796022642848.jpg',
      '/src/assets/images/lookbook_knit_date_1794813215814.jpg',
      '/src/assets/images/lookbook_minimal_blazer_1794813214294.jpg',
    ),
  },
  womensSculptorCargo: {
    id: 'prod-womens-sculptor-cargo',
    gender: '여성',
    brand: '스컬프터',
    name: 'W-스트링 크롭 워크 집업 후디',
    price: 94000,
    image: '/src/assets/images/product_womens_crop_zipup_1796022642755.jpg',
    category: '스트릿',
    tpo: ['스트릿', '캠퍼스'],
    fit: '오버사이즈',
    sizes: ['S', 'M', 'L'],
    recommendedSpec: '여성 154–172cm · 밑단 스트링으로 기장 조절',
    fabricNote: '워싱 처리된 헤비 코튼 저지에 투웨이 지퍼로 크롭·루즈 핏을 자유롭게 연출합니다.',
    garmentMask: {
      polygon: [
        [0.46, 0.215],
        [0.57, 0.215],
        [0.615, 0.36],
        [0.61, 0.46],
        [0.405, 0.46],
        [0.42, 0.32],
      ],
      excludePolygons: [
        [
          [0.475, 0.22],
          [0.535, 0.22],
          [0.525, 0.41],
          [0.475, 0.41],
        ],
      ],
      mode: 'dark-fabric',
    },
    colors: [
      {
        name: '피그먼트 차콜',
        hex: '#27272a',
        toneNote: '자연스러운 워싱감이 감도는 다크 차콜',
        filterStyle: 'brightness(1)',
      },
      {
        name: '딥 인디고',
        hex: '#312e81',
        toneNote: '스트릿 감성의 짙은 인디고',
        filterStyle: 'hue-rotate(210deg) saturate(1.3)',
      },
    ],
    modelFits: WOMENS_MODEL_FITS(
      '/src/assets/images/product_womens_crop_zipup_1796022642755.jpg',
      '/src/assets/images/lookbook_gorp_street_1794813214128.jpg',
      '/src/assets/images/vote_look_a_1794813215884.jpg',
    ),
  },
  womensMatinJumper: {
    id: 'prod-womens-matin-jumper',
    gender: '여성',
    brand: '마뗑킴',
    name: 'W-코팅 나일론 셔링 집업 점퍼',
    price: 228000,
    image: '/src/assets/images/product_womens_matin_jumper_1796023446371.jpg',
    category: '아우터',
    tpo: ['스트릿', '캠퍼스', '아우터'],
    fit: '릴렉스',
    sizes: ['S', 'M', 'L'],
    recommendedSpec: '여성 155–174cm · 은은한 매트 코팅 볼륨',
    fabricNote: '매트 코팅 나일론 겉감에 소매 셔링과 메탈 하드웨어 포인트를 더했습니다.',
    garmentMask: {
      polygon: [
        [0.46, 0.225],
        [0.555, 0.225],
        [0.60, 0.275],
        [0.62, 0.42],
        [0.605, 0.48],
        [0.54, 0.495],
        [0.455, 0.495],
        [0.40, 0.47],
        [0.395, 0.38],
        [0.42, 0.27],
      ],
      excludePolygons: [
        [
          [0.475, 0.235],
          [0.53, 0.235],
          [0.525, 0.44],
          [0.47, 0.44],
        ],
      ],
      mode: 'dark-fabric',
    },
    colors: [
      {
        name: '카본 블랙',
        hex: '#18181b',
        toneNote: '어느 코디에도 어울리는 시크 블랙',
        filterStyle: 'brightness(1)',
      },
      {
        name: '딥 플럼',
        hex: '#3b0764',
        toneNote: '트렌디한 포인트가 되는 다크 플럼',
        filterStyle: 'hue-rotate(250deg) saturate(1.3)',
      },
    ],
    modelFits: WOMENS_MODEL_FITS(
      '/src/assets/images/product_womens_matin_jumper_1796023446371.jpg',
      '/src/assets/images/vote_look_a_1794813215884.jpg',
      '/src/assets/images/lookbook_gorp_street_1794813214128.jpg',
    ),
  },
  womensInstantCoat: {
    id: 'prod-womens-instant-coat',
    gender: '여성',
    brand: '인스턴트펑크',
    name: 'W-하프 더블 브레스티드 울 자켓',
    price: 328000,
    image: '/src/assets/images/product_womens_half_coat_1796022643483.jpg',
    category: '아우터',
    tpo: ['미니멀', '데이트룩', '아우터'],
    fit: '테일러드',
    sizes: ['S', 'M', 'L'],
    recommendedSpec: '여성 156–175cm · 입체적인 하프 테일러드',
    fabricNote: '탄탄한 울 트윌과 절제된 라펠 라인으로 데일리·오피스 모두 소화하는 아우터입니다.',
    garmentMask: {
      polygon: [
        [0.635, 0.215],
        [0.735, 0.215],
        [0.785, 0.35],
        [0.765, 0.5],
        [0.755, 0.675],
        [0.59, 0.675],
        [0.58, 0.5],
        [0.595, 0.32],
      ],
      excludePolygons: [
        [
          [0.64, 0.23],
          [0.695, 0.23],
          [0.69, 0.45],
          [0.64, 0.45],
        ],
      ],
      mode: 'dark-fabric',
    },
    colors: [
      {
        name: '다크 차콜',
        hex: '#27272a',
        toneNote: '클래식하고 지적인 미드 다크 차콜',
        filterStyle: 'brightness(1)',
      },
      {
        name: '딥 네이비',
        hex: '#1e1b4b',
        toneNote: '오피스·데이트 모두 깔끔한 딥 네이비',
        filterStyle: 'hue-rotate(210deg) saturate(1.3)',
      },
      {
        name: '카멜 올리브',
        hex: '#4f4c3d',
        toneNote: '부드러운 뉴트럴 톤의 차콜 카키',
        filterStyle: 'sepia(0.28) hue-rotate(38deg) saturate(1.1)',
      },
    ],
    modelFits: WOMENS_MODEL_FITS(
      '/src/assets/images/product_womens_half_coat_1796022643483.jpg',
      '/src/assets/images/lookbook_minimal_blazer_1794813214294.jpg',
      '/src/assets/images/lookbook_knit_date_1794813215814.jpg',
    ),
  },

  // === 공용 아이템 (UNISEX) ===
  techBlousonSet: {
    id: 'prod-tech-blouson',
    gender: '공용',
    brand: '무신사 스탠다드',
    name: '매트 테크니컬 패딩 블루종',
    price: 199000,
    image: '/src/assets/images/product_outerwear_showcase_1794813216184.jpg',
    category: '아우터',
    tpo: ['미니멀', '캠퍼스', '아우터'],
    fit: '릴렉스',
    sizes: ['S', 'M', 'L', 'XL'],
    recommendedSpec: '남녀 공용 · 미니멀 스탠드 칼라',
    fabricNote: '3M 신슐레이트 충전재와 매트 마이크로 피치 나일론 겉감.',
    garmentMask: {
      polygon: [
        [0.25, 0.11],
        [0.41, 0.11],
        [0.56, 0.24],
        [0.63, 0.55],
        [0.61, 0.87],
        [0.09, 0.87],
        [0.06, 0.55],
        [0.15, 0.24],
      ],
      mode: 'dark-fabric',
    },
    colors: [
      {
        name: '카본 블랙',
        hex: '#18181b',
        toneNote: '깔끔한 무광 카본 텍스처',
        filterStyle: 'brightness(1)',
      },
      {
        name: '딥 퍼플 인디고',
        hex: '#3b0764',
        toneNote: '미묘한 인디고 틴트가 비치는 어반 컬러',
        filterStyle: 'hue-rotate(250deg) saturate(1.35) brightness(0.95)',
      },
    ],
    modelFits: MENS_MODEL_FITS(
      '/src/assets/images/product_outerwear_showcase_1794813216184.jpg',
      '/src/assets/images/vote_look_a_1794813215884.jpg',
      '/src/assets/images/lookbook_mens_street_1794815227321.jpg',
    ),
  },
  calfskinCrossbody: {
    id: 'prod-calfskin-bag',
    gender: '공용',
    brand: '호제 아카이브',
    name: '스트럭처드 카프스킨 메신저 백',
    price: 245000,
    image: '/src/assets/images/product_calfskin_messenger_1796023444133.jpg',
    category: '미니멀',
    tpo: ['미니멀', '캠퍼스', '데이트룩'],
    fit: '테일러드',
    sizes: ['FREE'],
    recommendedSpec: '남녀 공용 · 13인치 태블릿 수납',
    fabricNote: '풀그레인 엠보 카프스킨과 브러시드 건메탈 버클 하드웨어.',
    garmentMask: {
      polygon: [
        [0.29, 0.28],
        [0.71, 0.28],
        [0.73, 0.45],
        [0.84, 0.72],
        [0.70, 0.75],
        [0.30, 0.75],
        [0.23, 0.68],
        [0.27, 0.42],
      ],
      mode: 'dark-fabric',
    },
    colors: [
      {
        name: '블랙 카프스킨',
        hex: '#141417',
        toneNote: '스크래치에 강한 잔잔한 엠보 블랙',
        filterStyle: 'brightness(1)',
      },
      {
        name: '딥 토프',
        hex: '#57534e',
        toneNote: '차분한 모노톤 코디에 어울리는 그레이시 토프',
        filterStyle: 'sepia(0.28) brightness(1.08)',
      },
    ],
    modelFits: [
      {
        size: 'FREE',
        modelName: '유니섹스 공용 (158–187cm)',
        heightCm: 173,
        weightKg: 62,
        bodyType: '전 체형 스트랩 7단계 조절',
        fitFeel: '크로스 / 숄더 듀얼 핏',
        lengthNote: '골반~허리 라인 맞춤 길이 연출 가능',
        shoulderNote: '코트·패딩 위에도 편안한 스트랩 폭',
        image: '/src/assets/images/product_calfskin_messenger_1796023444133.jpg',
      },
    ],
  },
};

export const LOOKBOOKS: LookbookCard[] = [
  // 남성 룩북 4종
  {
    id: 'look-mens-street',
    gender: '남성',
    title: '성수 브루탈리스트 유틸리티 쉘 코디',
    creator: '@minjun_arch',
    modelHeightCm: 178,
    modelWeightKg: 71,
    heightRange: [168, 188],
    weightRange: [58, 86],
    fit: '오버사이즈',
    tpo: ['스트릿', '캠퍼스', '아우터'],
    image: '/src/assets/images/lookbook_mens_street_1794815227321.jpg',
    aspectClass: 'aspect-[3/4]',
    spanClass: 'md:col-span-6 lg:col-span-4',
    likes: 472,
    hotspots: [
      { id: 'hs-m1', xPercent: 48, yPercent: 32, product: PRODUCTS.mensUtilityShell },
      { id: 'hs-m2', xPercent: 52, yPercent: 66, product: PRODUCTS.mensCargoPants },
    ],
  },
  {
    id: 'look-mens-minimal',
    gender: '남성',
    title: '청담 더블 브레스티드 울 셋업',
    creator: '@hyunwoo.edit',
    modelHeightCm: 180,
    modelWeightKg: 73,
    heightRange: [170, 190],
    weightRange: [60, 86],
    fit: '테일러드',
    tpo: ['미니멀', '데이트룩', '아우터'],
    image: '/src/assets/images/lookbook_mens_minimal_1794815227616.jpg',
    aspectClass: 'aspect-[3/4]',
    spanClass: 'md:col-span-6 lg:col-span-4',
    likes: 534,
    hotspots: [
      { id: 'hs-m3', xPercent: 46, yPercent: 34, product: PRODUCTS.mensDoubleBlazer },
      { id: 'hs-m4', xPercent: 53, yPercent: 65, product: PRODUCTS.mensBalmacaanCoat },
    ],
  },
  {
    id: 'look-mens-balmacaan',
    gender: '남성',
    title: '한남 슬레이트 발마칸 & 인디고 폴로',
    creator: '@doyoon_look',
    modelHeightCm: 183,
    modelWeightKg: 76,
    heightRange: [172, 192],
    weightRange: [64, 88],
    fit: '오버사이즈',
    tpo: ['미니멀', '데이트룩', '아우터'],
    image: '/src/assets/images/vote_look_b_1794813215326.jpg',
    aspectClass: 'aspect-[3/4]',
    spanClass: 'md:col-span-12 lg:col-span-4',
    likes: 410,
    hotspots: [
      { id: 'hs-m5', xPercent: 44, yPercent: 35, product: PRODUCTS.mensBalmacaanCoat },
      { id: 'hs-m6', xPercent: 51, yPercent: 63, product: PRODUCTS.mensDoubleBlazer },
    ],
  },
  {
    id: 'look-denim-workwear',
    gender: '남성',
    title: '을지로 로우 셀비지 워크 유니폼',
    creator: '@taeho_fit',
    modelHeightCm: 181,
    modelWeightKg: 74,
    heightRange: [168, 190],
    weightRange: [60, 88],
    fit: '릴렉스',
    tpo: ['워크웨어', '캠퍼스', '스트릿'],
    image: '/src/assets/images/lookbook_denim_workwear_1794813215013.jpg',
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-12 lg:col-span-6',
    likes: 349,
    hotspots: [
      { id: 'hs-m7', xPercent: 52, yPercent: 31, product: PRODUCTS.mensSelvedgeChore },
      { id: 'hs-m8', xPercent: 49, yPercent: 24, product: PRODUCTS.mensHeavyHoodie },
      { id: 'hs-m9', xPercent: 50, yPercent: 66, product: PRODUCTS.mensCarpenterPants },
    ],
  },

  // 여성 룩북 4종
  {
    id: 'look-gorp-street',
    gender: '여성',
    title: '성수 콘크리트 고프코어 레이어링',
    creator: '@jiwon_k',
    modelHeightCm: 168,
    modelWeightKg: 54,
    heightRange: [155, 176],
    weightRange: [44, 68],
    fit: '오버사이즈',
    tpo: ['스트릿', '캠퍼스', '아우터'],
    image: '/src/assets/images/lookbook_gorp_street_1794813214128.jpg',
    aspectClass: 'aspect-[3/4]',
    spanClass: 'md:col-span-6 lg:col-span-4',
    likes: 418,
    hotspots: [
      { id: 'hs-w1', xPercent: 48, yPercent: 34, product: PRODUCTS.womensNylonParka },
      { id: 'hs-w2', xPercent: 54, yPercent: 66, product: PRODUCTS.womensSlateCargo },
    ],
  },
  {
    id: 'look-minimal-blazer',
    gender: '여성',
    title: '한남 모노크롬 테일러드 셋업',
    creator: '@seoyeon.archive',
    modelHeightCm: 166,
    modelWeightKg: 51,
    heightRange: [154, 175],
    weightRange: [43, 66],
    fit: '테일러드',
    tpo: ['미니멀', '데이트룩', '아우터'],
    image: '/src/assets/images/lookbook_minimal_blazer_1794813214294.jpg',
    aspectClass: 'aspect-[3/4]',
    spanClass: 'md:col-span-6 lg:col-span-4',
    likes: 562,
    hotspots: [
      { id: 'hs-w3', xPercent: 43, yPercent: 33, product: PRODUCTS.womensObsidianBlazer },
      { id: 'hs-w4', xPercent: 51, yPercent: 67, product: PRODUCTS.womensPleatedSlacks },
    ],
  },
  {
    id: 'look-knit-date',
    gender: '여성',
    title: '이브닝 인디고 모헤어 드레이프',
    creator: '@minji_mood',
    modelHeightCm: 162,
    modelWeightKg: 49,
    heightRange: [152, 173],
    weightRange: [42, 64],
    fit: '릴렉스',
    tpo: ['데이트룩', '미니멀'],
    image: '/src/assets/images/lookbook_knit_date_1794813215814.jpg',
    aspectClass: 'aspect-[3/4]',
    spanClass: 'md:col-span-12 lg:col-span-4',
    likes: 491,
    hotspots: [
      { id: 'hs-w5', xPercent: 44, yPercent: 36, product: PRODUCTS.womensMohairCardigan },
      { id: 'hs-w6', xPercent: 53, yPercent: 64, product: PRODUCTS.womensPleatedSlacks },
    ],
  },
  {
    id: 'look-womens-leather',
    gender: '여성',
    title: '연남 크롭 램스킨 & 워시드 와이드 데님',
    creator: '@harin_studio',
    modelHeightCm: 169,
    modelWeightKg: 55,
    heightRange: [156, 177],
    weightRange: [45, 68],
    fit: '테일러드',
    tpo: ['스트릿', '데이트룩', '아우터'],
    image: '/src/assets/images/vote_look_a_1794813215884.jpg',
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-12 lg:col-span-6',
    likes: 438,
    hotspots: [
      { id: 'hs-w7', xPercent: 47, yPercent: 34, product: PRODUCTS.womensLeatherBomber },
      { id: 'hs-w8', xPercent: 51, yPercent: 65, product: PRODUCTS.womensSlateCargo },
    ],
  },
];

export const VOTE_BATTLES: Record<GenderCategory, VoteBattleData> = {
  남성: {
    id: 'battle-mens-seoul',
    gender: '남성',
    title: '남성 주말 OOTD: 유틸리티 쉘 vs 슬레이트 발마칸',
    prompt: '남성 커뮤니티가 가장 선호하는 아우터 실루엣에 투표하세요',
    lookA: {
      id: 'A',
      label: 'Look A',
      title: 'M-테크 3L 유틸리티 쉘 & 파라슈트 카고',
      subtitle: '디스이즈네버댓 · 테크 스트릿',
      image: '/src/assets/images/lookbook_mens_street_1794815227321.jpg',
      initialVotes: 1620,
      product: PRODUCTS.mensUtilityShell,
    },
    lookB: {
      id: 'B',
      label: 'Look B',
      title: '래글런 슬레이트 울 발마칸 코트 셋업',
      subtitle: '포터리 · 여유로운 롱 드레이프',
      image: '/src/assets/images/vote_look_b_1794813215326.jpg',
      initialVotes: 1380,
      product: PRODUCTS.mensBalmacaanCoat,
    },
  },
  여성: {
    id: 'battle-womens-seoul',
    gender: '여성',
    title: '여성 주말 OOTD: 크롭 램스킨 vs 더블 울 블레이저',
    prompt: '여성 커뮤니티가 가장 선호하는 아우터 비율에 투표하세요',
    lookA: {
      id: 'A',
      label: 'Look A',
      title: '크롭 램스킨 블루종 & 워시드 와이드 데님',
      subtitle: '쿠로 스튜디오 · 날렵한 크롭 비율',
      image: '/src/assets/images/vote_look_a_1794813215884.jpg',
      initialVotes: 1482,
      product: PRODUCTS.womensLeatherBomber,
    },
    lookB: {
      id: 'B',
      label: 'Look B',
      title: '스트럭처드 더블 울 박스 블레이저 셋업',
      subtitle: '앤더슨벨 · 모노크롬 테일러드',
      image: '/src/assets/images/lookbook_minimal_blazer_1794813214294.jpg',
      initialVotes: 1218,
      product: PRODUCTS.womensObsidianBlazer,
    },
  },
};

export const MOOD_COMBINATIONS: MoodCombination[] = [
  // === 남성 무드 5종 ===
  {
    mood: '스트릿',
    gender: '남성',
    headline: 'M-테크 3L 쉘 & 파라슈트 카고 테크 스트릿',
    summary:
      '입체 포켓이 돋보이는 테크니컬 쉘 자켓에 볼륨감 있는 카고 팬츠와 헤비 후디를 매치한 남성 성수 스트릿 무드입니다.',
    silhouetteRule: '남성 와이드 쉘 × 스트랩 카고 팬츠 + 밑단 스토퍼 조임 연출',
    palette: [
      { label: '매트 블랙', hex: '#18181b' },
      { label: '슬레이트 그레이', hex: '#475569' },
      { label: '헤더 애쉬', hex: '#71717a' },
    ],
    featuredImage: '/src/assets/images/lookbook_mens_street_1794815227321.jpg',
    items: [
      {
        role: '아우터 · 키 아이템',
        stylingTip: '오버핏 착용 후 밑단 스트링을 조여 역동적인 크롭 볼륨 연출',
        recommendedFit: '오버핏',
        product: PRODUCTS.mensUtilityShell,
      },
      {
        role: '하의 · 파라슈트 카고',
        stylingTip: '스탠다드 사이즈로 무릎 다트와 스트랩 디테일 강조',
        recommendedFit: '스탠다드',
        product: PRODUCTS.mensCargoPants,
      },
      {
        role: '이너 · 레이어드',
        stylingTip: '520gsm 후드를 칼라 밖으로 빼서 입체적인 넥라인 확보',
        recommendedFit: '세미오버',
        product: PRODUCTS.mensHeavyHoodie,
      },
    ],
  },
  {
    mood: '캐주얼',
    gender: '남성',
    headline: '매트 패딩 블루종 & 로우 데님 데일리 캐주얼',
    summary:
      '부담 없는 스탠드 칼라 패딩 블루종에 릴렉스한 이너 후디와 메신저 백을 더한 깔끔한 남성 주말 캐주얼입니다.',
    silhouetteRule: '경량 숏 아우터 × 여유로운 데님 팬츠의 담백한 1:1.8 비율',
    palette: [
      { label: '카본 블랙', hex: '#18181b' },
      { label: '로우 인디고', hex: '#1e3a8a' },
      { label: '애쉬 그레이', hex: '#71717a' },
    ],
    featuredImage: '/src/assets/images/product_outerwear_showcase_1794813216184.jpg',
    items: [
      {
        role: '아우터 · 데일리 블루종',
        stylingTip: '스탠다드 정핏으로 깔끔한 기장감과 핏 유지',
        recommendedFit: '스탠다드',
        product: PRODUCTS.techBlousonSet,
      },
      {
        role: '이너 · 헤비 후디',
        stylingTip: '단품 또는 이너로 활용하기 좋은 세미오버 선택 추천',
        recommendedFit: '세미오버',
        product: PRODUCTS.mensHeavyHoodie,
      },
      {
        role: '백 · 데일리 메신저',
        stylingTip: '크로스 스트랩을 골반 위로 맞춰 활동적인 무드 강조',
        recommendedFit: '스탠다드',
        product: PRODUCTS.calfskinCrossbody,
      },
    ],
  },
  {
    mood: '미니멀',
    gender: '남성',
    headline: '더블 울 블레이저 & 래글런 발마칸 미니멀',
    summary:
      '날렵하게 떨어지는 더블 브레스티드 자켓과 모노톤 슬랙스, 구조적인 카프스킨 백으로 완성하는 남성 미니멀 룩입니다.',
    silhouetteRule: '정교한 테일러드 숄더 × 직선으로 떨어지는 롱 아웃라인',
    palette: [
      { label: '옵시디언', hex: '#111114' },
      { label: '슬레이트', hex: '#525866' },
      { label: '블랙 카프', hex: '#141417' },
    ],
    featuredImage: '/src/assets/images/lookbook_mens_minimal_1794815227616.jpg',
    items: [
      {
        role: '자켓 · 아키텍처 셋업',
        stylingTip: '어깨 라인이 정확히 맞는 스탠다드 정핏 추천',
        recommendedFit: '스탠다드',
        product: PRODUCTS.mensDoubleBlazer,
      },
      {
        role: '아우터 · 롱 오버코트',
        stylingTip: '수트나 자켓 위에도 여유롭게 걸치는 오버핏 발마칸',
        recommendedFit: '오버핏',
        product: PRODUCTS.mensBalmacaanCoat,
      },
      {
        role: '가방 · 포멀 악센트',
        stylingTip: '핸들 토트 또는 숄더로 깔끔하게 연출',
        recommendedFit: '스탠다드',
        product: PRODUCTS.calfskinCrossbody,
      },
    ],
  },
  {
    mood: '워크웨어',
    gender: '남성',
    headline: '14oz 로우 셀비지 데님 & 덕 캔버스 워크',
    summary:
      '묵직한 생지 데님 초어 재킷과 더블니 카펜터 팬츠를 매치해 탄탄한 남성 워크웨어·아메카지 무드를 완성합니다.',
    silhouetteRule: '박시한 미들 기장 초어 재킷 × 스트레이트 와이드 워크 팬츠',
    palette: [
      { label: '로우 인디고', hex: '#1e3a8a' },
      { label: '차콜 덕', hex: '#333338' },
      { label: '헤더 그레이', hex: '#71717a' },
    ],
    featuredImage: '/src/assets/images/lookbook_denim_workwear_1794813215013.jpg',
    items: [
      {
        role: '아우터 · 헤리티지 워크',
        stylingTip: '두꺼운 후디를 이너로 입기 좋은 세미오버 추천',
        recommendedFit: '세미오버',
        product: PRODUCTS.mensSelvedgeChore,
      },
      {
        role: '하의 · 더블니 팬츠',
        stylingTip: '밑단을 한 번 롤업해 부츠·더비슈즈와 투박하게 매치',
        recommendedFit: '오버핏',
        product: PRODUCTS.mensCarpenterPants,
      },
      {
        role: '이너 · 헤비 플리스',
        stylingTip: '탄탄한 후드 각을 데님 칼라 밖으로 자연스럽게 레이어드',
        recommendedFit: '스탠다드',
        product: PRODUCTS.mensHeavyHoodie,
      },
    ],
  },
  {
    mood: '캠퍼스',
    gender: '남성',
    headline: '유틸리티 쉘 & 메신저 백 캠퍼스 룩',
    summary:
      '전공 서적과 노트북 수납이 넉넉한 메신저 백, 구김 걱정 없는 쉘 아우터와 헤비 후디 조합의 실용적 캠퍼스 코디입니다.',
    silhouetteRule: '릴렉스 아우터 × 편한 플리스 이너 & 데일리 메신저 백',
    palette: [
      { label: '매트 블랙', hex: '#18181b' },
      { label: '헤더 애쉬', hex: '#71717a' },
      { label: '딥 인디고', hex: '#312e81' },
    ],
    featuredImage: '/src/assets/images/lookbook_mens_street_1794815227321.jpg',
    items: [
      {
        role: '아우터 · 방풍 쉘',
        stylingTip: '환절기 캠퍼스 이동에 가벼운 세미오버 사이즈 추천',
        recommendedFit: '세미오버',
        product: PRODUCTS.mensUtilityShell,
      },
      {
        role: '이너 · 데일리 후디',
        stylingTip: '하루 종일 편하게 입기 좋은 오버핏 실루엣',
        recommendedFit: '오버핏',
        product: PRODUCTS.mensHeavyHoodie,
      },
      {
        role: '가방 · 13인치 수납',
        stylingTip: '태블릿과 전공 노트를 안정감 있게 수납하는 카프스킨 백',
        recommendedFit: '스탠다드',
        product: PRODUCTS.calfskinCrossbody,
      },
    ],
  },

  // === 여성 무드 5종 ===
  {
    mood: '스트릿',
    gender: '여성',
    headline: '고어쉘 마운틴 파카 & 와이드 카고 우먼 스트릿',
    summary:
      '여성 체형에 맞게 드롭되는 오버사이즈 마운틴 파카와 하이웨이스트 나일론 카고 팬츠의 강렬한 성수 고프코어 무드입니다.',
    silhouetteRule: '오버사이즈 쉘 아우터 × 하이웨이스트 와이드 카고 팬츠',
    palette: [
      { label: '매트 블랙', hex: '#18181b' },
      { label: '슬레이트', hex: '#475569' },
      { label: '스톤 올리브', hex: '#3f4a3c' },
    ],
    featuredImage: '/src/assets/images/lookbook_gorp_street_1794813214128.jpg',
    items: [
      {
        role: '아우터 · 고프코어 쉘',
        stylingTip: '허리 스트링을 조여 여성스러운 웨이스트 라인과 볼륨 동시 연출',
        recommendedFit: '오버핏',
        product: PRODUCTS.womensNylonParka,
      },
      {
        role: '하의 · 하이웨이스트 카고',
        stylingTip: '허리 라인이 안정적으로 잡히는 스탠다드 사이즈 추천',
        recommendedFit: '스탠다드',
        product: PRODUCTS.womensSlateCargo,
      },
      {
        role: '가방 · 스트릿 크로스',
        stylingTip: '스트랩을 짧게 조절해 하이웨이스트 실루엣 유지',
        recommendedFit: '스탠다드',
        product: PRODUCTS.calfskinCrossbody,
      },
    ],
  },
  {
    mood: '캐주얼',
    gender: '여성',
    headline: '크롭 램스킨 블루종 & 모헤어 니트 캐주얼',
    summary:
      '다리가 길어 보이는 크롭 레더 블루종에 포근한 모헤어 가디건과 와이드 팬츠를 믹스한 세련된 여성 주말 캐주얼입니다.',
    silhouetteRule: '크롭 숏 아우터 × 하이웨이스트 롱 와이드 팬츠의 1:2 비율',
    palette: [
      { label: '제트 블랙', hex: '#121215' },
      { label: '미드나잇 블루', hex: '#1e295b' },
      { label: '슬레이트', hex: '#475569' },
    ],
    featuredImage: '/src/assets/images/vote_look_a_1794813215884.jpg',
    items: [
      {
        role: '아우터 · 크롭 레더',
        stylingTip: '허리선 위로 딱 떨어지는 크롭 연출로 다리 비율 극대화',
        recommendedFit: '크롭',
        product: PRODUCTS.womensLeatherBomber,
      },
      {
        role: '니트 · 소프트 포인트',
        stylingTip: '간절기 이너 혹은 단독 아우터로 세미오버 핏 활용',
        recommendedFit: '세미오버',
        product: PRODUCTS.womensMohairCardigan,
      },
      {
        role: '팬츠 · 데일리 와이드',
        stylingTip: '스니커즈나 부츠 위로 넉넉히 떨어지는 스탠다드 핏',
        recommendedFit: '스탠다드',
        product: PRODUCTS.womensSlateCargo,
      },
    ],
  },
  {
    mood: '미니멀',
    gender: '여성',
    headline: '박스 울 블레이저 & 더블 플리츠 슬랙스',
    summary:
      '군더더기 없는 테일러드 블레이저와 바닥까지 우아하게 떨어지는 울 플리츠 슬랙스의 정제된 한남동 미니멀 무드입니다.',
    silhouetteRule: '박시한 테일러드 자켓 × 하이웨이스트 롱 드레이프 슬랙스',
    palette: [
      { label: '옵시디언', hex: '#111114' },
      { label: '다크 차콜', hex: '#27272a' },
      { label: '딥 토프', hex: '#57534e' },
    ],
    featuredImage: '/src/assets/images/lookbook_minimal_blazer_1794813214294.jpg',
    items: [
      {
        role: '아우터 · 박스 블레이저',
        stylingTip: '과하지 않게 어깨선을 살리는 스탠다드 정핏 추천',
        recommendedFit: '스탠다드',
        product: PRODUCTS.womensObsidianBlazer,
      },
      {
        role: '하의 · 플리츠 슬랙스',
        stylingTip: '발등을 덮는 유려한 기장으로 세미오버·정핏 모두 추천',
        recommendedFit: '스탠다드',
        product: PRODUCTS.womensPleatedSlacks,
      },
      {
        role: '백 · 구조적 미니멀',
        stylingTip: '오피스·전시회 룩에 정갈하게 어울리는 카프스킨 백',
        recommendedFit: '스탠다드',
        product: PRODUCTS.calfskinCrossbody,
      },
    ],
  },
  {
    mood: '워크웨어',
    gender: '여성',
    headline: '매트 패딩 블루종 & 유틸리티 카고 워크',
    summary:
      '담백한 스탠드 칼라 블루종에 입체 카고 팬츠와 카프스킨 크로스백을 조합한 여성 어반 워크웨어 룩입니다.',
    silhouetteRule: '컴팩트 블루종 × 볼륨 카고 팬츠의 밸런스 조합',
    palette: [
      { label: '카본 블랙', hex: '#18181b' },
      { label: '슬레이트', hex: '#475569' },
      { label: '블랙 카프', hex: '#141417' },
    ],
    featuredImage: '/src/assets/images/product_outerwear_showcase_1794813216184.jpg',
    items: [
      {
        role: '아우터 · 테크 블루종',
        stylingTip: '크롭하고 단정하게 입으려면 한 단계 작은 크롭 추천',
        recommendedFit: '크롭',
        product: PRODUCTS.techBlousonSet,
      },
      {
        role: '하의 · 유틸리티 카고',
        stylingTip: '여유로운 워크 무드를 위해 세미오버 사이즈 추천',
        recommendedFit: '세미오버',
        product: PRODUCTS.womensSlateCargo,
      },
      {
        role: '가방 · 워크 크로스백',
        stylingTip: '사선 크로스로 매치해 실용적인 유틸리티 감성 강화',
        recommendedFit: '스탠다드',
        product: PRODUCTS.calfskinCrossbody,
      },
    ],
  },
  {
    mood: '캠퍼스',
    gender: '여성',
    headline: '인디고 모헤어 가디건 & 플리츠 캠퍼스 룩',
    summary:
      '부드러운 인디고 모헤어 가디건과 구김 없는 와이드 슬랙스, 13인치 태블릿 수납 메신저 백의 완성형 캠퍼스 코디입니다.',
    silhouetteRule: '소프트 릴렉스 니트웨어 × 편한 와이드 슬랙스 & 메신저 백',
    palette: [
      { label: '미드나잇 인디고', hex: '#1e295b' },
      { label: '다크 차콜', hex: '#27272a' },
      { label: '블랙 카프', hex: '#141417' },
    ],
    featuredImage: '/src/assets/images/lookbook_knit_date_1794813215814.jpg',
    items: [
      {
        role: '니트 · 데일리 가디건',
        stylingTip: '셔츠나 티셔츠 위에 여리여리하게 걸치는 세미오버 핏',
        recommendedFit: '세미오버',
        product: PRODUCTS.womensMohairCardigan,
      },
      {
        role: '하의 · 편한 슬랙스',
        stylingTip: '장시간 강의실에서도 편안한 스탠다드 핏 추천',
        recommendedFit: '스탠다드',
        product: PRODUCTS.womensPleatedSlacks,
      },
      {
        role: '가방 · 캠퍼스 메신저',
        stylingTip: '아이패드와 전공 교재를 깔끔하게 넣는 데일리 백',
        recommendedFit: '스탠다드',
        product: PRODUCTS.calfskinCrossbody,
      },
    ],
  },
];

export const RANKING_PRODUCTS: RankingProduct[] = [
  // 남성 랭킹 1~9
  { ...PRODUCTS.mensUtilityShell, rank: 1, weeklyGrowth: '+21%' },
  { ...PRODUCTS.mensDoubleBlazer, rank: 2, weeklyGrowth: '+17%' },
  { ...PRODUCTS.mensBalmacaanCoat, rank: 3, weeklyGrowth: '+24%' },
  { ...PRODUCTS.mensSelvedgeChore, rank: 4, weeklyGrowth: '+13%' },
  { ...PRODUCTS.mensCargoPants, rank: 5, weeklyGrowth: '+15%' },
  { ...PRODUCTS.mensHeavyHoodie, rank: 6, weeklyGrowth: '+26%' },
  { ...PRODUCTS.mensStandardSlacks, rank: 7, weeklyGrowth: '+31%' },
  { ...PRODUCTS.mensTrillionSweat, rank: 8, weeklyGrowth: '+19%' },
  { ...PRODUCTS.mensCoorCoat, rank: 9, weeklyGrowth: '+18%' },

  // 여성 랭킹 1~11
  { ...PRODUCTS.womensObsidianBlazer, rank: 1, weeklyGrowth: '+22%' },
  { ...PRODUCTS.womensNylonParka, rank: 2, weeklyGrowth: '+19%' },
  { ...PRODUCTS.womensMohairCardigan, rank: 3, weeklyGrowth: '+18%' },
  { ...PRODUCTS.womensLeatherBomber, rank: 4, weeklyGrowth: '+14%' },
  { ...PRODUCTS.womensPleatedSlacks, rank: 5, weeklyGrowth: '+16%' },
  { ...PRODUCTS.womensSlateCargo, rank: 6, weeklyGrowth: '+12%' },
  { ...PRODUCTS.womensStandardSlacks, rank: 7, weeklyGrowth: '+29%' },
  { ...PRODUCTS.womensMardiKnit, rank: 8, weeklyGrowth: '+25%' },
  { ...PRODUCTS.womensSculptorCargo, rank: 9, weeklyGrowth: '+20%' },
  { ...PRODUCTS.womensMatinJumper, rank: 10, weeklyGrowth: '+27%' },
  { ...PRODUCTS.womensInstantCoat, rank: 11, weeklyGrowth: '+16%' },

  // 공용 랭킹 (남/여 모두 노출)
  { ...PRODUCTS.techBlousonSet, rank: 12, weeklyGrowth: '+15%' },
  { ...PRODUCTS.calfskinCrossbody, rank: 13, weeklyGrowth: '+13%' },
];

export const TPO_CATEGORIES: TpoCategory[] = [
  '전체',
  '스트릿',
  '미니멀',
  '워크웨어',
  '데이트룩',
  '캠퍼스',
  '아우터',
];

export const PRICE_TIERS: PriceTier[] = ['전체', '10만 이하', '10~20만', '20~30만', '30만 이상'];

export const PRICE_TIER_META: PriceTierMeta[] = [
  {
    id: '10만 이하',
    label: '10만 원 이하',
    rangeLabel: '3만 ~ 9만 원대',
    positioning: '데일리 에센셜 · 가성비 입문',
    summary:
      '부담 없는 예산으로 핏과 내구성까지 챙길 수 있는 에센셜·캠퍼스 강자 브랜드입니다. 기본 슬랙스, 헤비 플리스, 데일리 니트 구성이 탄탄합니다.',
  },
  {
    id: '10~20만',
    label: '10~20만 원대',
    rangeLabel: '10만 ~ 19만 원대',
    positioning: '컨템포러리 코어 · 데일리 무드',
    summary:
      '무신사 유저 만족도가 가장 높은 핵심 가격대입니다. 원단 워싱, 입체 패턴, 브랜드 고유의 실루엣 완성도가 뚜렷하게 드러납니다.',
  },
  {
    id: '20~30만',
    label: '20~30만 원대',
    rangeLabel: '20만 ~ 29만 원대',
    positioning: '기능성 아우터 · 디자이너 미학',
    summary:
      '3레이어 방풍 쉘, 로우 셀비지 데님, 풀그레인 카프스킨 가방 등 소재 스펙이 한 단계 높아지는 구간으로 아우터·포인트 투자에 좋습니다.',
  },
  {
    id: '30만 이상',
    label: '30만 원 이상',
    rangeLabel: '30만 ~ 50만 원대',
    positioning: '하이엔드 아카이브 · 시그니처 투자',
    summary:
      '호주산 메리노 울, 이탈리아 이중지, 베지터블 양가죽 등 프리미엄 원단과 테일러링이 집약된 장기 소장용 시그니처 브랜드입니다.',
  },
];

export const BRAND_RECOMMENDATIONS: BrandRecommendation[] = [
  // === 남성 10만 이하 ===
  {
    id: 'brand-m-u10-1',
    gender: '남성',
    tier: '10만 이하',
    brand: '무신사 스탠다드',
    englishName: 'MUSINSA STANDARD',
    priceRange: '3만 ~ 8만 원대',
    avgPrice: 53900,
    signatureMoods: ['미니멀', '캐주얼', '캠퍼스'],
    tagline: '한국인 표준 체형 데이터를 반영한 베이직 핏 기준점',
    whyRecommend:
      '구김 적은 T/R 슬랙스부터 레이어드 티셔츠까지 사이즈 편차가 가장 적어 크롭·정핏·세미오버 핏 기준을 잡기 좋습니다.',
    silhouetteHighlight: '정갈한 세미 와이드 & 4계절 T/R 핏',
    bestProduct: PRODUCTS.mensStandardSlacks,
  },
  {
    id: 'brand-m-u10-2',
    gender: '남성',
    tier: '10만 이하',
    brand: '예일 코리아',
    englishName: 'YALE KOREA',
    priceRange: '5만 ~ 9만 원대',
    avgPrice: 98000,
    signatureMoods: ['캠퍼스', '캐주얼', '스트릿'],
    tagline: '고중량 프렌치 테리와 아이비리그 캐주얼 아카이브',
    whyRecommend:
      '520gsm 헤비 플리스 후디가 대표작으로, 10만 원 이하 가격대에서 후드 각이 가장 탄탄하고 세탁 후 수축이 적습니다.',
    silhouetteHighlight: '입체 2중 후드 & 드롭 숄더',
    bestProduct: PRODUCTS.mensHeavyHoodie,
  },
  {
    id: 'brand-m-u10-3',
    gender: '남성',
    tier: '10만 이하',
    brand: '트릴리온',
    englishName: 'TRILLION',
    priceRange: '4만 ~ 8만 원대',
    avgPrice: 74000,
    signatureMoods: ['캠퍼스', '스트릿', '캐주얼'],
    tagline: '합리적인 가격의 워싱 스웨트·데님 데일리 브랜드',
    whyRecommend:
      '트렌디한 세미오버 기장과 피그먼트 워싱 컬러 팔레트가 강점이며, 캠퍼스 데일리 룩으로 회전율이 높습니다.',
    silhouetteHighlight: '여유로운 품 & 경쾌한 총장 밸런스',
    bestProduct: PRODUCTS.mensTrillionSweat,
  },

  // === 남성 10~20만 ===
  {
    id: 'brand-m-1020-1',
    gender: '남성',
    tier: '10~20만',
    brand: '케일 아카이브',
    englishName: 'CAYL ARCHIVE',
    priceRange: '14만 ~ 19만 원대',
    avgPrice: 184000,
    signatureMoods: ['스트릿', '캠퍼스'],
    tagline: '아웃도어 기능성과 도시적 패턴을 결합한 고프코어 레이블',
    whyRecommend:
      '무릎 입체 턱과 밑단 스토퍼 디테일이 뛰어나, 10만 원대 후반 예산으로 완성도 높은 테크 스트릿 팬츠를 고를 때 최우선 추천됩니다.',
    silhouetteHighlight: '입체 다트 와이드 & 튜블러 볼륨',
    bestProduct: PRODUCTS.mensCargoPants,
  },
  {
    id: 'brand-m-1020-2',
    gender: '남성',
    tier: '10~20만',
    brand: '브라운브레스',
    englishName: 'BROWNBREATH',
    priceRange: '11만 ~ 17만 원대',
    avgPrice: 149000,
    signatureMoods: ['워크웨어', '스트릿'],
    tagline: '서울 1세대 스트릿·워크웨어 기반의 헤비 캔버스 팬츠',
    whyRecommend:
      '12oz 덕 캔버스 원단에 엔자임 워싱을 더해 초보자가 입어도 뻣뻣하지 않고 자연스러운 워크웨어 주름이 잡힙니다.',
    silhouetteHighlight: '더블니 스트레이트 와이드',
    bestProduct: PRODUCTS.mensCarpenterPants,
  },
  {
    id: 'brand-m-1020-3',
    gender: '남성',
    tier: '10~20만',
    brand: '무신사 스탠다드',
    englishName: 'MUSINSA STANDARD OUTER',
    priceRange: '12만 ~ 19만 원대',
    avgPrice: 199000,
    signatureMoods: ['미니멀', '캐주얼', '캠퍼스'],
    tagline: '신슐레이트 등 검증된 충전재·원단 스펙의 테크 아우터',
    whyRecommend:
      '10만 원대 후반 예산에서 가장 군더더기 없는 매트 블루종을 찾고 있다면 보온성과 심플한 비율 면에서 실패 확률이 적습니다.',
    silhouetteHighlight: '깔끔한 스탠드 칼라 숏 릴렉스',
    bestProduct: PRODUCTS.techBlousonSet,
  },

  // === 남성 20~30만 ===
  {
    id: 'brand-m-2030-1',
    gender: '남성',
    tier: '20~30만',
    brand: '디스이즈네버댓',
    englishName: 'THISISNEVERTHAT',
    priceRange: '21만 ~ 29만 원대',
    avgPrice: 278000,
    signatureMoods: ['스트릿', '캠퍼스', '캐주얼'],
    tagline: '국내 스트릿 씬을 대표하는 3L 테크 쉘 아우터 명가',
    whyRecommend:
      '방풍·발수 기능성과 트렌디한 드롭 숄더 비율의 균형이 탁월해, 20만 원대 아우터 투자 시 만족도가 가장 높습니다.',
    silhouetteHighlight: '드롭 숄더 · 스트링 크롭 변환 쉘',
    bestProduct: PRODUCTS.mensUtilityShell,
  },
  {
    id: 'brand-m-2030-2',
    gender: '남성',
    tier: '20~30만',
    brand: '유니폼브릿지',
    englishName: 'UNIFORM BRIDGE',
    priceRange: '19만 ~ 26만 원대',
    avgPrice: 218000,
    signatureMoods: ['워크웨어', '캐주얼', '캠퍼스'],
    tagline: '아메리칸 워크웨어·빈티지 밀리터리를 정갈하게 재해석',
    whyRecommend:
      '14oz 셀비지 데님과 브라스 캔톤 버튼 등 부자재 밀도가 높아 오래 입을수록 에이징이 살아나는 워크 재킷을 선보입니다.',
    silhouetteHighlight: '박시한 미들 기장 워크 재킷',
    bestProduct: PRODUCTS.mensSelvedgeChore,
  },
  {
    id: 'brand-m-2030-3',
    gender: '남성',
    tier: '20~30만',
    brand: '호제 아카이브',
    englishName: 'HOZE ARCHIVE',
    priceRange: '22만 ~ 28만 원대',
    avgPrice: 245000,
    signatureMoods: ['미니멀', '캠퍼스', '캐주얼'],
    tagline: '풀그레인 카프스킨 기반의 건축적 데일리 레더 백',
    whyRecommend:
      '모노톤 미니멀 코디부터 캠퍼스 캐주얼까지 룩 전체의 밀도를 끌어올려 주는 합리적 20만 원대 가죽 가방 브랜드입니다.',
    silhouetteHighlight: '구조적 스퀘어 바디 & 매트 버클',
    bestProduct: PRODUCTS.calfskinCrossbody,
  },

  // === 남성 30만 이상 ===
  {
    id: 'brand-m-o30-1',
    gender: '남성',
    tier: '30만 이상',
    brand: '앤더슨벨 맨',
    englishName: 'ANDERSSON BELL MEN',
    priceRange: '32만 ~ 58만 원대',
    avgPrice: 368000,
    signatureMoods: ['미니멀', '캐주얼'],
    tagline: '북유럽 테일러링과 서울 아방가르드가 결합된 디자이너 하우스',
    whyRecommend:
      '버진 울·캐시미어 블렌드 원단과 파워 숄더 패턴의 조형미가 독보적이어서, 격식 있는 자리와 에디토리얼 룩을 모두 커버합니다.',
    silhouetteHighlight: '건축적 더블 브레스티드 숄더',
    bestProduct: PRODUCTS.mensDoubleBlazer,
  },
  {
    id: 'brand-m-o30-2',
    gender: '남성',
    tier: '30만 이상',
    brand: '포터리',
    englishName: 'POTTERY',
    priceRange: '35만 ~ 62만 원대',
    avgPrice: 428000,
    signatureMoods: ['미니멀', '캐주얼'],
    tagline: '모던 유니폼 철학을 바탕으로 한 프리미엄 테일러링 코트',
    whyRecommend:
      '이탈리아 이중지 울과 래글런 패턴 덕분에 체형에 구애받지 않고 자연스럽게 A라인으로 흐르는 하이엔드 코트 핏을 보여줍니다.',
    silhouetteHighlight: '유려한 래글런 A라인 롱 드레이프',
    bestProduct: PRODUCTS.mensBalmacaanCoat,
  },
  {
    id: 'brand-m-o30-3',
    gender: '남성',
    tier: '30만 이상',
    brand: '쿠어',
    englishName: 'COOR',
    priceRange: '31만 ~ 48만 원대',
    avgPrice: 349000,
    signatureMoods: ['미니멀', '캐주얼'],
    tagline: '정제된 뉴트럴 톤과 울·캐시미어 아우터 전문 브랜드',
    whyRecommend:
      '과하지 않은 세미오버 패턴과 가벼운 이중지 울 원단으로 30만 원대 첫 프리미엄 코트 입문용으로 가장 인기가 높습니다.',
    silhouetteHighlight: '세미오버 캐시미어 발마칸 드레이프',
    bestProduct: PRODUCTS.mensCoorCoat,
  },

  // === 여성 10만 이하 ===
  {
    id: 'brand-w-u10-1',
    gender: '여성',
    tier: '10만 이하',
    brand: '무신사 스탠다드 우먼',
    englishName: 'MUSINSA STANDARD WOMAN',
    priceRange: '3만 ~ 8만 원대',
    avgPrice: 59900,
    signatureMoods: ['미니멀', '캠퍼스', '캐주얼'],
    tagline: '여성 체형별 총장·밑위를 세분화한 데일리 슬랙스 강자',
    whyRecommend:
      '하이웨이스트 라인이 허리를 안정감 있게 잡아주고 T/R 스판 원단이 다리 라인을 매끈하게 정리해 가성비가 매우 높습니다.',
    silhouetteHighlight: '하이웨이스트 롱 레그 드레이프',
    bestProduct: PRODUCTS.womensStandardSlacks,
  },
  {
    id: 'brand-w-u10-2',
    gender: '여성',
    tier: '10만 이하',
    brand: '마르디 메크르디',
    englishName: 'MARDI MERCREDI',
    priceRange: '6만 ~ 9만 원대',
    avgPrice: 89000,
    signatureMoods: ['캐주얼', '캠퍼스'],
    tagline: '프렌치 캐주얼 감성과 부드러운 데일리 니트웨어',
    whyRecommend:
      '10만 원 이하 예산에서 칙칙하지 않고 포인트가 되는 실루엣의 크루넥 니트·스웻류를 찾는 여성 유저에게 가장 반응이 좋습니다.',
    silhouetteHighlight: '여리한 어깨선 & 세미 루즈 크루넥',
    bestProduct: PRODUCTS.womensMardiKnit,
  },
  {
    id: 'brand-w-u10-3',
    gender: '여성',
    tier: '10만 이하',
    brand: '스컬프터',
    englishName: 'SCULPTOR',
    priceRange: '6만 ~ 9만 원대',
    avgPrice: 94000,
    signatureMoods: ['스트릿', '캠퍼스', '워크웨어'],
    tagline: '빈티지 워싱과 크롭 비율이 돋보이는 우먼 스트릿 하우스',
    whyRecommend:
      '투웨이 지퍼와 밑단 스트링 디테일이 있어 하이웨이스트 와이드 팬츠와 함께 크롭·오버핏을 모두 연출하기 좋습니다.',
    silhouetteHighlight: '투웨이 크롭 조절 워싱 저지',
    bestProduct: PRODUCTS.womensSculptorCargo,
  },

  // === 여성 10~20만 ===
  {
    id: 'brand-w-1020-1',
    gender: '여성',
    tier: '10~20만',
    brand: '인사일런스 우먼',
    englishName: 'INSILENCE WOMAN',
    priceRange: '13만 ~ 19만 원대',
    avgPrice: 168000,
    signatureMoods: ['캠퍼스', '미니멀', '캐주얼'],
    tagline: '섬세한 헤어리 텍스처와 차분한 색감의 컨템포러리 니트',
    whyRecommend:
      '키드 모헤어·메리노 울 혼방 특유의 가벼운 볼륨감이 10만 원대 중반 가격에서도 고급스러운 데이트·캠퍼스 무드를 완성합니다.',
    silhouetteHighlight: '소프트 헤어리 드롭 숄더',
    bestProduct: PRODUCTS.womensMohairCardigan,
  },
  {
    id: 'brand-w-1020-2',
    gender: '여성',
    tier: '10~20만',
    brand: '케일 우먼',
    englishName: 'CAYL WOMAN',
    priceRange: '14만 ~ 19만 원대',
    avgPrice: 169000,
    signatureMoods: ['스트릿', '워크웨어'],
    tagline: '허리 비조와 밑단 스트링으로 핏을 조절하는 우먼 유틸리티 팬츠',
    whyRecommend:
      '여성 허리선에 맞춰 하이웨이스트로 떨어지면서도 발등까지 볼륨 있게 내려와 스트릿·워크웨어 코디에 활용도가 높습니다.',
    silhouetteHighlight: '하이웨이스트 입체 카고 볼륨',
    bestProduct: PRODUCTS.womensSlateCargo,
  },
  {
    id: 'brand-w-1020-3',
    gender: '여성',
    tier: '10~20만',
    brand: '로우클래식',
    englishName: 'LOW CLASSIC',
    priceRange: '16만 ~ 22만 원대',
    avgPrice: 198000,
    signatureMoods: ['미니멀', '캐주얼'],
    tagline: '유려한 플리츠와 하이 트위스트 울 드레이프의 서울 디자이너',
    whyRecommend:
      '걸을 때마다 찰랑이는 깊은 더블 플리츠 주름이 돋보여, 20만 원 미만 예산으로 디자이너 슬랙스 핏을 경험하기 좋습니다.',
    silhouetteHighlight: '딥 더블 플리츠 롱 와이드',
    bestProduct: PRODUCTS.womensPleatedSlacks,
  },

  // === 여성 20~30만 ===
  {
    id: 'brand-w-2030-1',
    gender: '여성',
    tier: '20~30만',
    brand: '디스이즈네버댓 우먼',
    englishName: 'THISISNEVERTHAT WOMAN',
    priceRange: '22만 ~ 28만 원대',
    avgPrice: 258000,
    signatureMoods: ['스트릿', '캠퍼스', '워크웨어'],
    tagline: '허리 스트링 조절로 여성 실루엣을 살린 3레이어 고어쉘',
    whyRecommend:
      '어깨가 넓어 보이지 않는 래글런 패턴과 허리 핏 조절 기능 덕분에 고프코어 무드를 부담 없이 소화할 수 있습니다.',
    silhouetteHighlight: '웨이스트 스트링 3L 마운틴 쉘',
    bestProduct: PRODUCTS.womensNylonParka,
  },
  {
    id: 'brand-w-2030-2',
    gender: '여성',
    tier: '20~30만',
    brand: '호제 아카이브',
    englishName: 'HOZE ARCHIVE',
    priceRange: '22만 ~ 28만 원대',
    avgPrice: 245000,
    signatureMoods: ['미니멀', '캠퍼스', '워크웨어'],
    tagline: '태블릿 수납력과 시크한 스퀘어 쉐입을 겸비한 가죽 백',
    whyRecommend:
      '스트랩 폭과 길이 조절이 넓어 블레이저·가디건·아우터 위 어디에나 깔끔한 미니멀 포인트가 됩니다.',
    silhouetteHighlight: '엠보 카프스킨 · 7단계 스트랩',
    bestProduct: PRODUCTS.calfskinCrossbody,
  },
  {
    id: 'brand-w-2030-3',
    gender: '여성',
    tier: '20~30만',
    brand: '마뗑킴',
    englishName: 'MATIN KIM',
    priceRange: '20만 ~ 28만 원대',
    avgPrice: 228000,
    signatureMoods: ['스트릿', '캐주얼', '캠퍼스'],
    tagline: '메탈 하드웨어와 러프한 셔링 실루엣의 서울 컨템포러리',
    whyRecommend:
      '코팅 나일론 텍스처와 입체 소매 셔링 덕분에 데님·카고 팬츠 어느 하의와 매치해도 트렌디한 존재감을 발휘합니다.',
    silhouetteHighlight: '매트 코팅 셔링 & 릴렉스 크롭',
    bestProduct: PRODUCTS.womensMatinJumper,
  },

  // === 여성 30만 이상 ===
  {
    id: 'brand-w-o30-1',
    gender: '여성',
    tier: '30만 이상',
    brand: '앤더슨벨',
    englishName: 'ANDERSSON BELL WOMAN',
    priceRange: '32만 ~ 54만 원대',
    avgPrice: 342000,
    signatureMoods: ['미니멀', '캐주얼'],
    tagline: '100% 호주산 메리노 울과 건축적 박스 숄더 블레이저',
    whyRecommend:
      '각 잡힌 어깨선과 큐프라 하프 라이닝 덕분에 오래 입어도 핏이 무너지지 않는 대표 하이엔드 테일러드 브랜드입니다.',
    silhouetteHighlight: '스트럭처드 박스 숄더 테일러드',
    bestProduct: PRODUCTS.womensObsidianBlazer,
  },
  {
    id: 'brand-w-o30-2',
    gender: '여성',
    tier: '30만 이상',
    brand: '쿠로 스튜디오',
    englishName: 'KURO STUDIO',
    priceRange: '42만 ~ 65만 원대',
    avgPrice: 465000,
    signatureMoods: ['스트릿', '캐주얼'],
    tagline: '베지터블 태닝 매트 양가죽을 사용한 크롭 레더 아틀리에',
    whyRecommend:
      '광택을 억제한 고급 램스킨과 허리선 위 크롭 비율이 다리를 훨씬 길어 보이게 만들어 장기 소장 가치가 높습니다.',
    silhouetteHighlight: '저광택 램스킨 · 하이웨이스트 크롭',
    bestProduct: PRODUCTS.womensLeatherBomber,
  },
  {
    id: 'brand-w-o30-3',
    gender: '여성',
    tier: '30만 이상',
    brand: '인스턴트펑크',
    englishName: 'INSTANTFUNK',
    priceRange: '30만 ~ 48만 원대',
    avgPrice: 328000,
    signatureMoods: ['미니멀', '캐주얼', '캠퍼스'],
    tagline: '클래식한 테일러링에 모던한 볼륨을 더한 컨템포러리 아우터',
    whyRecommend:
      '탄탄한 울 트윌과 절제된 라펠 각도 덕분에 오피스, 전시회, 데이트까지 폭넓게 활용되는 투자용 아우터를 제안합니다.',
    silhouetteHighlight: '절제된 하프 더블 테일러드 실루엣',
    bestProduct: PRODUCTS.womensInstantCoat,
  },
];

export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-1',
    sender: '민지',
    initials: 'MJ',
    text: '여성 라인 고어쉘 마운틴 파카 공동 장바구니에 담았어! M 사이즈가 힙 덮는 기장으로 딱 맞아.',
    timestamp: '23:08',
    sharedProduct: PRODUCTS.womensNylonParka,
  },
  {
    id: 'msg-2',
    sender: '태오',
    initials: 'TO',
    text: '나는 남성 라인 M-테크 쉘 자켓이랑 발마칸 코트 비교 중! 같이 장바구니 맞춰보자.',
    timestamp: '23:10',
  },
  {
    id: 'msg-3',
    sender: '민지',
    initials: 'MJ',
    text: '카프스킨 메신저 백(공용)도 추가해서 합배송 무료조건 맞췄어!',
    timestamp: '23:11',
  },
];

export const INITIAL_JOINT_CART: JointCartItem[] = [
  {
    product: PRODUCTS.womensNylonParka,
    size: 'M',
    colorName: PRODUCTS.womensNylonParka.colors[0].name,
    colorHex: PRODUCTS.womensNylonParka.colors[0].hex,
    quantity: 1,
    addedBy: '민지',
  },
  {
    product: PRODUCTS.mensUtilityShell,
    size: 'L',
    colorName: PRODUCTS.mensUtilityShell.colors[0].name,
    colorHex: PRODUCTS.mensUtilityShell.colors[0].hex,
    quantity: 1,
    addedBy: '태오',
  },
  {
    product: PRODUCTS.calfskinCrossbody,
    size: 'FREE',
    colorName: PRODUCTS.calfskinCrossbody.colors[0].name,
    colorHex: PRODUCTS.calfskinCrossbody.colors[0].hex,
    quantity: 1,
    addedBy: '민지',
  },
];

export const ROOM_PARTICIPANTS = [
  { name: '나 (호스트)', initials: '나', role: '호스트' },
  { name: '민지', initials: 'MJ', role: '여성 스타일링' },
  { name: '태오', initials: 'TO', role: '남성 스타일링' },
];

export const INITIAL_SNAP_REVIEWS: SnapReview[] = [
  // 남성 스냅 리뷰 4건 (룩북과 겹치지 않는 전용 착용 스냅)
  {
    id: 'snap-m1',
    gender: '남성',
    authorHandle: '@seoul_hyunwoo',
    heightCm: 176,
    weightKg: 69,
    purchasedSize: 'M',
    purchasedColor: '피그먼트 차콜',
    fitFeedback: '딱 맞음',
    mood: '캠퍼스',
    rating: 5,
    reviewText:
      '평소 100 입는데 M 가니까 안에 티셔츠 레이어드하고도 어깨 드롭이 자연스럽게 떨어집니다. 투웨이 스웨트 아노락이라 넥라인 연출이 편해 만족도 최상입니다.',
    snapImage: '/src/assets/images/product_mens_sweat_anorak_1796022642114.jpg',
    product: PRODUCTS.mensTrillionSweat,
    helpfulCount: 42,
    createdAt: '2시간 전',
  },
  {
    id: 'snap-m2',
    gender: '남성',
    authorHandle: '@jaemin_minimal',
    heightCm: 180,
    weightKg: 73,
    purchasedSize: 'L',
    purchasedColor: '딥 블랙',
    fitFeedback: '딱 맞음',
    mood: '미니멀',
    rating: 5,
    reviewText:
      '세미 와이드 핏인데 히든 밴딩이라 장시간 앉아 있어도 복부가 편합니다. T/R 트윌 원단이라 구김이 적고 출근룩이랑 데이트룩 둘 다 잘 입어요.',
    snapImage: '/src/assets/images/product_mens_slacks_minimal_1796022640410.jpg',
    product: PRODUCTS.mensStandardSlacks,
    helpfulCount: 37,
    createdAt: '5시간 전',
  },
  {
    id: 'snap-m3',
    gender: '남성',
    authorHandle: '@euljiro_work',
    heightCm: 182,
    weightKg: 76,
    purchasedSize: 'L',
    purchasedColor: '헤더 애쉬',
    fitFeedback: '크게 나옴',
    mood: '스트릿',
    rating: 4,
    reviewText:
      '520gsm 헤비 플리스라 후드 각이 확실하게 살아있고 세탁 후에도 핏이 탄탄합니다. 평소 105 입는데 세미오버하게 딱 좋아요.',
    snapImage: '/src/assets/images/product_mens_heavy_hoodie_1796023446414.jpg',
    product: PRODUCTS.mensHeavyHoodie,
    helpfulCount: 29,
    createdAt: '어제',
  },
  {
    id: 'snap-m4',
    gender: '남성',
    authorHandle: '@hannam_doyoon',
    heightCm: 184,
    weightKg: 78,
    purchasedSize: 'L',
    purchasedColor: '차콜 슬레이트',
    fitFeedback: '크게 나옴',
    mood: '미니멀',
    rating: 5,
    reviewText:
      '캐시미어 혼방 이중지 울이라 가벼운데도 코트 자락 드레이프가 깊게 흐릅니다. 차콜 슬레이트 색감이 실물이 훨씬 세련됐네요.',
    snapImage: '/src/assets/images/product_mens_cashmere_coat_1796022641699.jpg',
    product: PRODUCTS.mensCoorCoat,
    helpfulCount: 54,
    createdAt: '2일 전',
  },
  {
    id: 'snap-m5',
    gender: '남성',
    authorHandle: '@seongsu_taemin',
    heightCm: 176,
    weightKg: 70,
    purchasedSize: 'M',
    purchasedColor: '카본 블랙',
    fitFeedback: '작게 나옴',
    mood: '캐주얼',
    rating: 5,
    reviewText:
      '총장과 가슴 품이 콤팩트하게 나온 편이라 니트 위에 딱 맞게 입으니 실루엣이 깔끔합니다. 두꺼운 후드와 레이어드하려면 한 치수 업 추천해요.',
    snapImage: '/src/assets/images/snap_mens_small_blouson_1796023773143.jpg',
    product: PRODUCTS.techBlousonSet,
    helpfulCount: 39,
    createdAt: '6시간 전',
  },
  {
    id: 'snap-m6',
    gender: '남성',
    authorHandle: '@hannam_junho',
    heightCm: 181,
    weightKg: 74,
    purchasedSize: 'M',
    purchasedColor: '차콜 그레이',
    fitFeedback: '작게 나옴',
    mood: '미니멀',
    rating: 4,
    reviewText:
      '허리와 암홀 라인이 슬림하게 잡혀 있어서 정사이즈 M 착용 시 핏이 타이트하게 떨어집니다. 어깨가 넓은 편이라면 L 선택이 훨씬 여유로워요.',
    snapImage: '/src/assets/images/snap_mens_small_blazer_1796023774290.jpg',
    product: PRODUCTS.mensDoubleBlazer,
    helpfulCount: 31,
    createdAt: '1일 전',
  },

  // 여성 스냅 리뷰 6건 (룩북과 겹치지 않는 전용 착용 스냅)
  {
    id: 'snap-w1',
    gender: '여성',
    authorHandle: '@seongsu_jiwon',
    heightCm: 166,
    weightKg: 52,
    purchasedSize: 'M',
    purchasedColor: '피그먼트 차콜',
    fitFeedback: '크게 나옴',
    mood: '스트릿',
    rating: 5,
    reviewText:
      '크롭하게도 입고 싶고 루즈하게도 입고 싶어서 M 선택했는데 밑단 스트링 덕분에 카고 팬츠랑 비율이 딱 맞습니다. 투웨이 지퍼 활용도가 높아요.',
    snapImage: '/src/assets/images/product_womens_crop_zipup_1796022642755.jpg',
    product: PRODUCTS.womensSculptorCargo,
    helpfulCount: 48,
    createdAt: '1시간 전',
  },
  {
    id: 'snap-w2',
    gender: '여성',
    authorHandle: '@seoyeon_mood',
    heightCm: 165,
    weightKg: 51,
    purchasedSize: 'S',
    purchasedColor: '다크 차콜',
    fitFeedback: '딱 맞음',
    mood: '미니멀',
    rating: 5,
    reviewText:
      '정핏 느낌으로 깔끔하게 떨어지게 S 샀는데 하프 기장이라 비율이 예술입니다. 소매 기장도 적당하고 얇은 모크넥 니트 위에 입기 완벽해요.',
    snapImage: '/src/assets/images/product_womens_half_coat_1796022643483.jpg',
    product: PRODUCTS.womensInstantCoat,
    helpfulCount: 61,
    createdAt: '4시간 전',
  },
  {
    id: 'snap-w3',
    gender: '여성',
    authorHandle: '@minji_evening',
    heightCm: 161,
    weightKg: 48,
    purchasedSize: 'S',
    purchasedColor: '미드나잇 네이비',
    fitFeedback: '딱 맞음',
    mood: '캠퍼스',
    rating: 5,
    reviewText:
      '울 블렌드 게이지가 부드러워서 맨살에 입어도 따갑지 않고 네이비 톤이라 얼굴이 화사해 보여요. 데님에도 슬랙스에도 휘뚜루마뚜루 입습니다.',
    snapImage: '/src/assets/images/product_womens_knit_casual_1796022642848.jpg',
    product: PRODUCTS.womensMardiKnit,
    helpfulCount: 33,
    createdAt: '어제',
  },
  {
    id: 'snap-w4',
    gender: '여성',
    authorHandle: '@harin_crop',
    heightCm: 169,
    weightKg: 55,
    purchasedSize: 'M',
    purchasedColor: '카본 블랙',
    fitFeedback: '딱 맞음',
    mood: '캐주얼',
    rating: 5,
    reviewText:
      '매트 코팅 나일론 텍스처에 소매 셔링 볼륨이 과하지 않고 딱 멋스러워요! 하이웨이스트 슬랙스랑 매치하니 시크한 무드가 살아납니다.',
    snapImage: '/src/assets/images/product_womens_matin_jumper_1796023446371.jpg',
    product: PRODUCTS.womensMatinJumper,
    helpfulCount: 44,
    createdAt: '3일 전',
  },
  {
    id: 'snap-w5',
    gender: '여성',
    authorHandle: '@yeonnam_yuna',
    heightCm: 164,
    weightKg: 51,
    purchasedSize: 'S',
    purchasedColor: '매트 제트 블랙',
    fitFeedback: '작게 나옴',
    mood: '캐주얼',
    rating: 5,
    reviewText:
      '하이웨이스트 데님에 크롭하게 입으려고 정사이즈 S 갔더니 허리선 바로 위까지 짧고 핏하게 맞습니다. 이너를 두껍게 입으신다면 M 추천해요.',
    snapImage: '/src/assets/images/snap_womens_small_bomber_1796023774723.jpg',
    product: PRODUCTS.womensLeatherBomber,
    helpfulCount: 52,
    createdAt: '5시간 전',
  },
  {
    id: 'snap-w6',
    gender: '여성',
    authorHandle: '@seoul_haeun',
    heightCm: 167,
    weightKg: 54,
    purchasedSize: 'S',
    purchasedColor: '제트 블랙',
    fitFeedback: '작게 나옴',
    mood: '미니멀',
    rating: 4,
    reviewText:
      '허리선이 쫀쫀하고 타이트하게 잡히는 편이라 상의 넣어 입었을 때 라인이 정말 깔끔합니다. 55 반 이상이시면 M 사이즈가 편할 것 같아요.',
    snapImage: '/src/assets/images/snap_womens_small_slacks_1796023774827.jpg',
    product: PRODUCTS.womensStandardSlacks,
    helpfulCount: 36,
    createdAt: '1일 전',
  },
];
