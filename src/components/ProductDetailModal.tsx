import { useEffect, useState } from 'react';
import {
  Check,
  ExternalLink,
  Palette,
  Ruler,
  ShoppingBag,
  Sparkles,
  Star,
  Users,
  X,
} from 'lucide-react';
import {
  FitGoal,
  formatKrw,
  GenderCategory,
  getBrandHomepageUrl,
  ProductColorVariant,
  ProductItem,
  recommendSizeByGoal,
  SnapReview,
} from '../data/fashionData';
import { GarmentColorCanvas } from './GarmentColorCanvas';

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
  gender: GenderCategory;
  userHeightCm: number | '';
  userWeightKg: number | '';
  preferredFitGoal: FitGoal;
  snapReviews: SnapReview[];
  onAddToBag: (product: ProductItem, size: string, color?: ProductColorVariant) => void;
  onAddToJointCart: (product: ProductItem, size: string, color?: ProductColorVariant) => void;
}

const FIT_GOALS: { value: FitGoal; label: string }[] = [
  { value: '크롭', label: '크롭 · 타이트' },
  { value: '스탠다드', label: '스탠다드 · 정핏' },
  { value: '세미오버', label: '세미 오버' },
  { value: '오버핏', label: '루즈 · 오버핏' },
];

export function ProductDetailModal({
  product,
  onClose,
  gender,
  userHeightCm,
  userWeightKg,
  preferredFitGoal,
  snapReviews,
  onAddToBag,
  onAddToJointCart,
}: ProductDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [localFitGoal, setLocalFitGoal] = useState<FitGoal>(preferredFitGoal);
  const [localHeight, setLocalHeight] = useState<number | ''>(userHeightCm);
  const [localWeight, setLocalWeight] = useState<number | ''>(userWeightKg);
  const [bagConfirm, setBagConfirm] = useState(false);
  const [jointConfirm, setJointConfirm] = useState(false);

  const resolvedGender: GenderCategory =
    product && product.gender !== '공용' ? product.gender : gender;

  useEffect(() => {
    if (!product) return;
    setLocalFitGoal(preferredFitGoal);
    setLocalHeight(userHeightCm);
    setLocalWeight(userWeightKg);
    setSelectedColorIdx(0);
    const rGender: GenderCategory =
      product.gender !== '공용' ? product.gender : gender;
    const aiRec = recommendSizeByGoal(
      userHeightCm,
      userWeightKg,
      preferredFitGoal,
      product.sizes,
      rGender,
    );
    setSelectedSize(aiRec.size);
    setBagConfirm(false);
    setJointConfirm(false);
  }, [product, userHeightCm, userWeightKg, preferredFitGoal, gender]);

  // 원하는 핏이나 키/몸무게 변경 시 AI 추천 사이즈 자동 반영
  useEffect(() => {
    if (!product) return;
    const rGender: GenderCategory =
      product.gender !== '공용' ? product.gender : gender;
    const aiRec = recommendSizeByGoal(
      localHeight,
      localWeight,
      localFitGoal,
      product.sizes,
      rGender,
    );
    setSelectedSize(aiRec.size);
  }, [localHeight, localWeight, localFitGoal, product, gender]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const activeColor = product.colors[selectedColorIdx] ?? product.colors[0];
  const aiRecommendation = recommendSizeByGoal(
    localHeight,
    localWeight,
    localFitGoal,
    product.sizes,
    resolvedGender,
  );

  // 선택된 사이즈와 매칭되는 모델 체형별 핏 정보
  const activeModelFit =
    product.modelFits.find((fit) => fit.size === selectedSize) ?? product.modelFits[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl max-h-[92vh] bg-[#121216] border border-white/[0.12] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-2xl"
      >
        {/* 좌측: 동일 사진 유지 + 의류 영역만 선택 색감으로 변환 */}
        <div className="lg:col-span-5 bg-[#16161d] border-b lg:border-b-0 lg:border-r border-white/[0.08] flex flex-col">
          <div className="relative aspect-[3/4] lg:flex-1 overflow-hidden bg-[#18181f]">
            <GarmentColorCanvas
              product={product}
              activeColor={activeColor}
              isOriginalColor={selectedColorIdx === 0}
              alt={`${product.brand} ${product.name} — ${activeColor.name} (${selectedSize} 사이즈 착장)`}
              className="w-full h-full object-cover object-top"
            />

            <div
              className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#0b0b0d]/75 to-transparent pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0b0b0d]/95 via-[#0b0b0d]/55 to-transparent pointer-events-none"
              aria-hidden="true"
            />

            {/* 상단 선택 컬러 표시 */}
            <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between text-[11px]">
              <span className="inline-flex items-center gap-1.5 bg-[#0b0b0d]/80 px-2.5 py-1 rounded border border-white/[0.14] text-zinc-200">
                <span
                  className="w-2.5 h-2.5 rounded-full border border-white/30"
                  style={{ backgroundColor: activeColor.hex }}
                  aria-hidden="true"
                />
                <span>의류 컬러 · {activeColor.name}</span>
              </span>
              {selectedColorIdx > 0 && (
                <span className="text-violet-200 bg-[#5b21b6]/80 px-2 py-1 rounded text-[10px] font-medium">
                  원단 색감 변환 적용
                </span>
              )}
            </div>

            {/* 현재 사이즈 & 체형 기준 캡션 */}
            {activeModelFit && (
              <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2 text-xs">
                <div>
                  <div className="text-violet-300 font-medium">
                    {selectedSize} 사이즈 기준 · {activeModelFit.modelName}
                  </div>
                  <div className="text-white font-semibold mt-0.5">
                    {activeModelFit.fitFeel}
                  </div>
                </div>
                <div className="tabular-nums text-zinc-200 bg-[#0b0b0d]/80 px-2.5 py-1 rounded border border-white/[0.12] shrink-0">
                  {activeModelFit.heightCm}cm · {activeModelFit.weightKg}kg
                </div>
              </div>
            )}
          </div>

          {/* 사이즈별 체형 핏 가이드 퀵 전환 스트립 (사진 교체 없이 체형/핏 수치 비교) */}
          <div className="p-3.5 bg-[#131318] border-t border-white/[0.08] space-y-2">
            <div className="flex items-center justify-between text-[11px] text-zinc-400">
              <span className="font-semibold text-zinc-200">체형·사이즈별 핏 비교</span>
              <span>카드를 눌러 사이즈 전환</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2">
              {product.modelFits.map((sample) => {
                const isCurrent = sample.size === selectedSize;
                return (
                  <button
                    key={sample.size}
                    type="button"
                    onClick={() => setSelectedSize(sample.size)}
                    className={`flex items-center justify-between gap-2 p-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                      isCurrent
                        ? 'bg-[#5b21b6]/25 border-[#7c3aed] text-white'
                        : 'bg-[#18181f] border-white/[0.08] text-zinc-300 hover:border-white/[0.2]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold tabular-nums text-violet-300">
                        {sample.size} · {sample.heightCm}cm/{sample.weightKg}kg
                      </div>
                      <div className="text-[11px] text-zinc-200 truncate mt-0.5">
                        {sample.fitFeel}
                      </div>
                      <div className="text-[10px] text-zinc-400 truncate">
                        {sample.bodyType}
                      </div>
                    </div>
                    <span
                      className={`text-[10px] font-semibold tabular-nums px-1.5 py-0.5 rounded shrink-0 ${
                        isCurrent ? 'bg-[#5b21b6] text-white' : 'bg-white/[0.06] text-zinc-400'
                      }`}
                    >
                      {sample.size}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 우측: 색감 선택, AI 핏 목표 사이즈 추천, 체형 상세 디테일, 구매 CTA */}
        <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-between gap-5 overflow-y-auto max-h-[92vh]">
          <div className="space-y-5">
            {/* 상단 타이틀 */}
            <div className="flex items-start justify-between gap-3">
              <div>
                <a
                  href={getBrandHomepageUrl(product.brand)}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`${product.brand} 공식 홈페이지로 이동`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-violet-300 hover:text-violet-200 hover:underline"
                >
                  <span>{product.brand} 공식 홈페이지</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
                <h2
                  id="pdp-modal-title"
                  className="font-display text-xl sm:text-2xl font-bold text-white mt-1 leading-tight break-keep"
                >
                  {product.name}
                </h2>
                <div className="flex flex-wrap items-center gap-2.5 text-sm mt-2">
                  <span className="text-xl font-bold tabular-nums text-white">
                    {formatKrw(product.price)}
                  </span>
                  <span aria-hidden="true" className="text-zinc-600">
                    ·
                  </span>
                  <span className="text-xs text-zinc-400">
                    기본 {product.fit} 핏 · {product.tpo.join(' / ')}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="상품 상세 닫기"
                className="w-9 h-9 rounded-lg border border-white/[0.1] bg-[#1a1a22] hover:bg-[#23232e] text-zinc-300 hover:text-white inline-flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed break-keep">
              {product.fabricNote}
            </p>

            {/* 컬러 / 색감 선택기 */}
            <div className="space-y-2 p-3.5 rounded-xl bg-[#17171e] border border-white/[0.08]">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-zinc-200">
                  <Palette className="w-3.5 h-3.5 text-violet-400" />
                  <span>색감 옵션: {activeColor.name}</span>
                </span>
                <span className="text-[11px] text-zinc-400">{activeColor.toneNote}</span>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {product.colors.map((color, idx) => {
                  const isSelected = idx === selectedColorIdx;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColorIdx(idx)}
                      className={`h-8 px-3 rounded-lg text-xs font-medium inline-flex items-center gap-2 border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#5b21b6]/30 border-[#7c3aed] text-white'
                          : 'bg-[#121216] border-white/[0.1] text-zinc-300 hover:border-white/[0.25]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white/30 shrink-0"
                        style={{ backgroundColor: color.hex }}
                        aria-hidden="true"
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* AI 맞춤 핏 목표 & 사이즈 추천 */}
            <div className="p-4 rounded-xl bg-[#161620] border border-[#5b21b6]/45 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-200">
                  <Sparkles className="w-3.5 h-3.5 text-violet-400" />
                  <span>AI 핏·사이즈 추천 엔진</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <input
                    type="number"
                    min={145}
                    max={205}
                    placeholder="키 175"
                    aria-label="키 cm"
                    value={localHeight}
                    onChange={(e) =>
                      setLocalHeight(e.target.value === '' ? '' : Number(e.target.value))
                    }
                    className="w-20 h-7 px-2 text-xs font-mono tabular-nums bg-[#0b0b0d] text-white border border-white/[0.12] rounded focus:outline-none focus:border-[#7c3aed]"
                  />
                  <span className="text-zinc-500">cm</span>
                  <input
                    type="number"
                    min={40}
                    max={120}
                    placeholder="체중 66"
                    aria-label="몸무게 kg"
                    value={localWeight}
                    onChange={(e) =>
                      setLocalWeight(e.target.value === '' ? '' : Number(e.target.value))
                    }
                    className="w-20 h-7 px-2 text-xs font-mono tabular-nums bg-[#0b0b0d] text-white border border-white/[0.12] rounded focus:outline-none focus:border-[#7c3aed]"
                  />
                  <span className="text-zinc-500">kg</span>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="text-[11px] text-zinc-400">원하는 연출 핏을 선택하세요</div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {FIT_GOALS.map((goal) => {
                    const active = localFitGoal === goal.value;
                    return (
                      <button
                        key={goal.value}
                        type="button"
                        onClick={() => setLocalFitGoal(goal.value)}
                        className={`h-8 px-2.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-[#5b21b6] text-white'
                            : 'bg-[#111116] text-zinc-400 hover:text-white border border-white/[0.08]'
                        }`}
                      >
                        {goal.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="text-xs text-zinc-200 leading-relaxed break-keep pt-1 border-t border-white/[0.08]">
                {aiRecommendation.explanation}
              </div>
            </div>

            {/* 사이즈 선택 + 모델 체형 디테일 */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-zinc-300">사이즈 선택</span>
                <span className="text-violet-300 font-medium tabular-nums">
                  AI 추천: {aiRecommendation.size}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  const isRecommended = size === aiRecommendation.size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[64px] h-10 px-3.5 rounded-lg text-xs font-semibold tabular-nums border inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#5b21b6] border-[#7c3aed] text-white'
                          : 'bg-[#18181f] border-white/[0.1] text-zinc-300 hover:border-white/[0.25]'
                      }`}
                    >
                      <span>{size}</span>
                      {isRecommended && (
                        <span className="text-[10px] font-medium text-violet-200">
                          추천
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {activeModelFit && (
                <div className="p-3 rounded-lg bg-[#17171e] border border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-zinc-300">
                  <div className="flex items-start gap-2">
                    <Ruler className="w-3.5 h-3.5 text-violet-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-zinc-400">기장 체감: </span>
                      <span>{activeModelFit.lengthNote}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Ruler className="w-3.5 h-3.5 text-violet-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-zinc-400">어깨·품: </span>
                      <span>{activeModelFit.shoulderNote}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* 이 상품 실착 스냅 리뷰 미리보기 */}
              {snapReviews.filter((s) => s.product.id === product.id).length > 0 && (
                <div className="space-y-2 pt-1">
                  <div className="text-xs font-semibold text-zinc-200">
                    구매자 실착 스냅 리뷰
                  </div>
                  <div className="space-y-2">
                    {snapReviews
                      .filter((s) => s.product.id === product.id)
                      .slice(0, 2)
                      .map((snap) => (
                        <div
                          key={snap.id}
                          className="p-3 rounded-lg bg-[#17171e] border border-white/[0.08] space-y-1.5"
                        >
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="font-medium text-violet-300">
                              {snap.authorHandle} · {snap.heightCm}cm / {snap.weightKg}kg ·{' '}
                              {snap.purchasedSize} ({snap.fitFeedback})
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono text-zinc-200">
                              <Star className="w-3 h-3 fill-violet-400 text-violet-400" />
                              {snap.rating.toFixed(1)}
                            </span>
                          </div>
                          <p className="text-xs text-zinc-300 leading-relaxed line-clamp-2">
                            {snap.reviewText}
                          </p>
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 구매 버튼 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 border-t border-white/[0.08]">
            <button
              type="button"
              onClick={() => {
                onAddToBag(product, selectedSize, activeColor);
                setBagConfirm(true);
                window.setTimeout(() => setBagConfirm(false), 1600);
              }}
              className="h-11 px-5 rounded-lg bg-[#5b21b6] hover:bg-[#6d28d9] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {bagConfirm ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>{activeColor.name} · {selectedSize} 담김</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>장바구니 담기 ({activeColor.name} · {selectedSize})</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                onAddToJointCart(product, selectedSize, activeColor);
                setJointConfirm(true);
                window.setTimeout(() => setJointConfirm(false), 1600);
              }}
              className="h-11 px-5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-zinc-100 text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {jointConfirm ? (
                <>
                  <Check className="w-4 h-4 text-violet-300" />
                  <span>투게더 룸에 공유됨</span>
                </>
              ) : (
                <>
                  <Users className="w-4 h-4 text-violet-300" />
                  <span>투게더 공동 장바구니 담기</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
