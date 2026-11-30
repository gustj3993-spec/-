import { useState } from 'react';
import { ArrowUpRight, Check, ExternalLink, Palette, ShoppingBag } from 'lucide-react';
import {
  BRAND_RECOMMENDATIONS,
  formatKrw,
  FitGoal,
  GenderCategory,
  getBrandHomepageUrl,
  MoodStyle,
  PRICE_TIER_META,
  PriceTier,
  ProductItem,
  recommendSizeByGoal,
} from '../data/fashionData';
import { ResilientImage } from './ResilientImage';

interface BrandTierSectionProps {
  gender: GenderCategory;
  onGenderChange: (gender: GenderCategory) => void;
  userHeightCm: number | '';
  userWeightKg: number | '';
  preferredFitGoal: FitGoal;
  searchQuery: string;
  onClearSearch: () => void;
  onViewProduct: (product: ProductItem) => void;
  onAddToBag: (product: ProductItem, size: string) => void;
  onFilterBrandInRanking: (brandName: string, tier: Exclude<PriceTier, '전체'>) => void;
}

const MOOD_FILTERS: ('전체' | MoodStyle)[] = [
  '전체',
  '스트릿',
  '캐주얼',
  '미니멀',
  '워크웨어',
  '캠퍼스',
];

export function BrandTierSection({
  gender,
  onGenderChange,
  userHeightCm,
  userWeightKg,
  preferredFitGoal,
  searchQuery,
  onClearSearch,
  onViewProduct,
  onAddToBag,
  onFilterBrandInRanking,
}: BrandTierSectionProps) {
  const [selectedTier, setSelectedTier] = useState<Exclude<PriceTier, '전체'>>('10~20만');
  const [selectedMood, setSelectedMood] = useState<'전체' | MoodStyle>('전체');
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [addedBrandId, setAddedBrandId] = useState<string | null>(null);

  const activeTierMeta =
    PRICE_TIER_META.find((meta) => meta.id === selectedTier) ?? PRICE_TIER_META[0];
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchingBrands = BRAND_RECOMMENDATIONS.filter((item) => {
    if (item.gender !== gender || item.tier !== selectedTier) return false;
    if (selectedMood !== '전체' && !item.signatureMoods.includes(selectedMood)) return false;
    if (normalizedQuery) {
      const haystack = [
        item.brand,
        item.englishName,
        item.tagline,
        item.whyRecommend,
        ...item.signatureMoods,
        item.bestProduct.name,
        item.bestProduct.category,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(normalizedQuery)) return false;
    }
    return true;
  });

  const getRecommendedSize = (product: ProductItem) =>
    recommendSizeByGoal(
      userHeightCm,
      userWeightKg,
      preferredFitGoal,
      product.sizes,
      product.gender === '공용' ? gender : product.gender,
    ).size;

  const getResolvedSize = (brandId: string, product: ProductItem) => {
    const chosen = selectedSizes[brandId];
    if (chosen && product.sizes.includes(chosen)) return chosen;
    return getRecommendedSize(product);
  };

  const handleQuickAdd = (brandId: string, product: ProductItem, size: string) => {
    onAddToBag(product, size);
    setAddedBrandId(brandId);
    window.setTimeout(() => {
      setAddedBrandId((prev) => (prev === brandId ? null : prev));
    }, 1500);
  };

  return (
    <section
      id="brand-tiers"
      className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 border-b border-white/[0.06]"
    >
      {/* 상단 타이틀 & 성별 전환 */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-7">
        <div className="space-y-1.5">
          <div className="text-xs font-medium text-violet-300 tracking-wide">
            {gender} 예산별 브랜드 가이드 · 가격대별 코어 하우스 큐레이션
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight text-balance">
            가격대별 추천 브랜드
          </h2>
        </div>

        <div className="inline-flex items-center p-1 bg-[#121216] border border-white/[0.09] rounded-lg self-start md:self-auto">
          {(['남성', '여성'] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => onGenderChange(g)}
              className={`h-8 px-4 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                gender === g ? 'bg-[#5b21b6] text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              {g} ({g === '남성' ? 'MEN' : 'WOMEN'})
            </button>
          ))}
        </div>
      </div>

      {/* 4단계 가격대 선택 탭 */}
      <div
        role="tablist"
        aria-label="가격대별 브랜드 필터"
        className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5"
      >
        {PRICE_TIER_META.map((tier) => {
          const isActive = selectedTier === tier.id;
          const count = BRAND_RECOMMENDATIONS.filter(
            (b) => b.gender === gender && b.tier === tier.id,
          ).length;

          return (
            <button
              key={tier.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setSelectedTier(tier.id);
                setSelectedMood('전체');
              }}
              className={`p-4 rounded-xl border text-left transition-colors duration-150 cursor-pointer ${
                isActive
                  ? 'bg-[#5b21b6]/25 border-[#7c3aed] text-white'
                  : 'bg-[#121216] border-white/[0.08] text-zinc-300 hover:border-white/[0.2] hover:text-white'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm sm:text-base font-bold whitespace-nowrap">
                  {tier.label}
                </span>
                <span className="text-[11px] font-medium tabular-nums text-violet-300 whitespace-nowrap shrink-0">
                  {count}개 브랜드
                </span>
              </div>
              <div className="text-xs tabular-nums text-zinc-400 mt-1">
                {tier.rangeLabel}
              </div>
              <div className="text-[11px] text-zinc-400 mt-1 truncate">{tier.positioning}</div>
            </button>
          );
        })}
      </div>

      {/* 선택된 가격대 요약 + 무드 2차 필터 */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 py-4 px-5 mb-7 bg-[#121216] border border-white/[0.08] rounded-xl">
        <div className="space-y-1 max-w-2xl break-keep">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
            <span className="font-semibold text-violet-300">{activeTierMeta.label}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{activeTierMeta.rangeLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{activeTierMeta.positioning}</span>
            {searchQuery && (
              <>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={onClearSearch}
                  className="text-violet-200 underline underline-offset-2 hover:text-white cursor-pointer"
                >
                  검색 &ldquo;{searchQuery}&rdquo; 해제
                </button>
              </>
            )}
          </div>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
            {activeTierMeta.summary}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          {MOOD_FILTERS.map((mood) => {
            const isActive = selectedMood === mood;
            return (
              <button
                key={mood}
                type="button"
                onClick={() => setSelectedMood(mood)}
                className={`h-8 px-3 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  isActive
                    ? 'bg-[#5b21b6] border-[#7c3aed] text-white'
                    : 'bg-[#17171e] border-white/[0.08] text-zinc-400 hover:text-white hover:border-white/[0.18]'
                }`}
              >
                {mood}
              </button>
            );
          })}
        </div>
      </div>

      {/* 브랜드 카드 그리드 */}
      {matchingBrands.length === 0 ? (
        <div className="bg-[#121216] border border-white/[0.08] rounded-xl p-8 text-center space-y-3">
          <div className="text-sm font-semibold text-white break-keep">
            {activeTierMeta.label} · {selectedMood}
            {searchQuery ? ` · "${searchQuery}"` : ''} 조건에 해당하는 {gender} 추천 브랜드가 없습니다
          </div>
          <button
            type="button"
            onClick={() => {
              setSelectedMood('전체');
              if (searchQuery) onClearSearch();
            }}
            className="h-9 px-4 rounded-lg text-xs font-semibold text-white bg-[#5b21b6] hover:bg-[#6d28d9] cursor-pointer"
          >
            {activeTierMeta.label} 전체 브랜드 보기
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {matchingBrands.map((item) => {
            const product = item.bestProduct;
            const recSize = getRecommendedSize(product);
            const activeSize = getResolvedSize(item.id, product);
            const isAdded = addedBrandId === item.id;

            return (
              <article
                key={item.id}
                className="group bg-[#121216] border border-white/[0.09] hover:border-white/[0.2] rounded-xl overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  {/* 상단 브랜드 대표 비주얼 */}
                  <div
                    onClick={() => onViewProduct(product)}
                    className="relative aspect-[4/3] bg-[#18181f] overflow-hidden cursor-pointer"
                  >
                    <ResilientImage
                      src={product.image}
                      alt={`${item.brand} ${product.name}`}
                      titleFallback={item.brand}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0b0b0d]/95 via-[#0b0b0d]/50 to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                    <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2 text-xs">
                      <span className="text-[11px] font-medium tabular-nums text-zinc-200">
                        평균가 {formatKrw(item.avgPrice)}
                      </span>
                      <span className="text-[11px] text-violet-200 font-medium">
                        {item.priceRange}
                      </span>
                    </div>
                  </div>

                  {/* 브랜드 정보 */}
                  <div className="p-5 space-y-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-[11px] text-zinc-400">
                        <span className="font-medium text-violet-300">{item.englishName}</span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{item.signatureMoods.join(' · ')}</span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-white tracking-tight">
                        <a
                          href={getBrandHomepageUrl(item.brand)}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={`${item.brand} 공식 홈페이지로 이동`}
                          className="flex items-center justify-between gap-2 text-white hover:text-violet-300 transition-colors group/brand"
                        >
                          <span className="truncate">{item.brand}</span>
                          <span className="inline-flex items-center gap-1 text-[11px] font-sans font-medium text-zinc-400 group-hover/brand:text-violet-300 shrink-0 transition-colors">
                            <span>공식 홈페이지</span>
                            <ExternalLink className="w-3 h-3 shrink-0" />
                          </span>
                        </a>
                      </h3>
                      <p className="text-xs font-medium text-zinc-200 break-keep">{item.tagline}</p>
                    </div>

                    <p className="text-xs text-zinc-400 leading-relaxed break-keep">
                      {item.whyRecommend}
                    </p>

                    <div className="text-[11px] text-zinc-300 pt-2 border-t border-white/[0.07] flex items-center justify-between gap-2">
                      <span className="text-zinc-500 shrink-0">핵심 핏</span>
                      <span className="truncate">{item.silhouetteHighlight}</span>
                    </div>
                  </div>
                </div>

                {/* 대표 아이템 + 사이즈 선택 + 액션 */}
                <div className="px-5 pb-5 pt-3 border-t border-white/[0.07] space-y-3 bg-[#101014]">
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onViewProduct(product)}
                      className="text-left text-xs font-semibold text-zinc-100 hover:text-violet-200 transition-colors truncate cursor-pointer"
                    >
                      대표 아이템 · {product.name}
                    </button>
                    <span className="text-xs font-semibold tabular-nums text-white shrink-0">
                      {formatKrw(product.price)}
                    </span>
                  </div>

                  {/* 사이즈 직접 선택 */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {product.sizes.map((size) => {
                        const active = activeSize === size;
                        return (
                          <button
                            key={size}
                            type="button"
                            onClick={() =>
                              setSelectedSizes((prev) => ({ ...prev, [item.id]: size }))
                            }
                            aria-pressed={active}
                            className={`min-w-[34px] h-7 px-2 rounded text-[11px] font-semibold tabular-nums border transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#5b21b6] border-[#7c3aed] text-white'
                                : 'bg-[#17171e] border-white/[0.08] text-zinc-400 hover:text-white hover:border-white/[0.2]'
                            }`}
                          >
                            {size}
                          </button>
                        );
                      })}
                    </div>
                    <span className="text-[11px] font-medium tabular-nums text-violet-300 shrink-0">
                      AI 추천 {recSize}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleQuickAdd(item.id, product, activeSize)}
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
                      onClick={() => onViewProduct(product)}
                      className="h-9 px-3 rounded-lg text-xs font-medium bg-white/[0.06] hover:bg-white/[0.12] text-zinc-200 hover:text-white inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Palette className="w-3.5 h-3.5 text-violet-300" />
                      <span>상세·색감</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onFilterBrandInRanking(item.brand, item.tier)}
                    className="w-full pt-1 text-[11px] font-medium text-zinc-400 hover:text-violet-300 inline-flex items-center justify-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>{item.brand} 상품 랭킹에서 모아보기</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
