import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  Check,
  ExternalLink,
  Minus,
  Plus,
  Ruler,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  formatKrw,
  GenderCategory,
  getBrandHomepageUrl,
  LOOKBOOKS,
  LookbookCard,
  PersonalCartItem,
  ProductItem,
} from '../data/fashionData';
import { ResilientImage } from './ResilientImage';

interface MyPageDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  gender: GenderCategory;
  onGenderChange: (gender: GenderCategory) => void;
  personalBag: PersonalCartItem[];
  onUpdateBagQty: (
    productId: string,
    size: string,
    colorName: string | undefined,
    delta: number,
  ) => void;
  onChangeBagSize: (
    productId: string,
    oldSize: string,
    colorName: string | undefined,
    newSize: string,
  ) => void;
  onChangeBagColor: (
    productId: string,
    size: string,
    oldColorName: string | undefined,
    newColorName: string,
  ) => void;
  onRemoveBagItem: (productId: string, size: string, colorName: string | undefined) => void;
  onCheckoutPersonalBag: () => void;
  personalOrderConfirmed: string | null;
  savedLookIds: string[];
  onUnsaveLook: (id: string) => void;
  onInspectSavedLook: (look: LookbookCard) => void;
  onViewProduct: (product: ProductItem) => void;
  heightCm: number | '';
  weightKg: number | '';
  onHeightChange: (val: number | '') => void;
  onWeightChange: (val: number | '') => void;
}

