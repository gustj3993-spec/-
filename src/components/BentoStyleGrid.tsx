import { useEffect, useRef, useState } from 'react';
import {
  Bookmark,
  Check,
  ExternalLink,
  Heart,
  Plus,
  RotateCcw,
  Ruler,
  ShoppingBag,
  Users,
  X,
} from 'lucide-react';
import {
  FitGoal,
  FitSilhouette,
  formatKrw,
  GenderCategory,
  getBrandHomepageUrl,
  LOOKBOOKS,
  LookbookCard,
  LookbookHotspot,
  ProductItem,
  recommendSizeByGoal,
} from '../data/fashionData';
import { LiveVotingCard } from './LiveVotingCard';
import { ResilientImage } from './ResilientImage';

interface BentoStyleGridProps {
  gender: GenderCategory;
  onGenderChange: (gender: GenderCategory) => void;
  heightCm: number | '';
  weightKg: number | '';
  onHeightChange: (val: number | '') => void;
  onWeightChange: (val: number | '') => void;
  fitFilter: FitSilhouette;
  onFitFilterChange: (fit: FitSilhouette) => void;
  preferredFitGoal: FitGoal;
  onPreferredFitGoalChange: (goal: FitGoal) => void;
  searchQuery: string;
  onClearSearch: () => void;
  likedLookIds: string[];
  savedLookIds: string[];
  onToggleLike: (id: string) => void;
  onToggleSave: (id: string) => void;
  userVote: 'A' | 'B' | null;
  onVote: (choice: 'A' | 'B') => void;
  onAddToBag: (product: ProductItem, size?: string) => void;
  onAddToJointCart: (product: ProductItem, size?: string) => void;
  onViewProduct: (product: ProductItem) => void;
}

