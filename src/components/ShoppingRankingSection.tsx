import { useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, ExternalLink, ShoppingBag, Users } from 'lucide-react';
import {
  FitGoal,
  formatKrw,
  GenderCategory,
  getBrandHomepageUrl,
  getPriceTier,
  PRICE_TIERS,
  PriceTier,
  ProductItem,
  RANKING_PRODUCTS,
  recommendSizeByGoal,
  TPO_CATEGORIES,
  TpoCategory,
} from '../data/fashionData';
import { ResilientImage } from './ResilientImage';

interface ShoppingRankingSectionProps {
  gender: GenderCategory;
  onGenderChange: (gender: GenderCategory) => void;
  selectedCategory: TpoCategory;
  onSelectCategory: (cat: TpoCategory) => void;
  selectedPriceTier: PriceTier;
  onSelectPriceTier: (tier: PriceTier) => void;
  searchQuery: string;
  onClearSearch: () => void;
  userHeightCm: number | '';
  userWeightKg: number | '';
  preferredFitGoal: FitGoal;
  onAddToBag: (product: ProductItem, size: string) => void;
  onAddToJointCart: (product: ProductItem, size: string) => void;
  onViewProduct: (product: ProductItem) => void;
}

export function ShoppingRankingSection({
  gender,
  onGenderChange,
  selectedCategory,
  onSelectCategory,
  selectedPriceTier,
  onSelectPriceTier,
  searchQuery,
  onClearSearch,
  userHeightCm,
  userWeightKg,
  preferredFitGoal,
  onAddToBag,
  onAddToJointCart,
  onViewProduct,
}: ShoppingRankingSectionProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const genderProducts = RANKING_PRODUCTS.filter(
    (item) => item.gender === gender || item.gender === '공용',
  );

  const filteredProducts = genderProducts.filter((item) => {
    const matchesCategory =
      selectedCategory === '전체' ||
      item.category === selectedCategory ||
      item.tpo.includes(selectedCategory);

    if (!matchesCategory) return false;

    if (selectedPriceTier !== '전체' && getPriceTier(item.price) !== selectedPriceTier) {
      return false;
    }

    if (normalizedQuery) {
      const haystack = `${item.brand} ${item.name} ${item.category} ${item.tpo.join(' ')}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    }
    return true;
  });

  const scrollRail = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;
    const distance = direction === 'left' ? -360 : 360;
    scrollContainerRef.current.scrollBy({ left: distance, behavior: 'smooth' });
  };

  const getRecommendedSize = (product: ProductItem) =>
    recommendSizeByGoal(
      userHeightCm,
      userWeightKg,
      preferredFitGoal,
      product.sizes,
      product.gender === '공용' ? gender : product.gender,
    ).size;

  const getResolvedSize = (product: ProductItem) => {
    const chosen = selectedSizes[product.id];
    if (chosen && product.sizes.includes(chosen)) return chosen;
    return getRecommendedSize(product);
  };

  const handleBagAdd = (product: ProductItem) => {
    const size = getResolvedSize(product);
    onAddToBag(product, size);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => setRecentlyAddedId(null), 1400);
  };

  return (
    <section
      id="shop-ranking"
      className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16"
    >
      {/* 헤더 & 남녀 전환 + 스크롤 제어 */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-7">
        <div className="space-y-1.5">
          <div className="text-xs font-medium text-violet-300 tracking-wide">
            {gender} 실시간 큐레이션 인덱스 · 카테고리 &amp; 사이즈 직접 선택
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {gender} 주간 쇼핑 랭킹
          </h2>
        </div>

        <div className="flex items-center gap-3 self-start md:self-auto">
          <div className="inline-flex items-center p-1 bg-[#121216] border border-white/[0.09] rounded-lg">
            {(['남성', '여성'] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => onGenderChange(g)}
                className={`h-7 px-3 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  gender === g ? 'bg-[#5b21b6] text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollRail('left')}
              aria-label="이전 랭킹 상품 보기"
              className="w-9 h-9 rounded-lg border border-white/[0.1] bg-[#121216] hover:bg-[#1a1a22] text-zinc-300 hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail('right')}
              aria-label="다음 랭킹 상품 보기"
              className="w-9 h-9 rounded-lg border border-white/[0.1] bg-[#121216] hover:bg-[#1a1a22] text-zinc-300 hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 카테고리 / TPO 필터 + 가격대 필터 */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-6">
        <div
          role="tablist"
          aria-label="카테고리 및 TPO 필터"
          className="flex items-center gap-2 overflow-x-auto pb-1 editorial-scroll"
        >
          {TPO_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(category)}
                className={`h-9 px-4 rounded-lg text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer border ${
                  isActive
                    ? 'bg-[#5b21b6] border-[#7c3aed] text-white'
                    : 'bg-[#121216] border-white/[0.08] text-zinc-400 hover:text-zinc-100 hover:border-white/[0.18]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          <span className="text-[11px] text-zinc-500 mr-1">가격대</span>
          {PRICE_TIERS.map((tier) => {
            const isActive = selectedPriceTier === tier;
            return (
              <button
                key={tier}
                type="button"
                onClick={() => onSelectPriceTier(tier)}
                className={`h-8 px-3 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  isActive
                    ? 'bg-[#5b21b6] border-[#7c3aed] text-white'
                    : 'bg-[#121216] border-white/[0.08] text-zinc-400 hover:text-white hover:border-white/[0.18]'
                }`}
              >
                {tier}
              </button>
            );
          })}
          {searchQuery && (
            <button
              type="button"
              onClick={onClearSearch}
              className="h-8 px-3 rounded-lg text-xs font-medium bg-white/[0.06] hover:bg-white/[0.12] text-violet-200 whitespace-nowrap shrink-0 cursor-pointer ml-1"
            >
              검색 &ldquo;{searchQuery}&rdquo; 해제
            </button>
          )}
        </div>
      </div>

      {/* 가로 스크롤 랭킹 카드 */}
      {filteredProducts.length === 0 ? (
        <div className="bg-[#121216] border border-white/[0.08] rounded-xl p-8 text-center space-y-3">
          <div className="text-sm font-semibold text-white">
            {gender} &ldquo;{selectedCategory}&rdquo; · {selectedPriceTier} 조건에 해당하는 랭킹 상품이 없습니다
          </div>
          <button
            type="button"
            onClick={() => {
              onSelectCategory('전체');
              onSelectPriceTier('전체');
              onClearSearch();
            }}
            className="h-9 px-4 rounded-lg text-xs font-semibold text-white bg-[#5b21b6] hover:bg-[#6d28d9] cursor-pointer"
          >
            전체 랭킹 보기
          </button>
        </div>
      ) : (
        <div
          ref={scrollContainerRef}
          className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory editorial-scroll"
        >
          {filteredProducts.map((item, idx) => {
            const isAdded = recentlyAddedId === item.id;
            const recSize = getRecommendedSize(item);
            const activeSize = getResolvedSize(item);

            return (
              <article
                key={item.id}
                className="group w-[275px] sm:w-[295px] shrink-0 snap-start bg-[#121216] border border-white/[0.09] hover:border-white/[0.2] rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div
                  onClick={() => onViewProduct(item)}
                  className="relative aspect-[4/3] bg-[#18181f] overflow-hidden cursor-pointer"
                >
                  <ResilientImage
                    src={item.image}
                    alt={`${item.brand} ${item.name}`}
                    titleFallback={item.name}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#0b0b0d]/80 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-xs">
                    <span className="font-semibold tabular-nums text-white bg-[#0b0b0d]/80 px-2 py-1 rounded border border-white/[0.12]">
                      #{String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[11px] font-medium tabular-nums text-violet-200 bg-[#0b0b0d]/80 px-2 py-1 rounded border border-white/[0.12]">
                      {item.gender} · {item.weeklyGrowth}
                    </span>
                  </div>
                </div>

                <div className="p-4 flex flex-col justify-between flex-1 gap-3.5">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-zinc-400">
                      <a
                        href={getBrandHomepageUrl(item.brand)}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`${item.brand} 공식 홈페이지 열기`}
                        className="inline-flex items-center gap-1 font-medium text-violet-300 hover:text-violet-200 hover:underline min-w-0"
                      >
                        <span className="truncate">{item.brand}</span>
                        <ExternalLink className="w-2.5 h-2.5 shrink-0 opacity-75" />
                      </a>
                      <span className="shrink-0">{item.fit}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onViewProduct(item)}
                      className="text-left text-sm sm:text-[15px] font-semibold text-white hover:text-violet-200 transition-colors line-clamp-1 cursor-pointer w-full"
                    >
                      {item.name}
                    </button>

                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      <span className="text-sm font-semibold tabular-nums text-zinc-100">
                        {formatKrw(item.price)}
                      </span>
                      <span className="text-xs text-zinc-400 truncate">
                        {item.tpo.slice(0, 2).join(' · ')}
                      </span>
                    </div>
                  </div>

                  {/* 의류별 사이즈 직접 선택 */}
                  <div className="space-y-1.5 pt-2 border-t border-white/[0.06]">
                    <div className="flex items-center justify-between text-[11px] text-zinc-400">
                      <span>사이즈 선택</span>
                      <span className="font-medium tabular-nums text-violet-300">
                        선택: {activeSize}
                        {activeSize === recSize ? ' (AI추천)' : ''}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {item.sizes.map((size) => {
                        const isSelected = activeSize === size;
                        return (
                          <button
                            key={size}
                            type="button"
                            onClick={() =>
                              setSelectedSizes((prev) => ({ ...prev, [item.id]: size }))
                            }
                            aria-pressed={isSelected}
                            className={`min-w-[38px] h-7 px-2 rounded-md text-[11px] font-semibold tabular-nums border transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-[#5b21b6] border-[#7c3aed] text-white'
                                : 'bg-[#17171e] border-white/[0.08] text-zinc-400 hover:text-white hover:border-white/[0.2]'
                            }`}
                          >
                            {size}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleBagAdd(item)}
                      className="h-9 px-3 rounded-lg text-xs font-semibold bg-[#5b21b6] hover:bg-[#6d28d9] text-white inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {isAdded ? (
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
                      onClick={() => onAddToJointCart(item, activeSize)}
                      className="h-9 px-3 rounded-lg text-xs font-medium bg-white/[0.06] hover:bg-white/[0.12] text-zinc-200 hover:text-white inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Users className="w-3.5 h-3.5 text-violet-300" />
                      <span>함께담기</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