export function MyPageDrawer({
  isOpen,
  onClose,
  gender,
  onGenderChange,
  personalBag,
  onUpdateBagQty,
  onChangeBagSize,
  onChangeBagColor,
  onRemoveBagItem,
  onCheckoutPersonalBag,
  personalOrderConfirmed,
  savedLookIds,
  onUnsaveLook,
  onInspectSavedLook,
  onViewProduct,
  heightCm,
  weightKg,
  onHeightChange,
  onWeightChange,
}: MyPageDrawerProps) {
  const [activeTab, setActiveTab] = useState<'bag' | 'saved' | 'profile'>('bag');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const bagSubtotal = personalBag.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const bagCount = personalBag.reduce((sum, item) => sum + item.quantity, 0);
  const savedLooks = LOOKBOOKS.filter((look) => savedLookIds.includes(look.id));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="마이페이지 및 개인 장바구니"
      onClick={onClose}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md h-full bg-[#111115] border-l border-white/[0.1] flex flex-col shadow-2xl"
      >
        {/* 헤더 */}
        <div className="px-6 py-4 border-b border-white/[0.08] flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-white">마이페이지</h2>
            <p className="text-xs text-zinc-400">장바구니 · 저장한 룩북 · 내 체형 정보</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="마이페이지 닫기"
            className="w-9 h-9 rounded-lg border border-white/[0.1] bg-[#18181f] hover:bg-[#23232c] text-zinc-300 hover:text-white inline-flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 탭 메뉴 */}
        <div className="px-6 pt-4 pb-3 border-b border-white/[0.08] flex gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('bag')}
            className={`flex-1 h-9 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'bag'
                ? 'bg-[#5b21b6] text-white'
                : 'bg-[#18181f] text-zinc-400 hover:text-white'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span className="tabular-nums">장바구니 ({bagCount})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('saved')}
            className={`flex-1 h-9 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'saved'
                ? 'bg-[#5b21b6] text-white'
                : 'bg-[#18181f] text-zinc-400 hover:text-white'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span className="tabular-nums">저장됨 ({savedLooks.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            className={`flex-1 h-9 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'profile'
                ? 'bg-[#5b21b6] text-white'
                : 'bg-[#18181f] text-zinc-400 hover:text-white'
            }`}
          >
            <Ruler className="w-3.5 h-3.5" />
            <span>체형 스펙</span>
          </button>
        </div>

        {/* 탭 콘텐츠 */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'bag' && (
            <div className="space-y-3">
              {personalOrderConfirmed ? (
                <div className="p-6 rounded-xl bg-[#17171e] border border-[#7c3aed]/50 text-center space-y-2.5">
                  <div className="w-10 h-10 rounded-full bg-[#5b21b6] text-white mx-auto flex items-center justify-center">
                    <Check className="w-5 h-5" />
                  </div>
                  <div className="font-display text-base font-bold text-white">
                    {personalOrderConfirmed}
                  </div>
                  <p className="text-xs text-zinc-300 break-keep">
                    주문 접수 및 서울 배송지 기준 출고 준비가 완료되었습니다.
                  </p>
                </div>
              ) : personalBag.length === 0 ? (
                <div className="py-12 text-center space-y-2">
                  <ShoppingBag className="w-8 h-8 text-zinc-600 mx-auto" />
                  <div className="text-sm font-semibold text-zinc-300">
                    장바구니에 담긴 상품이 없습니다
                  </div>
                  <p className="text-xs text-zinc-500 break-keep">
                    스타일 그리드의 + 태그나 주간 랭킹에서 마음에 드는 아이템을 담아보세요.
                  </p>
                </div>
              ) : (
                personalBag.map((item) => {
                  const activeColorName =
                    item.colorName || item.product.colors[0]?.name || '기본 컬러';
                  const activeColorHex =
                    item.colorHex ||
                    item.product.colors.find((c) => c.name === activeColorName)?.hex ||
                    item.product.colors[0]?.hex ||
                    '#18181b';

                  return (
                    <div
                      key={`${item.product.id}-${item.size}-${activeColorName}`}
                      className="flex gap-3.5 p-3 rounded-xl bg-[#17171e] border border-white/[0.08]"
                    >
                      <button
                        type="button"
                        onClick={() => onViewProduct(item.product)}
                        className="w-16 h-20 rounded-lg overflow-hidden bg-[#1e1e26] shrink-0 cursor-pointer"
                      >
                        <ResilientImage
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-full h-full object-cover object-top"
                        />
                      </button>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <a
                            href={getBrandHomepageUrl(item.product.brand)}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={`${item.product.brand} 공식 홈페이지로 이동`}
                            className="inline-flex items-center gap-1 text-[11px] text-violet-300 hover:text-violet-200 hover:underline font-medium"
                          >
                            <span>{item.product.brand}</span>
                            <ExternalLink className="w-2.5 h-2.5 shrink-0 opacity-75" />
                          </a>
                          <button
                            type="button"
                            onClick={() => onViewProduct(item.product)}
                            className="text-left text-sm font-semibold text-white hover:text-violet-200 truncate w-full cursor-pointer"
                          >
                            {item.product.name}
                          </button>

                          {/* 컬러 + 사이즈 선택 컨트롤 */}
                          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400 mt-1.5">
                            {item.product.colors.length > 1 ? (
                              <label className="inline-flex items-center gap-1.5">
                                <span
                                  className="w-2.5 h-2.5 rounded-full border border-white/30 shrink-0"
                                  style={{ backgroundColor: activeColorHex }}
                                  aria-hidden="true"
                                />
                                <select
                                  aria-label={`${item.product.name} 색상 변경`}
                                  value={activeColorName}
                                  onChange={(e) =>
                                    onChangeBagColor(
                                      item.product.id,
                                      item.size,
                                      activeColorName,
                                      e.target.value,
                                    )
                                  }
                                  className="h-6 px-1.5 rounded bg-[#111115] border border-white/[0.14] text-zinc-200 text-[11px] focus:outline-none focus:border-[#7c3aed] cursor-pointer max-w-[106px]"
                                >
                                  {item.product.colors.map((c) => (
                                    <option key={c.name} value={c.name}>
                                      {c.name}
                                    </option>
                                  ))}
                                </select>
                              </label>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-[11px] text-zinc-300">
                                <span
                                  className="w-2.5 h-2.5 rounded-full border border-white/30 shrink-0"
                                  style={{ backgroundColor: activeColorHex }}
                                  aria-hidden="true"
                                />
                                <span>{activeColorName}</span>
                              </span>
                            )}

                            {item.product.sizes.length > 1 ? (
                              <label className="inline-flex items-center gap-1">
                                <select
                                  aria-label={`${item.product.name} 사이즈 변경`}
                                  value={item.size}
                                  onChange={(e) =>
                                    onChangeBagSize(
                                      item.product.id,
                                      item.size,
                                      activeColorName,
                                      e.target.value,
                                    )
                                  }
                                  className="h-6 px-1.5 rounded bg-[#111115] border border-white/[0.14] text-violet-200 font-semibold tabular-nums text-[11px] focus:outline-none focus:border-[#7c3aed] cursor-pointer"
                                >
                                  {item.product.sizes.map((s) => (
                                    <option key={s} value={s}>
                                      {s}
                                    </option>
                                  ))}
                                </select>
                              </label>
                            ) : (
                              <span className="text-[11px] tabular-nums">{item.size}</span>
                            )}

                            <span aria-hidden="true">·</span>
                            <span className="font-semibold tabular-nums text-zinc-200">
                              {formatKrw(item.product.price * item.quantity)}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between mt-2">
                          <div className="inline-flex items-center border border-white/[0.1] rounded-md bg-[#111115]">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateBagQty(item.product.id, item.size, activeColorName, -1)
                              }
                              aria-label="수량 감소"
                              className="w-7 h-7 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-7 text-center text-xs font-semibold tabular-nums text-white">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateBagQty(item.product.id, item.size, activeColorName, 1)
                              }
                              aria-label="수량 증가"
                              className="w-7 h-7 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              onRemoveBagItem(item.product.id, item.size, activeColorName)
                            }
                            aria-label="상품 삭제"
                            className="text-zinc-500 hover:text-rose-400 p-1.5 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {activeTab === 'saved' && (
            <div className="space-y-3">
              {savedLooks.length === 0 ? (
                <div className="py-12 text-center space-y-2">
                  <Bookmark className="w-8 h-8 text-zinc-600 mx-auto" />
                  <div className="text-sm font-semibold text-zinc-300">
                    저장한 룩북이 없습니다
                  </div>
                  <p className="text-xs text-zinc-500 break-keep">
                    스타일 그리드에서 룩북 상단의 북마크 아이콘을 눌러 스크랩해 보세요.
                  </p>
                </div>
              ) : (
                savedLooks.map((look) => (
                  <div
                    key={look.id}
                    className="flex items-center gap-3.5 p-3 rounded-xl bg-[#17171e] border border-white/[0.08] hover:border-white/[0.18] transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => onInspectSavedLook(look)}
                      className="flex items-center gap-3.5 flex-1 min-w-0 text-left cursor-pointer group/look"
                    >
                      <div className="w-16 h-20 rounded-lg overflow-hidden bg-[#1e1e26] shrink-0">
                        <ResilientImage
                          src={look.image}
                          alt={look.title}
                          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover/look:scale-105"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs text-violet-300 font-medium inline-flex items-center gap-1">
                          <span>
                            {look.gender} · {look.creator}
                          </span>
                          <ArrowUpRight className="w-3 h-3 opacity-75" />
                        </div>
                        <div className="text-sm font-semibold text-white group-hover/look:text-violet-200 transition-colors truncate">
                          {look.title}
                        </div>
                        <div className="text-xs text-zinc-400 mt-0.5 truncate">
                          {look.fit} 핏 · {look.tpo.join(' / ')} · {look.hotspots.length}개 착용
                        </div>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => onUnsaveLook(look.id)}
                      aria-label={`${look.title} 저장 삭제`}
                      className="text-xs text-zinc-400 hover:text-white px-2.5 py-1.5 rounded bg-white/[0.05] hover:bg-white/[0.1] shrink-0 cursor-pointer"
                    >
                      삭제
                    </button>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="space-y-5">
              <div className="p-4 rounded-xl bg-[#17171e] border border-white/[0.08] space-y-3">
                <div className="text-sm font-semibold text-white">AI 핏 파인더 체형 연동</div>
                <p className="text-xs text-zinc-400 leading-relaxed break-keep">
                  성별과 키·몸무게를 설정하면 스타일 그리드, 무드 스튜디오, 랭킹, 사이즈 추천이
                  모두 해당 체형 기준으로 동기화됩니다.
                </p>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  {(['남성', '여성'] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => onGenderChange(g)}
                      className={`h-9 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        gender === g
                          ? 'bg-[#5b21b6] border-[#7c3aed] text-white'
                          : 'bg-[#0b0b0d] border-white/[0.1] text-zinc-300 hover:text-white'
                      }`}
                    >
                      {g === '남성' ? '남성 (MEN)' : '여성 (WOMEN)'}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <label className="flex flex-col gap-1">
                    <span className="text-[11px] text-zinc-400">키 (cm)</span>
                    <input
                      type="number"
                      min={145}
                      max={205}
                      placeholder={gender === '여성' ? '164' : '176'}
                      value={heightCm}
                      onChange={(e) =>
                        onHeightChange(e.target.value === '' ? '' : Number(e.target.value))
                      }
                      className="h-10 px-3 text-sm tabular-nums bg-[#0b0b0d] text-white border border-white/[0.1] rounded-lg focus:outline-none focus:border-[#5b21b6]"
                    />
                  </label>

                  <label className="flex flex-col gap-1">
                    <span className="text-[11px] text-zinc-400">몸무게 (kg)</span>
                    <input
                      type="number"
                      min={40}
                      max={120}
                      placeholder={gender === '여성' ? '52' : '70'}
                      value={weightKg}
                      onChange={(e) =>
                        onWeightChange(e.target.value === '' ? '' : Number(e.target.value))
                      }
                      className="h-10 px-3 text-sm tabular-nums bg-[#0b0b0d] text-white border border-white/[0.1] rounded-lg focus:outline-none focus:border-[#5b21b6]"
                    />
                  </label>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 결제 푸터 */}
        {activeTab === 'bag' && (
          <div className="p-6 border-t border-white/[0.08] bg-[#15151b] space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-400">총 주문 예상 금액</span>
              <span className="text-lg font-bold tabular-nums text-white">
                {formatKrw(bagSubtotal)}
              </span>
            </div>
            <button
              type="button"
              disabled={personalBag.length === 0 || Boolean(personalOrderConfirmed)}
              onClick={onCheckoutPersonalBag}
              className="w-full h-11 px-5 rounded-lg bg-[#5b21b6] hover:bg-[#6d28d9] disabled:opacity-45 disabled:cursor-not-allowed text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {personalOrderConfirmed ? '주문 완료됨' : '바로 주문하기'}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
