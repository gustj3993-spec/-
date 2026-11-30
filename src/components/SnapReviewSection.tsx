import { useState } from 'react';
import {
  Camera,
  Check,
  ExternalLink,
  Plus,
  ShoppingBag,
  SlidersHorizontal,
  Star,
  ThumbsUp,
  X,
} from 'lucide-react';
import {
  FitFeedbackType,
  formatKrw,
  GenderCategory,
  getBrandHomepageUrl,
  MoodStyle,
  PRODUCTS,
  ProductItem,
  SnapReview,
} from '../data/fashionData';
import { ResilientImage } from './ResilientImage';

interface SnapReviewSectionProps {
  gender: GenderCategory;
  onGenderChange: (gender: GenderCategory) => void;
  snapReviews: SnapReview[];
  helpfulSnapIds: string[];
  onToggleHelpful: (id: string) => void;
  onAddSnapReview: (review: SnapReview) => void;
  userHeightCm: number | '';
  userWeightKg: number | '';
  searchQuery: string;
  onViewProduct: (product: ProductItem) => void;
  onAddToBag: (product: ProductItem, size: string) => void;
}

const FIT_FEEDBACK_FILTERS: ('전체' | FitFeedbackType)[] = [
  '전체',
  '딱 맞음',
  '크게 나옴',
  '작게 나옴',
];

const MOOD_OPTIONS: MoodStyle[] = ['스트릿', '캐주얼', '미니멀', '워크웨어', '캠퍼스'];