export function BentoStyleGrid({
  gender,
  onGenderChange,
  heightCm,
  weightKg,
  onHeightChange,
  onWeightChange,
  fitFilter,
  onFitFilterChange,
  preferredFitGoal,
  onPreferredFitGoalChange,
  searchQuery,
  onClearSearch,
  likedLookIds,
  savedLookIds,
  onToggleLike,
  onToggleSave,
  userVote,
  onVote,
  onAddToBag,
  onAddToJointCart,
  onViewProduct,
}: BentoStyleGridProps) {
  const [activeHotspot, setActiveHotspot] = useState<{
    lookId: string;
    hotspot: LookbookHotspot;
  } | null>(null);
  const [popoverSizes, setPopoverSizes] = useState<Record<string, string>>({});
  const [addedItemId, setAddedItemId] = useState<string | null>(null);
  const gridContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActiveHotspot(null);
  }, [gender]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveHotspot(null);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (
        activeHotspot &&
        gridContainerRef.current &&
        !gridContainerRef.current.contains(e.target as Node)
      ) {
        setActiveHotspot(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [activeHotspot]);

  const handleQuickAdd = (product: ProductItem, toJoint = false, explicitSize?: string) => {
    const rec = recommendSizeByGoal(
      heightCm,
      weightKg,
      preferredFitGoal,
      product.sizes,
      gender,
    );
    const chosenSize = explicitSize && product.sizes.includes(explicitSize) ? explicitSize : rec.size;

    if (toJoint) {
      onAddToJointCart(product, chosenSize);
    } else {
      onAddToBag(product, chosenSize);
    }
    setAddedItemId(product.id + (toJoint ? '-joint' : '-bag'));
    window.setTimeout(() => setAddedItemId(null), 1500);
  };

  const resetFitFinder = () => {
    onHeightChange('');
    onWeightChange('');
    onFitFilterChange('전체');
    onPreferredFitGoalChange('스탠다드');
    onClearSearch();
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const genderLookbooks = LOOKBOOKS.filter((look) => look.gender === gender);

  const filteredLookbooks = genderLookbooks.filter((look) => {
    if (fitFilter !== '전체' && look.fit !== fitFilter) return false;
    if (heightCm !== '' && (heightCm < look.heightRange[0] || heightCm > look.heightRange[1])) {
      return false;
    }
    if (weightKg !== '' && (weightKg < look.weightRange[0] || weightKg > look.weightRange[1])) {
      return false;
    }
    if (normalizedQuery) {
      const haystack = [
        look.title,
        look.creator,
        look.fit,
        ...look.tpo,
        ...look.hotspots.flatMap((h) => [h.product.brand, h.product.name, h.product.category]),
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(normalizedQuery)) return false;
    }
    return true;
  });

  const isFiltered =
    heightCm !== '' || weightKg !== '' || fitFilter !== '전체' || normalizedQuery !== '';
  const globalRec = recommendSizeByGoal(
    heightCm,
    weightKg,
    preferredFitGoal,
    gender === '여성' ? ['S', 'M', 'L'] : ['S', 'M', 'L', 'XL'],
    gender,
  );

  const renderLookbookCard = (look: LookbookCard, customSpanClass?: string) => {
    const isLiked = likedLookIds.includes(look.id);
    const isSaved = savedLookIds.includes(look.id);
    const displayLikes = look.likes + (isLiked ? 1 : 0);
    const cardHasOpenHotspot = activeHotspot?.lookId === look.id;

    return (
      <article
        id={`look-card-${look.id}`}
        key={look.id}
        className={`group relative bg-[#121216] border border-white/[0.09] rounded-xl overflow-visible flex flex-col ${
          cardHasOpenHotspot ? 'z-30' : 'z-0'
        } ${customSpanClass ?? 'col-span-1'}`}
      >
        <div
          className={`relative w-full bg-[#18181f] rounded-t-xl ${
            isFiltered ? 'aspect-[3/4]' : look.aspectClass
          }`}
        >
          {/* 이미지 크롭 전용 프레임 (오버플로우 분리로 팝오버 잘림 방지) */}
          <div className="absolute inset-0 overflow-hidden rounded-t-xl">
            <ResilientImage
              src={look.image}
              alt={`${look.creator}의 ${look.title} 착장`}
              titleFallback={look.title}
              className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />

            <div
              className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0b0b0d]/90 via-[#0b0b0d]/40 to-transparent pointer-events-none"
              aria-hidden="true"
            />
          </div>

          {/* 좋아요 & 북마크 */}
          <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
            <button
              type="button"
              onClick={() => onToggleLike(look.id)}
              aria-label={isLiked ? `${look.title} 좋아요 취소` : `${look.title} 좋아요`}
              className={`h-8 px-2.5 rounded-lg backdrop-blur-md border text-xs font-medium tabular-nums inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                isLiked
                  ? 'bg-[#5b21b6] border-[#7c3aed] text-white'
                  : 'bg-[#0b0b0d]/70 border-white/[0.14] text-zinc-200 hover:bg-[#0b0b0d]/90'
              }`}
            >
              <Heart
                className={`w-3.5 h-3.5 ${isLiked ? 'fill-white text-white' : ''}`}
                strokeWidth={1.8}
              />
              <span>{displayLikes}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleSave(look.id)}
              aria-label={isSaved ? `${look.title} 저장 해제` : `${look.title} 저장`}
              className={`w-8 h-8 rounded-lg backdrop-blur-md border inline-flex items-center justify-center transition-colors cursor-pointer ${
                isSaved
                  ? 'bg-[#5b21b6] border-[#7c3aed] text-white'
                  : 'bg-[#0b0b0d]/70 border-white/[0.14] text-zinc-200 hover:bg-[#0b0b0d]/90'
              }`}
            >
              <Bookmark
                className={`w-3.5 h-3.5 ${isSaved ? 'fill-white text-white' : ''}`}
                strokeWidth={1.8}
              />
            </button>
          </div>

          {/* 인터랙티브 태그 (+) — 클리핑 없는 레이어 */}
          {look.hotspots.map((hotspot) => {
            const isOpen =
              activeHotspot?.lookId === look.id && activeHotspot?.hotspot.id === hotspot.id;
            const horizontalPosClass =
              hotspot.xPercent < 36
                ? 'left-0'
                : hotspot.xPercent > 64
                  ? 'right-0'
                  : 'left-1/2 -translate-x-1/2';
            const alignBottom = hotspot.yPercent > 52;
            const itemRec = recommendSizeByGoal(
              heightCm,
              weightKg,
              preferredFitGoal,
              hotspot.product.sizes,
              gender,
            );
            const activeSize =
              popoverSizes[hotspot.id] && hotspot.product.sizes.includes(popoverSizes[hotspot.id])
                ? popoverSizes[hotspot.id]
                : itemRec.size;

            return (
              <div
                key={hotspot.id}
                style={{
                  left: `${hotspot.xPercent}%`,
                  top: `${hotspot.yPercent}%`,
                }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                  isOpen ? 'z-30' : 'z-20'
                }`}
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveHotspot(isOpen ? null : { lookId: look.id, hotspot });
                  }}
                  aria-expanded={isOpen}
                  aria-label={`${hotspot.product.brand} ${hotspot.product.name} 상품 보기`}
                  className={`w-8 h-8 rounded-full flex items-center justify-center border transition-transform duration-150 cursor-pointer shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 ${
                    isOpen
                      ? 'bg-[#5b21b6] border-violet-300 text-white rotate-45 scale-105'
                      : 'bg-[#0b0b0d]/85 border-white/40 text-white hover:bg-[#5b21b6] hover:border-violet-300 hover:scale-105'
                  }`}
                >
                  <Plus className="w-4 h-4" strokeWidth={2.2} />
                </button>

                {isOpen && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    role="dialog"
                    aria-label={`${hotspot.product.name} 퀵뷰`}
                    className={`absolute z-40 w-68 sm:w-76 bg-[#16161c] border border-white/[0.16] rounded-xl p-3.5 shadow-2xl ${horizontalPosClass} ${
                      alignBottom ? 'bottom-10' : 'top-10'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2.5">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-12 h-14 rounded-md overflow-hidden bg-[#1e1e26] shrink-0 border border-white/[0.08]">
                          <ResilientImage
                            src={hotspot.product.image}
                            alt={hotspot.product.name}
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                        <div className="min-w-0">
                          <a
                            href={getBrandHomepageUrl(hotspot.product.brand)}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={`${hotspot.product.brand} 공식 홈페이지로 이동`}
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-violet-300 hover:text-violet-200 hover:underline max-w-full"
                          >
                            <span className="truncate">{hotspot.product.brand}</span>
                            <ExternalLink className="w-2.5 h-2.5 shrink-0 opacity-75" />
                          </a>
                          <div className="text-xs font-semibold text-white line-clamp-2 leading-snug">
                            {hotspot.product.name}
                          </div>
                          <div className="text-xs font-semibold tabular-nums text-zinc-200 mt-0.5">
                            {formatKrw(hotspot.product.price)}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveHotspot(null)}
                        aria-label="상품 태그 닫기"
                        className="text-zinc-400 hover:text-white p-1 rounded cursor-pointer shrink-0"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* 사이즈 직접 선택 */}
                    <div className="mb-3 space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] text-zinc-300">
                        <span>사이즈 선택</span>
                        <span className="font-medium tabular-nums text-violet-300">
                          AI 추천: {itemRec.size}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {hotspot.product.sizes.map((size) => {
                          const isSelectedSize = activeSize === size;
                          return (
                            <button
                              key={size}
                              type="button"
                              onClick={() =>
                                setPopoverSizes((prev) => ({ ...prev, [hotspot.id]: size }))
                              }
                              className={`min-w-[34px] h-7 px-2 rounded text-[11px] font-semibold tabular-nums border transition-colors cursor-pointer ${
                                isSelectedSize
                                  ? 'bg-[#5b21b6] border-[#7c3aed] text-white'
                                  : 'bg-[#121216] border-white/[0.1] text-zinc-400 hover:text-white'
                              }`}
                            >
                              {size}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleQuickAdd(hotspot.product, false, activeSize)}
                        className="h-8 px-2.5 rounded-md text-xs font-semibold bg-[#5b21b6] hover:bg-[#6d28d9] text-white inline-flex items-center justify-center gap-1 transition-colors whitespace-nowrap cursor-pointer"
                      >
                        {addedItemId === `${hotspot.product.id}-bag` ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>{activeSize} 담김</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>{activeSize} 담기</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setActiveHotspot(null);
                          onViewProduct(hotspot.product);
                        }}
                        className="h-8 px-2.5 rounded-md text-xs font-medium bg-white/[0.06] hover:bg-white/[0.12] text-zinc-100 inline-flex items-center justify-center transition-colors whitespace-nowrap cursor-pointer"
                      >
                        체형별 핏 보기
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleQuickAdd(hotspot.product, true, activeSize)}
                      className="mt-1.5 w-full h-7 px-2 rounded text-[11px] font-medium text-violet-300 hover:text-white hover:bg-[#5b21b6]/30 inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Users className="w-3 h-3" />
                      <span>
                        {addedItemId === `${hotspot.product.id}-joint`
                          ? `투게더 장바구니 (${activeSize}) 담김`
                          : `투게더 장바구니 (${activeSize}) 담기`}
                      </span>
                    </button>
                  </div>
                )}
              </div>
            );
          })}

          <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs text-zinc-200 pointer-events-none z-10">
            <span className="font-medium truncate">{look.creator}</span>
            <span className="tabular-nums text-zinc-300 shrink-0">
              {look.modelHeightCm}cm · {look.modelWeightKg}kg
            </span>
          </div>
        </div>

        {/* 룩북 하단 정보 & 착용 의류 개별 선택 */}
        <div className="p-4 flex flex-col gap-2 bg-[#121216] rounded-b-xl">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-sm sm:text-base font-semibold text-white truncate">
              {look.title}
            </h3>
            <span className="text-[11px] tabular-nums text-zinc-400 shrink-0">
              {look.hotspots.length}개 착용
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-xs text-zinc-400">
            <span>{look.gender}</span>
            <span aria-hidden="true">·</span>
            <span>{look.fit} 핏</span>
            <span aria-hidden="true">·</span>
            <span>{look.tpo.join(' / ')}</span>
            {(heightCm !== '' || weightKg !== '' || preferredFitGoal !== '스탠다드') && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-violet-300 font-medium">
                  {preferredFitGoal} 추천 {globalRec.size}
                </span>
              </>
            )}
          </div>

          {/* 각 착용 의류 아이템 직접 선택 */}
          <div className="pt-1.5 border-t border-white/[0.06] flex flex-wrap gap-1.5">
            {look.hotspots.map((hotspot) => (
              <button
                key={hotspot.id}
                type="button"
                onClick={() => onViewProduct(hotspot.product)}
                className="h-7 px-2.5 rounded-md bg-[#18181f] hover:bg-[#5b21b6]/30 border border-white/[0.08] hover:border-[#7c3aed]/60 text-[11px] text-zinc-200 hover:text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer max-w-full"
              >
                <span className="text-violet-300 font-medium shrink-0">
                  {hotspot.product.category}
                </span>
                <span className="truncate">{hotspot.product.name}</span>
              </button>
            ))}
          </div>
        </div>
      </article>
    );
  };

  return (
    <section
      id="style-feed"
      ref={gridContainerRef}
      className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 border-b border-white/[0.08]"
    >
      {/* 남성 / 여성 전용 섹션 분리 스위처 */}
      <div className="mb-8 pb-6 border-b border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-medium text-violet-300">
            성별 전용 큐레이션 · 스타일 피드, 무드 조합, 랭킹, AI 체형 추천 연동
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {gender} 스타일 그리드 &amp; AI 핏 파인더
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="남성 여성 카테고리 분리 선택"
          className="inline-flex items-center p-1 bg-[#121216] border border-white/[0.1] rounded-xl self-start sm:self-auto"
        >
          {(['남성', '여성'] as const).map((g) => {
            const active = gender === g;
            return (
              <button
                key={g}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onGenderChange(g)}
                className={`h-10 px-6 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#5b21b6] text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {g === '남성' ? '남성 (MEN)' : '여성 (WOMEN)'}
              </button>
            );
          })}
        </div>
      </div>

      {/* AI Fit Finder 입력 패널 */}
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-8">
        <p className="text-sm text-zinc-400 max-w-xl leading-relaxed break-keep">
          {gender} 표준 체형 알고리즘을 기반으로 키·몸무게와 원하는 연출 핏(크롭, 정핏,
          오버핏)에 맞는 사이즈를 추천하고 {gender} 룩북을 필터링합니다.
        </p>

        <div className="bg-[#121216] border border-white/[0.09] rounded-xl p-3.5 sm:p-4 flex flex-col gap-3">
          <div className="flex flex-wrap items-end gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-zinc-200 mr-1 self-center">
              <Ruler className="w-4 h-4 text-violet-400" strokeWidth={1.8} />
              <span className="whitespace-nowrap">{gender} AI 핏 파인더</span>
            </div>

            <label className="flex flex-col gap-1">
              <span className="text-[11px] text-zinc-400">키 (cm)</span>
              <input
                type="number"
                min={145}
                max={205}
                placeholder={gender === '여성' ? '예: 164' : '예: 176'}
                value={heightCm}
                onChange={(e) =>
                  onHeightChange(e.target.value === '' ? '' : Number(e.target.value))
                }
                className="w-24 h-9 px-2.5 text-xs tabular-nums bg-[#18181f] text-white placeholder:text-zinc-500 border border-white/[0.1] rounded-lg focus:outline-none focus:border-[#5b21b6]"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-[11px] text-zinc-400">몸무게 (kg)</span>
              <input
                type="number"
                min={40}
                max={120}
                placeholder={gender === '여성' ? '예: 52' : '예: 70'}
                value={weightKg}
                onChange={(e) =>
                  onWeightChange(e.target.value === '' ? '' : Number(e.target.value))
                }
                className="w-24 h-9 px-2.5 text-xs tabular-nums bg-[#18181f] text-white placeholder:text-zinc-500 border border-white/[0.1] rounded-lg focus:outline-none focus:border-[#5b21b6]"
              />
            </label>

            <div className="flex items-center gap-1 p-1 bg-[#18181f] rounded-lg border border-white/[0.07]">
              {(['전체', '오버사이즈', '릴렉스', '테일러드'] as const).map((fit) => (
                <button
                  key={fit}
                  type="button"
                  onClick={() => onFitFilterChange(fit)}
                  className={`h-7 px-2.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    fitFilter === fit
                      ? 'bg-[#5b21b6] text-white'
                      : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {fit}
                </button>
              ))}
            </div>

            {(isFiltered || preferredFitGoal !== '스탠다드') && (
              <button
                type="button"
                onClick={resetFitFinder}
                className="h-9 px-3 text-xs font-medium text-zinc-300 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] rounded-lg inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>초기화</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-white/[0.07]">
            <span className="text-[11px] font-medium text-zinc-400">
              원하는 연출 스타일 (AI 사이즈 보정)
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {(['크롭', '스탠다드', '세미오버', '오버핏'] as const).map((goal) => (
                <button
                  key={goal}
                  type="button"
                  onClick={() => onPreferredFitGoalChange(goal)}
                  className={`h-7 px-2.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    preferredFitGoal === goal
                      ? 'bg-[#5b21b6]/35 border border-[#7c3aed] text-violet-200'
                      : 'bg-[#18181f] border border-white/[0.06] text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {goal}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 활성 AI 추천 가이드 요약 바 */}
      {(heightCm !== '' ||
        weightKg !== '' ||
        preferredFitGoal !== '스탠다드' ||
        normalizedQuery !== '') && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-lg bg-[#14141b] border border-[#5b21b6]/40 text-xs text-zinc-200">
          <div className="flex flex-wrap items-center gap-2 break-keep">
            <span className="font-semibold text-violet-300">{gender} AI 핏 추천</span>
            <span aria-hidden="true" className="text-zinc-600">
              ·
            </span>
            <span>{globalRec.explanation}</span>
            <span aria-hidden="true" className="text-zinc-600">
              ·
            </span>
            <span className="tabular-nums text-zinc-300">
              매칭 룩북 {filteredLookbooks.length}건
            </span>
          </div>
          <button
            type="button"
            onClick={resetFitFinder}
            className="text-violet-300 hover:text-white font-medium underline underline-offset-2 cursor-pointer"
          >
            전체 초기화
          </button>
        </div>
      )}

      {/* 벤토 스타일 그리드 */}
      {filteredLookbooks.length === 0 ? (
        <div className="bg-[#121216] border border-white/[0.08] rounded-xl p-10 text-center space-y-3">
          <div className="font-display text-lg font-semibold text-white">
            입력하신 {gender} 체형·검색 조건에 맞는 룩북이 없습니다
          </div>
          <p className="text-sm text-zinc-400 max-w-md mx-auto">
            키/몸무게 범위를 조정하거나 필터를 초기화하여 모든 {gender} 룩북을 확인해 보세요.
          </p>
          <button
            type="button"
            onClick={resetFitFinder}
            className="mt-2 h-10 px-5 rounded-lg text-sm font-semibold text-white bg-[#5b21b6] hover:bg-[#6d28d9] transition-colors cursor-pointer"
          >
            모든 필터 초기화
          </button>
        </div>
      ) : isFiltered ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 items-start">
          {filteredLookbooks.map((look) => renderLookbookCard(look))}
          <div className="md:col-span-2 lg:col-span-3">
            <LiveVotingCard
              gender={gender}
              userVote={userVote}
              onVote={onVote}
              onViewProduct={onViewProduct}
              onAddToJointCart={(p, size) => handleQuickAdd(p, true, size)}
            />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* 1행: 성별 전용 세로형 룩북 3종 */}
          {renderLookbookCard(genderLookbooks[0], 'md:col-span-6 lg:col-span-4')}
          {renderLookbookCard(genderLookbooks[1], 'md:col-span-6 lg:col-span-4')}
          {renderLookbookCard(genderLookbooks[2], 'md:col-span-12 lg:col-span-4')}

          {/* 2행: 성별 전용 실시간 A/B 투표 + 가로형 룩북 */}
          <div className="md:col-span-12 lg:col-span-6">
            <LiveVotingCard
              gender={gender}
              userVote={userVote}
              onVote={onVote}
              onViewProduct={onViewProduct}
              onAddToJointCart={(p, size) => handleQuickAdd(p, true, size)}
            />
          </div>

          <div className="md:col-span-12 lg:col-span-6 flex flex-col justify-between">
            {renderLookbookCard(genderLookbooks[3], 'w-full h-full')}
          </div>
        </div>
      )}
    </section>
  );
}
