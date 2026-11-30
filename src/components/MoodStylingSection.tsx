import { useState } from 'react';
import { Check, ExternalLink, Layers, ShoppingBag, Users } from 'lucide-react';
import {
  FitGoal,
  formatKrw,
  GenderCategory,
  getBrandHomepageUrl,
  MOOD_COMBINATIONS,
  MoodStyle,
  ProductItem,
  recommendSizeByGoal,
} from '../data/fashionData';
import { ResilientImage } from './ResilientImage';

interface MoodStylingSectionProps {
  gender: GenderCategory;
  onGenderChange: (gender: GenderCategory) => void;
  userHeightCm: number | '';
  userWeightKg: number | '';
  preferredFitGoal: FitGoal;
  onAddToBag: (product: ProductItem, size: string) => void;
  onAddToJointCart: (product: ProductItem, size: string) => void;
  onViewProduct: (product: ProductItem) => void;
}

const MOOD_LIST: MoodStyle[] = ['스트릿', '캐주얼', '미니멀', '워크웨어', '캠퍼스'];

export function MoodStylingSection({
  gender,
  onGenderChange,
  userHeightCm,
  userWeightKg,
  onAddToBag,
  onAddToJointCart,
  onViewProduct,
}: MoodStylingSectionProps) {
  const [selectedMood, setSelectedMood] = useState<MoodStyle>('스트릿');
  const [bundleAdded, setBundleAdded] = useState<'bag' | 'joint' | null>(null);
  const [customSizes, setCustomSizes] = useState<Record<string, string>>({});
  const [excludedProductIds, setExcludedProductIds] = useState<Record<string, boolean>>({});

  const genderCombos = MOOD_COMBINATIONS.filter((c) => c.gender === gender);
  const activeCombo =
    genderCombos.find((combo) => combo.mood === selectedMood) ?? genderCombos[0];

  const getItemSize = (entry: (typeof activeCombo.items)[number]) => {
    const key = `${gender}-${activeCombo.mood}-${entry.product.id}`;
    const manual = customSizes[key];
    if (manual && entry.product.sizes.includes(manual)) return manual;
    return recommendSizeByGoal(
      userHeightCm,
      userWeightKg,
      entry.recommendedFit,
      entry.product.sizes,
      gender,
    ).size;
  };

  const isItemSelected = (productId: string) => {
    const key = `${gender}-${activeCombo.mood}-${productId}`;
    return !excludedProductIds[key];
  };

  const toggleItemSelection = (productId: string) => {
    const key = `${gender}-${activeCombo.mood}-${productId}`;
    setExcludedProductIds((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const selectedEntries = activeCombo.items.filter((entry) =>
    isItemSelected(entry.product.id),
  );

  const selectedComboPrice = selectedEntries.reduce(
    (sum, entry) => sum + entry.product.price,
    0,
  );

  const handleAddBundle = (target: 'bag' | 'joint') => {
    if (selectedEntries.length === 0) return;
    selectedEntries.forEach((entry) => {
      const size = getItemSize(entry);
      if (target === 'bag') {
        onAddToBag(entry.product, size);
      } else {
        onAddToJointCart(entry.product, size);
      }
    });
    setBundleAdded(target);
    window.setTimeout(() => setBundleAdded(null), 1800);
  };

  return (
    <section
      id="mood-studio"
      className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 border-b border-white/[0.08]"
    >
      {/* 헤더 & 성별/무드 선택 */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div className="space-y-2 max-w-xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-violet-300 tracking-wide">
            <span>{gender} 전용 무드 스튜디오</span>
            <span aria-hidden="true" className="text-zinc-600">
              ·
            </span>
            <span>의류·사이즈 개별 커스텀 조합</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight text-balance">
            {gender} 무드별 패션 조합 시뮬레이터
          </h2>
          <p className="text-sm text-zinc-400 break-keep">
            원하는 무드를 선택하고 각 의류 아이템과 사이즈를 직접 고르거나 AI 추천 사이즈로 한 번에
            담아보세요.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          {/* 빠른 남녀 전환 */}
          <div className="inline-flex items-center p-1 bg-[#121216] border border-white/[0.09] rounded-xl">
            {(['남성', '여성'] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => onGenderChange(g)}
                className={`h-8 px-3.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  gender === g ? 'bg-[#5b21b6] text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          <div
            role="tablist"
            aria-label="연출 무드 선택"
            className="flex items-center gap-1.5 p-1 bg-[#121216] border border-white/[0.09] rounded-xl overflow-x-auto"
          >
            {MOOD_LIST.map((mood) => {
              const isActive = mood === selectedMood;
              return (
                <button
                  key={mood}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedMood(mood)}
                  className={`h-8 px-3.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#5b21b6] text-white'
                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.04]'
                  }`}
                >
                  {mood}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 무드 조합 메인 패널 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch bg-[#121216] border border-white/[0.09] rounded-2xl p-5 sm:p-6 lg:p-7">
        {/* 좌측: 대표 무드 룩북 */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-5">
          <div className="relative aspect-[4/3] lg:aspect-[3/4] rounded-xl overflow-hidden bg-[#18181f] border border-white/[0.08]">
            <ResilientImage
              src={activeCombo.featuredImage}
              alt={`${gender} ${activeCombo.mood} 무드 대표 코디`}
              titleFallback={activeCombo.headline}
              className="w-full h-full object-cover object-top"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0b0b0d]/95 via-[#0b0b0d]/55 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-4 left-4 right-4 space-y-1">
              <div className="text-xs font-medium text-violet-300">
                {gender} · {activeCombo.mood} 무드 큐레이션
              </div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
                {activeCombo.headline}
              </h3>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed break-keep">
              {activeCombo.summary}
            </p>

            <div className="p-3.5 rounded-xl bg-[#17171e] border border-white/[0.08] space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-zinc-200">
                <Layers className="w-3.5 h-3.5 text-violet-400" />
                <span>실루엣 비율 공식</span>
              </div>
              <div className="text-xs text-zinc-300 break-keep">{activeCombo.silhouetteRule}</div>

              <div className="pt-2 border-t border-white/[0.06] flex flex-wrap items-center gap-4">
                <span className="text-[11px] text-zinc-400">무드 컬러 팔레트</span>
                <div className="flex flex-wrap items-center gap-3">
                  {activeCombo.palette.map((color) => (
                    <div
                      key={color.label}
                      className="flex items-center gap-1.5 text-[11px] text-zinc-300"
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white/25 shrink-0"
                        style={{ backgroundColor: color.hex }}
                        aria-hidden="true"
                      />
                      <span>{color.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 우측: 3피스 조합 구성 */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-zinc-400 pb-1 border-b border-white/[0.07]">
              <span className="font-semibold text-zinc-200">
                {gender} {activeCombo.mood} 무드 구성 ({selectedEntries.length}/
                {activeCombo.items.length}개 선택됨)
              </span>
              <span className="font-medium tabular-nums text-zinc-300">
                선택 합계 {formatKrw(selectedComboPrice)}
              </span>
            </div>

            {activeCombo.items.map((entry) => {
              const rec = recommendSizeByGoal(
                userHeightCm,
                userWeightKg,
                entry.recommendedFit,
                entry.product.sizes,
                gender,
              );
              const chosenSize = getItemSize(entry);
              const checked = isItemSelected(entry.product.id);
              const itemKey = `${gender}-${activeCombo.mood}-${entry.product.id}`;

              return (
                <div
                  key={entry.product.id}
                  className={`group flex flex-col sm:flex-row gap-4 p-3.5 rounded-xl border transition-colors ${
                    checked
                      ? 'bg-[#17171e] border-[#7c3aed]/40 hover:border-[#7c3aed]/70'
                      : 'bg-[#131318] border-white/[0.05] opacity-65'
                  }`}
                >
                  <div className="flex sm:flex-col items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleItemSelection(entry.product.id)}
                      aria-pressed={checked}
                      aria-label={`${entry.product.name} 조합 포함 여부 전환`}
                      className={`w-6 h-6 rounded-md border flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                        checked
                          ? 'bg-[#5b21b6] border-[#7c3aed] text-white'
                          : 'bg-[#111115] border-white/[0.2] text-transparent hover:border-white/[0.4]'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                    </button>

                    <button
                      type="button"
                      onClick={() => onViewProduct(entry.product)}
                      className="w-20 sm:w-24 h-24 sm:h-28 rounded-lg overflow-hidden bg-[#1e1e26] shrink-0 cursor-pointer"
                    >
                      <ResilientImage
                        src={entry.product.image}
                        alt={entry.product.name}
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    </button>
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between gap-2.5">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                        <span className="text-violet-300 font-medium">{entry.role}</span>
                        <span className="tabular-nums text-zinc-300">
                          추천 연출: {entry.recommendedFit} · AI 추천 {rec.size}
                        </span>
                      </div>

                      <div className="flex items-baseline justify-between gap-3 mt-1">
                        <div className="min-w-0 flex items-baseline gap-1.5">
                          <a
                            href={getBrandHomepageUrl(entry.product.brand)}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={`${entry.product.brand} 공식 홈페이지로 이동`}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-violet-300 hover:text-violet-200 hover:underline shrink-0"
                          >
                            <span>{entry.product.brand}</span>
                            <ExternalLink className="w-2.5 h-2.5 shrink-0 opacity-75" />
                          </a>
                          <span aria-hidden="true" className="text-zinc-600 text-xs shrink-0">
                            ·
                          </span>
                          <button
                            type="button"
                            onClick={() => onViewProduct(entry.product)}
                            className="text-left text-sm sm:text-base font-semibold text-white hover:text-violet-200 truncate cursor-pointer min-w-0"
                          >
                            {entry.product.name}
                          </button>
                        </div>
                        <span className="text-sm font-semibold tabular-nums text-zinc-100 shrink-0">
                          {formatKrw(entry.product.price)}
                        </span>
                      </div>

                      <p className="text-xs text-zinc-400 mt-1 leading-relaxed break-keep">
                        {entry.stylingTip}
                      </p>
                    </div>

                    {/* 각 의류의 사이즈 직접 선택 + 담기 */}
                    <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-white/[0.06]">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] text-zinc-400 mr-0.5">사이즈</span>
                        {entry.product.sizes.map((size) => {
                          const isSelectedSize = chosenSize === size;
                          return (
                            <button
                              key={size}
                              type="button"
                              onClick={() =>
                                setCustomSizes((prev) => ({ ...prev, [itemKey]: size }))
                              }
                              className={`min-w-[34px] h-7 px-2 rounded-md text-[11px] font-semibold tabular-nums border transition-colors cursor-pointer ${
                                isSelectedSize
                                  ? 'bg-[#5b21b6] border-[#7c3aed] text-white'
                                  : 'bg-[#121216] border-white/[0.09] text-zinc-400 hover:text-white'
                              }`}
                            >
                              {size}
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onViewProduct(entry.product)}
                          className="h-8 px-3 rounded-md text-xs font-medium bg-white/[0.06] hover:bg-white/[0.12] text-zinc-200 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          상세 핏
                        </button>
                        <button
                          type="button"
                          onClick={() => onAddToBag(entry.product, chosenSize)}
                          className="h-8 px-3 rounded-md text-xs font-semibold bg-[#5b21b6]/85 hover:bg-[#5b21b6] text-white transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {chosenSize} 담기
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="text-xs text-zinc-400 break-keep">
              {userHeightCm !== '' || userWeightKg !== ''
                ? `${gender} 체형(${userHeightCm || (gender === '여성' ? '164' : '176')}cm / ${userWeightKg || (gender === '여성' ? '52' : '70')}kg) 추천 사이즈를 기본 적용하되, 각 의류마다 원하는 사이즈로 변경 가능합니다.`
                : '체크 박스로 원하는 의류를 선택하고 각 아이템별 사이즈를 고른 뒤 한 번에 담아보세요.'}
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                disabled={selectedEntries.length === 0}
                onClick={() => handleAddBundle('bag')}
                className="flex-1 sm:flex-initial h-10 px-4 rounded-lg bg-[#5b21b6] hover:bg-[#6d28d9] disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
              >
                {bundleAdded === 'bag' ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>선택 조합 담김</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>선택 {selectedEntries.length}개 담기</span>
                  </>
                )}
              </button>

              <button
                type="button"
                disabled={selectedEntries.length === 0}
                onClick={() => handleAddBundle('joint')}
                className="flex-1 sm:flex-initial h-10 px-4 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] disabled:opacity-40 disabled:cursor-not-allowed border border-white/[0.12] text-zinc-100 text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
              >
                {bundleAdded === 'joint' ? (
                  <>
                    <Check className="w-4 h-4 text-violet-300" />
                    <span>투게더 공유됨</span>
                  </>
                ) : (
                  <>
                    <Users className="w-4 h-4 text-violet-300" />
                    <span>투게더 공유</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