export function SnapReviewSection({
  gender,
  onGenderChange,
  snapReviews,
  helpfulSnapIds,
  onToggleHelpful,
  onAddSnapReview,
  userHeightCm,
  userWeightKg,
  searchQuery,
  onViewProduct,
  onAddToBag,
}: SnapReviewSectionProps) {
  const [fitFeedbackFilter, setFitFeedbackFilter] = useState<'전체' | FitFeedbackType>('전체');
  const [similarBodyOnly, setSimilarBodyOnly] = useState(false);
  const [selectedSizesBySnap, setSelectedSizesBySnap] = useState<Record<string, string>>({});
  const [pinnedSnapIds, setPinnedSnapIds] = useState<string[]>([]);
  const [expandedSnapIds, setExpandedSnapIds] = useState<string[]>([]);
  const [addedSnapId, setAddedSnapId] = useState<string | null>(null);
  const [composerOpen, setComposerOpen] = useState(false);

  const togglePinSnap = (id: string) => {
    setPinnedSnapIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const toggleExpandSnap = (id: string) => {
    setExpandedSnapIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  // 스냅 리뷰 작성 폼 상태
  const genderProducts = Object.values(PRODUCTS).filter(
    (p) => p.gender === gender || p.gender === '공용',
  );
  const [selectedProductId, setSelectedProductId] = useState<string>(genderProducts[0].id);
  const [draftSize, setDraftSize] = useState<string>('M');
  const [draftColor, setDraftColor] = useState<string>(genderProducts[0].colors[0].name);
  const [draftHeight, setDraftHeight] = useState<number>(
    userHeightCm === '' ? (gender === '여성' ? 164 : 176) : userHeightCm,
  );
  const [draftWeight, setDraftWeight] = useState<number>(
    userWeightKg === '' ? (gender === '여성' ? 52 : 70) : userWeightKg,
  );
  const [draftFitFeedback, setDraftFitFeedback] = useState<FitFeedbackType>('딱 맞음');
  const [draftMood, setDraftMood] = useState<MoodStyle>('스트릿');
  const [draftRating, setDraftRating] = useState<number>(5);
  const [draftHandle, setDraftHandle] = useState<string>('@seoul_member');
  const [draftText, setDraftText] = useState<string>('');
  const [draftPhotoDataUrl, setDraftPhotoDataUrl] = useState<string | null>(null);

  const openComposer = () => {
    const defaultProd = genderProducts[0];
    setSelectedProductId(defaultProd.id);
    setDraftSize(defaultProd.sizes.includes('M') ? 'M' : defaultProd.sizes[0]);
    setDraftColor(defaultProd.colors[0].name);
    setDraftHeight(userHeightCm === '' ? (gender === '여성' ? 164 : 176) : userHeightCm);
    setDraftWeight(userWeightKg === '' ? (gender === '여성' ? 52 : 70) : userWeightKg);
    setDraftFitFeedback('딱 맞음');
    setDraftMood('스트릿');
    setDraftRating(5);
    setDraftText('');
    setDraftPhotoDataUrl(null);
    setComposerOpen(true);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDraftPhotoDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleProductSelectInForm = (prodId: string) => {
    setSelectedProductId(prodId);
    const prod = Object.values(PRODUCTS).find((p) => p.id === prodId);
    if (prod) {
      setDraftSize(prod.sizes.includes('M') ? 'M' : prod.sizes[0]);
      setDraftColor(prod.colors[0].name);
    }
  };

  const handleSubmitSnap = (e: React.FormEvent) => {
    e.preventDefault();
    const targetProduct =
      Object.values(PRODUCTS).find((p) => p.id === selectedProductId) ?? genderProducts[0];
    if (!draftText.trim()) return;

    const newReview: SnapReview = {
      id: `snap-${Date.now()}`,
      gender,
      authorHandle: draftHandle.trim().startsWith('@')
        ? draftHandle.trim()
        : `@${draftHandle.trim() || 'seoul_member'}`,
      heightCm: draftHeight,
      weightKg: draftWeight,
      purchasedSize: draftSize,
      purchasedColor: draftColor,
      fitFeedback: draftFitFeedback,
      mood: draftMood,
      rating: draftRating,
      reviewText: draftText.trim(),
      snapImage: draftPhotoDataUrl || targetProduct.image,
      product: targetProduct,
      helpfulCount: 1,
      createdAt: '방금 전',
    };

    onAddSnapReview(newReview);
    setComposerOpen(false);
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredSnaps = snapReviews.filter((snap) => {
    if (snap.gender !== gender) return false;
    if (fitFeedbackFilter !== '전체' && snap.fitFeedback !== fitFeedbackFilter) return false;
    if (similarBodyOnly) {
      const targetH = userHeightCm === '' ? (gender === '여성' ? 164 : 176) : userHeightCm;
      const targetW = userWeightKg === '' ? (gender === '여성' ? 52 : 70) : userWeightKg;
      if (Math.abs(snap.heightCm - targetH) > 6 || Math.abs(snap.weightKg - targetW) > 8) {
        return false;
      }
    }
    if (normalizedQuery) {
      const haystack = [
        snap.authorHandle,
        snap.reviewText,
        snap.mood,
        snap.purchasedColor,
        snap.product.brand,
        snap.product.name,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(normalizedQuery)) return false;
    }
    return true;
  });

  const getActiveSnapSize = (snap: SnapReview) => {
    const manual = selectedSizesBySnap[snap.id];
    if (manual && snap.product.sizes.includes(manual)) return manual;
    return snap.purchasedSize;
  };

  const handleQuickBag = (snap: SnapReview) => {
    const size = getActiveSnapSize(snap);
    onAddToBag(snap.product, size);
    setAddedSnapId(snap.id);
    window.setTimeout(() => setAddedSnapId(null), 1400);
  };

  return (
    <section
      id="snap-review"
      className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 border-b border-white/[0.08]"
    >
      {/* 헤더 */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-7">
        <div className="space-y-2 max-w-xl break-keep">
          <div className="text-xs font-medium text-violet-300 tracking-normal">
            실착 커뮤니티 스냅 · 체형 스펙 &amp; 사이즈 검증 후기
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-[-0.02em]">
            {gender} 스냅 리뷰
          </h2>
          <p className="text-sm text-zinc-400 leading-[1.65] tracking-[-0.01em]">
            실제 구매자들의 착장 사진과 체형 스펙을 확인하고 내 체형과 비슷한 리뷰만 골라보세요.
            사진에 마우스를 올리거나 클릭하면 모델 정보와 착장 사이즈가 나타납니다.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* 남녀 전환 */}
          <div className="inline-flex items-center p-1 bg-[#121216] border border-white/[0.09] rounded-lg">
            {(['남성', '여성'] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => onGenderChange(g)}
                className={`h-8 px-3.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  gender === g ? 'bg-[#5b21b6] text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={openComposer}
            className="h-10 px-4 rounded-lg bg-[#5b21b6] hover:bg-[#6d28d9] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
          >
            <Camera className="w-4 h-4" />
            <span>내 스냅 리뷰 쓰기</span>
          </button>
        </div>
      </div>

      {/* 필터 바: 핏 체감 & 내 체형 매칭 */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-7 pb-4 border-b border-white/[0.07]">
        <div className="flex flex-wrap items-center gap-1.5">
          {FIT_FEEDBACK_FILTERS.map((filter) => {
            const active = fitFeedbackFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setFitFeedbackFilter(filter)}
                className={`h-8 px-3.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap border ${
                  active
                    ? 'bg-[#5b21b6] border-[#7c3aed] text-white'
                    : 'bg-[#121216] border-white/[0.08] text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {filter === '전체' ? '전체 체감' : filter}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setSimilarBodyOnly((prev) => !prev)}
          className={`h-8 px-3.5 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 border transition-colors cursor-pointer whitespace-nowrap ${
            similarBodyOnly
              ? 'bg-[#5b21b6]/30 border-[#7c3aed] text-violet-200'
              : 'bg-[#121216] border-white/[0.09] text-zinc-300 hover:text-white'
          }`}
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-violet-400" />
          <span>
            내 체형(
            {userHeightCm === '' ? (gender === '여성' ? '164' : '176') : userHeightCm}cm /{' '}
            {userWeightKg === '' ? (gender === '여성' ? '52' : '70') : userWeightKg}kg) 비슷만
            보기
          </span>
        </button>
      </div>

      {/* 스냅 리뷰 카드 그리드 */}
      {filteredSnaps.length === 0 ? (
        <div className="bg-[#121216] border border-white/[0.08] rounded-xl p-10 text-center space-y-3">
          <div className="font-display text-base font-semibold text-white">
            선택한 조건에 일치하는 스냅 리뷰가 없습니다
          </div>
          <p className="text-xs sm:text-sm text-zinc-400">
            체형 필터를 해제하거나 전체 체감으로 돌아가 더 많은 실착 후기를 확인하세요.
          </p>
          <button
            type="button"
            onClick={() => {
              setFitFeedbackFilter('전체');
              setSimilarBodyOnly(false);
            }}
            className="h-9 px-4 rounded-lg text-xs font-semibold text-white bg-[#5b21b6] hover:bg-[#6d28d9] cursor-pointer"
          >
            필터 초기화
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredSnaps.map((snap) => {
            const isHelpful = helpfulSnapIds.includes(snap.id);
            const displayHelpful = snap.helpfulCount + (isHelpful ? 1 : 0);
            const isBagAdded = addedSnapId === snap.id;
            const activeSize = getActiveSnapSize(snap);
            const isPinned = pinnedSnapIds.includes(snap.id);

            return (
              <article
                key={snap.id}
                className="group bg-[#121216] border border-white/[0.09] hover:border-white/[0.2] rounded-xl overflow-hidden flex flex-col justify-between transition-colors"
              >
                <div>
                  {/* 실착 스냅 이미지 — 기본 상태에서는 가림 없이 사진만 노출, 호버·클릭 시 모델 정보 표시 */}
                  <div
                    role="button"
                    tabIndex={0}
                    aria-expanded={isPinned}
                    aria-label={`${snap.authorHandle} 모델 정보 ${isPinned ? '숨기기' : '보기'}`}
                    onClick={() => togglePinSnap(snap.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        togglePinSnap(snap.id);
                      }
                    }}
                    className="group/photo relative aspect-[3/4] bg-[#18181f] overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7c3aed]"
                  >
                    <ResilientImage
                      src={snap.snapImage}
                      alt={`${snap.authorHandle}의 ${snap.product.name} 스냅 리뷰`}
                      titleFallback={snap.product.name}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/photo:scale-[1.03]"
                    />

                    {/* 호버 또는 클릭 시에만 부드럽게 표시되는 모델·착장 정보 오버레이 */}
                    <div
                      className={`absolute inset-0 flex flex-col justify-between p-3.5 transition-opacity duration-200 ${
                        isPinned
                          ? 'opacity-100 pointer-events-auto'
                          : 'opacity-0 pointer-events-none group-hover/photo:opacity-100 group-hover/photo:pointer-events-auto group-focus-visible/photo:opacity-100'
                      }`}
                    >
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#0b0b0d]/95 via-[#0b0b0d]/35 to-[#0b0b0d]/75 pointer-events-none"
                        aria-hidden="true"
                      />

                      {/* 상단 별점 & 착장 사이즈 */}
                      <div className="relative z-10 flex items-center justify-between gap-2 text-xs tracking-[-0.01em]">
                        <span className="inline-flex items-center gap-1 font-semibold tabular-nums text-white drop-shadow">
                          <Star className="w-3.5 h-3.5 fill-violet-400 text-violet-400" />
                          <span>{snap.rating.toFixed(1)}</span>
                        </span>
                        <span className="text-[11.5px] font-medium text-violet-200 tabular-nums drop-shadow">
                          {snap.purchasedSize} 착장 · {snap.fitFeedback}
                        </span>
                      </div>

                      {/* 하단 모델 스펙 & 상품 상세 바로가기 */}
                      <div className="relative z-10 space-y-2.5 tracking-[-0.01em]">
                        <div className="space-y-0.5">
                          <div className="flex items-center justify-between gap-2 text-xs text-white">
                            <span className="font-semibold truncate">{snap.authorHandle}</span>
                            <span className="font-medium tabular-nums text-violet-200 shrink-0">
                              {snap.heightCm}cm · {snap.weightKg}kg
                            </span>
                          </div>
                          <div className="text-[11.5px] text-zinc-300">
                            {snap.mood} · {snap.purchasedColor} 착용
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onViewProduct(snap.product);
                            }}
                            className="flex-1 h-8 px-3 rounded-lg bg-[#5b21b6] hover:bg-[#6d28d9] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                          >
                            착용 상품 상세 보기
                          </button>
                          {isPinned && (
                            <button
                              type="button"
                              aria-label="모델 정보 닫기"
                              onClick={(e) => {
                                e.stopPropagation();
                                togglePinSnap(snap.id);
                              }}
                              className="w-8 h-8 rounded-lg bg-[#0b0b0d]/85 border border-white/[0.16] text-zinc-300 hover:text-white inline-flex items-center justify-center shrink-0 cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 본문 후기 */}
                  <div className="p-4 space-y-2 tracking-[-0.012em]">
                    <div className="flex items-center justify-between text-[11.5px] text-zinc-400">
                      <span className="font-medium text-zinc-300">
                        {snap.mood} · {snap.purchasedColor}
                      </span>
                      <span className="text-zinc-500">{snap.createdAt}</span>
                    </div>

                    <p
                      className={`text-[13px] sm:text-[13.5px] text-zinc-200/95 leading-[1.68] break-keep ${
                        expandedSnapIds.includes(snap.id) ? '' : 'line-clamp-3'
                      }`}
                    >
                      {snap.reviewText}
                    </p>
                    {snap.reviewText.length > 68 && (
                      <button
                        type="button"
                        onClick={() => toggleExpandSnap(snap.id)}
                        className="text-[11px] font-medium text-violet-300 hover:text-white cursor-pointer"
                      >
                        {expandedSnapIds.includes(snap.id) ? '접기' : '더보기'}
                      </button>
                    )}
                  </div>
                </div>

                {/* 착용 상품 연동 + 사이즈 선택 + 도움이 돼요 */}
                <div className="px-4 pb-4 pt-3 space-y-2.5 border-t border-white/[0.06] tracking-[-0.01em]">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <a
                        href={getBrandHomepageUrl(snap.product.brand)}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`${snap.product.brand} 공식 홈페이지로 이동`}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-violet-300 hover:text-violet-200 hover:underline max-w-full"
                      >
                        <span className="truncate">{snap.product.brand}</span>
                        <ExternalLink className="w-2.5 h-2.5 shrink-0 opacity-75" />
                      </a>
                      <button
                        type="button"
                        onClick={() => onViewProduct(snap.product)}
                        className="block w-full text-left group/item cursor-pointer space-y-0.5"
                      >
                        <div className="text-xs font-semibold text-white group-hover/item:text-violet-200 transition-colors truncate">
                          {snap.product.name}
                        </div>
                        <div className="text-xs font-medium text-zinc-400 tabular-nums pt-0.5">
                          {formatKrw(snap.product.price)}
                        </div>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleQuickBag(snap)}
                      aria-label={`${snap.product.name} ${activeSize} 장바구니 담기`}
                      className="h-8 px-2.5 rounded-md bg-[#5b21b6]/85 hover:bg-[#5b21b6] text-white text-xs font-semibold inline-flex items-center gap-1 shrink-0 transition-colors cursor-pointer mt-0.5"
                    >
                      {isBagAdded ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <ShoppingBag className="w-3.5 h-3.5" />
                      )}
                      <span>{isBagAdded ? `${activeSize} 담김` : `${activeSize} 담기`}</span>
                    </button>
                  </div>

                  {/* 사이즈 선택 버튼 */}
                  <div className="flex flex-wrap items-center gap-1">
                    {snap.product.sizes.map((size) => {
                      const isSelectedSize = activeSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() =>
                            setSelectedSizesBySnap((prev) => ({ ...prev, [snap.id]: size }))
                          }
                          className={`h-6 px-2.5 rounded text-[11px] font-semibold tabular-nums border transition-colors cursor-pointer ${
                            isSelectedSize
                              ? 'bg-[#5b21b6] border-[#7c3aed] text-white'
                              : 'bg-[#17171e] border-white/[0.08] text-zinc-400 hover:text-white'
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleHelpful(snap.id)}
                    className={`w-full h-8 px-3 rounded-lg text-xs font-medium inline-flex items-center justify-center gap-1.5 border transition-colors cursor-pointer ${
                      isHelpful
                        ? 'bg-[#5b21b6]/25 border-[#7c3aed] text-violet-200'
                        : 'bg-[#17171e] border-white/[0.07] text-zinc-400 hover:text-white'
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>도움이 돼요</span>
                    <span className="tabular-nums">({displayHelpful})</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* 스냅 리뷰 작성 모달 */}
      {composerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="snap-composer-title"
          onClick={() => setComposerOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-[#121216] border border-white/[0.12] rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="px-6 py-4 border-b border-white/[0.08] flex items-center justify-between bg-[#15151b]">
              <div>
                <h3 id="snap-composer-title" className="font-display text-lg font-bold text-white">
                  {gender} 스냅 리뷰 등록
                </h3>
                <p className="text-xs text-zinc-400">
                  실착 체형 정보와 사이즈 체감을 공유해 주세요
                </p>
              </div>
              <button
                type="button"
                onClick={() => setComposerOpen(false)}
                aria-label="리뷰 작성 창 닫기"
                className="w-8 h-8 rounded-lg border border-white/[0.1] bg-[#1a1a22] text-zinc-300 hover:text-white inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitSnap} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium text-zinc-300">착용 상품 선택</span>
                  <select
                    value={selectedProductId}
                    onChange={(e) => handleProductSelectInForm(e.target.value)}
                    className="h-10 px-3 text-xs sm:text-sm bg-[#18181f] text-white border border-white/[0.1] rounded-lg focus:outline-none focus:border-[#5b21b6]"
                  >
                    {genderProducts.map((p) => (
                      <option key={p.id} value={p.id}>
                        [{p.brand}] {p.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium text-zinc-300">구매 색상 선택</span>
                  <select
                    value={draftColor}
                    onChange={(e) => setDraftColor(e.target.value)}
                    className="h-10 px-3 text-xs sm:text-sm bg-[#18181f] text-white border border-white/[0.1] rounded-lg focus:outline-none focus:border-[#5b21b6]"
                  >
                    {(
                      Object.values(PRODUCTS).find((p) => p.id === selectedProductId)?.colors ??
                      genderProducts[0].colors
                    ).map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <label className="flex flex-col gap-1">
                  <span className="text-[11px] text-zinc-400">닉네임</span>
                  <input
                    type="text"
                    value={draftHandle}
                    onChange={(e) => setDraftHandle(e.target.value)}
                    className="h-9 px-2.5 text-xs bg-[#18181f] text-white border border-white/[0.1] rounded-lg focus:outline-none focus:border-[#5b21b6]"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[11px] text-zinc-400">키 (cm)</span>
                  <input
                    type="number"
                    min={145}
                    max={205}
                    value={draftHeight}
                    onChange={(e) => setDraftHeight(Number(e.target.value))}
                    className="h-9 px-2.5 text-xs tabular-nums bg-[#18181f] text-white border border-white/[0.1] rounded-lg focus:outline-none focus:border-[#5b21b6]"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[11px] text-zinc-400">몸무게 (kg)</span>
                  <input
                    type="number"
                    min={40}
                    max={120}
                    value={draftWeight}
                    onChange={(e) => setDraftWeight(Number(e.target.value))}
                    className="h-9 px-2.5 text-xs tabular-nums bg-[#18181f] text-white border border-white/[0.1] rounded-lg focus:outline-none focus:border-[#5b21b6]"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[11px] text-zinc-400">구매 사이즈</span>
                  <select
                    value={draftSize}
                    onChange={(e) => setDraftSize(e.target.value)}
                    className="h-9 px-2.5 text-xs font-medium bg-[#18181f] text-white border border-white/[0.1] rounded-lg focus:outline-none focus:border-[#5b21b6]"
                  >
                    {(
                      Object.values(PRODUCTS).find((p) => p.id === selectedProductId)?.sizes ?? [
                        'S',
                        'M',
                        'L',
                      ]
                    ).map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <span className="text-[11px] text-zinc-400">사이즈 체감</span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(['작게 나옴', '딱 맞음', '크게 나옴'] as const).map((fb) => (
                      <button
                        key={fb}
                        type="button"
                        onClick={() => setDraftFitFeedback(fb)}
                        className={`h-8 rounded-md text-[11px] font-medium border cursor-pointer ${
                          draftFitFeedback === fb
                            ? 'bg-[#5b21b6] border-[#7c3aed] text-white'
                            : 'bg-[#18181f] border-white/[0.08] text-zinc-400'
                        }`}
                      >
                        {fb}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[11px] text-zinc-400">연출 무드 &amp; 별점</span>
                  <div className="flex gap-2">
                    <select
                      value={draftMood}
                      onChange={(e) => setDraftMood(e.target.value as MoodStyle)}
                      className="flex-1 h-8 px-2 text-xs bg-[#18181f] text-white border border-white/[0.1] rounded-md"
                    >
                      {MOOD_OPTIONS.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                    <select
                      value={draftRating}
                      onChange={(e) => setDraftRating(Number(e.target.value))}
                      className="w-20 h-8 px-2 text-xs tabular-nums bg-[#18181f] text-white border border-white/[0.1] rounded-md"
                    >
                      <option value={5}>★ 5.0</option>
                      <option value={4}>★ 4.0</option>
                    </select>
                  </div>
                </div>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-zinc-300">실착 후기</span>
                <textarea
                  rows={3}
                  required
                  value={draftText}
                  onChange={(e) => setDraftText(e.target.value)}
                  placeholder="기장감, 원단 두께, 추천 코디 등 실제 착용감을 들려주세요..."
                  className="p-3 text-sm bg-[#18181f] text-white placeholder:text-zinc-500 border border-white/[0.1] rounded-lg focus:outline-none focus:border-[#5b21b6] resize-none"
                />
              </label>

              {/* 선택적 착장 사진 첨부 */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-zinc-300">실착 사진 첨부 (선택)</span>
                  <span className="text-[11px] text-zinc-500">
                    미첨부 시 상품 기본 화보로 등록됩니다
                  </span>
                </div>
                {draftPhotoDataUrl ? (
                  <div className="flex items-center gap-3 p-2.5 rounded-lg bg-[#18181f] border border-white/[0.1]">
                    <img
                      src={draftPhotoDataUrl}
                      alt="업로드된 스냅 미리보기"
                      className="w-14 h-16 object-cover rounded-md"
                    />
                    <div className="flex-1 text-xs text-zinc-300">
                      첨부된 착장 사진이 스냅 피드에 표시됩니다.
                    </div>
                    <button
                      type="button"
                      onClick={() => setDraftPhotoDataUrl(null)}
                      className="text-xs text-zinc-400 hover:text-white px-2.5 py-1 rounded bg-white/[0.06] cursor-pointer"
                    >
                      삭제
                    </button>
                  </div>
                ) : (
                  <label className="flex items-center justify-center gap-2 h-10 px-3 rounded-lg bg-[#18181f] hover:bg-[#202029] border border-dashed border-white/[0.18] text-xs text-zinc-300 cursor-pointer transition-colors">
                    <Camera className="w-3.5 h-3.5 text-violet-300" />
                    <span>기기에서 착장 사진 선택하기</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="sr-only"
                    />
                  </label>
                )}
              </div>

              <button
                type="submit"
                className="w-full h-11 rounded-lg bg-[#5b21b6] hover:bg-[#6d28d9] text-white text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>스냅 리뷰 등록하기</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
