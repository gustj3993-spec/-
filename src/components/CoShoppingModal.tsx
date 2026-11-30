import { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Minus,
  Plus,
  Send,
  ShoppingBag,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import {
  ChatMessage,
  formatKrw,
  getBrandHomepageUrl,
  JointCartItem,
  ProductItem,
  ROOM_PARTICIPANTS,
} from '../data/fashionData';
import { ResilientImage } from './ResilientImage';

interface CoShoppingModalProps {
  isOpen: boolean;
  onClose: () => void;
  roomCode: string;
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  jointCart: JointCartItem[];
  onUpdateQuantity: (
    productId: string,
    size: string,
    colorName: string | undefined,
    delta: number,
  ) => void;
  onChangeSize: (
    productId: string,
    oldSize: string,
    colorName: string | undefined,
    newSize: string,
  ) => void;
  onChangeColor: (
    productId: string,
    size: string,
    oldColorName: string | undefined,
    newColorName: string,
  ) => void;
  onRemoveItem: (productId: string, size: string, colorName: string | undefined) => void;
  onViewProduct: (product: ProductItem) => void;
  onCheckoutJointCart: () => void;
  jointOrderConfirmed: string | null;
}

export function CoShoppingModal({
  isOpen,
  onClose,
  roomCode,
  messages,
  onSendMessage,
  jointCart,
  onUpdateQuantity,
  onChangeSize,
  onChangeColor,
  onRemoveItem,
  onViewProduct,
  onCheckoutJointCart,
  jointOrderConfirmed,
}: CoShoppingModalProps) {
  const [draft, setDraft] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, messages.length]);

  if (!isOpen) return null;

  const subtotal = jointCart.reduce(
    (sum, entry) => sum + entry.product.price * entry.quantity,
    0,
  );
  const perPerson = Math.round(subtotal / ROOM_PARTICIPANTS.length);
  const totalItems = jointCart.reduce((sum, entry) => sum + entry.quantity, 0);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(roomCode);
    } catch {
      // 클립보드 권한 제한 시 무시
    }
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 1800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    onSendMessage(trimmed);
    setDraft('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="co-shopping-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl max-h-[90vh] bg-[#111115] border border-white/[0.12] rounded-2xl overflow-hidden flex flex-col shadow-2xl"
      >
        {/* 룸 헤더 */}
        <div className="px-5 sm:px-6 py-4 border-b border-white/[0.08] bg-[#15151b] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#5b21b6]/30 border border-[#7c3aed]/50 flex items-center justify-center text-violet-200">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <h2
                id="co-shopping-title"
                className="font-display text-base sm:text-lg font-bold text-white"
              >
                투게더 라이브 코쇼핑 룸
              </h2>
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                <span>친구 {ROOM_PARTICIPANTS.length}명 접속 중</span>
                <span aria-hidden="true">·</span>
                <span>{ROOM_PARTICIPANTS.map((p) => p.name).join(', ')}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0b0b0d] border border-white/[0.1]">
              <span className="text-[11px] text-zinc-400">참여 코드</span>
              <span className="font-mono text-xs font-semibold text-violet-300 tracking-wider">
                {roomCode}
              </span>
              <button
                type="button"
                onClick={handleCopyCode}
                aria-label="참여 코드 복사"
                className="text-zinc-300 hover:text-white inline-flex items-center gap-1 text-xs cursor-pointer pl-1"
              >
                {copiedCode ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400 text-[11px]">복사됨</span>
                  </>
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="코쇼핑 창 닫기"
              className="w-9 h-9 rounded-lg border border-white/[0.1] bg-[#1a1a22] hover:bg-[#23232e] text-zinc-300 hover:text-white inline-flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 2단 레이아웃: 실시간 채팅 + 공동 장바구니 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 min-h-0 overflow-y-auto lg:overflow-hidden">
          {/* 왼쪽: 실시간 친구 채팅 */}
          <div className="lg:col-span-6 flex flex-col border-b lg:border-b-0 lg:border-r border-white/[0.08] min-h-[320px] lg:min-h-0">
            <div className="px-5 py-3 border-b border-white/[0.06] flex items-center justify-between text-xs text-zinc-400">
              <span className="font-semibold text-zinc-200">실시간 스타일링 채팅</span>
              <span>실시간 핏 피드백</span>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${msg.isSelf ? 'flex-row-reverse text-right' : ''}`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center text-xs font-mono font-semibold border ${
                      msg.isSelf
                        ? 'bg-[#5b21b6] border-[#7c3aed] text-white'
                        : 'bg-[#1a1a22] border-white/[0.1] text-zinc-200'
                    }`}
                  >
                    {msg.initials}
                  </div>

                  <div className={`max-w-[82%] space-y-1.5 ${msg.isSelf ? 'items-end' : ''}`}>
                    <div
                      className={`flex items-center gap-2 text-[11px] text-zinc-400 ${
                        msg.isSelf ? 'justify-end' : ''
                      }`}
                    >
                      <span className="font-medium text-zinc-300">{msg.sender}</span>
                      <span className="font-mono tabular-nums">{msg.timestamp}</span>
                    </div>

                    <div
                      className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm leading-relaxed border ${
                        msg.isSelf
                          ? 'bg-[#5b21b6]/30 border-[#7c3aed]/50 text-white'
                          : 'bg-[#17171e] border-white/[0.08] text-zinc-200'
                      }`}
                    >
                      {msg.text}
                    </div>

                    {msg.sharedProduct && (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onViewProduct(msg.sharedProduct!);
                        }}
                        className="mt-1 flex items-center gap-2.5 p-2 rounded-lg bg-[#16161d] border border-white/[0.1] hover:border-[#7c3aed] text-left transition-colors cursor-pointer"
                      >
                        <div className="w-10 h-12 rounded overflow-hidden shrink-0 bg-[#1e1e26]">
                          <ResilientImage
                            src={msg.sharedProduct.image}
                            alt={msg.sharedProduct.name}
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[10px] text-violet-300">
                            {msg.sharedProduct.brand}
                          </div>
                          <div className="text-xs font-semibold text-white truncate">
                            {msg.sharedProduct.name}
                          </div>
                          <div className="font-mono text-xs text-zinc-300 tabular-nums">
                            {formatKrw(msg.sharedProduct.price)}
                          </div>
                        </div>
                      </button>
                    )}
                  </div>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            {/* 빠른 답장 + 메시지 입력창 */}
            <div className="p-4 border-t border-white/[0.08] bg-[#131318] space-y-2.5">
              <div className="flex flex-wrap gap-1.5">
                {['M 사이즈 딱 좋아 보여', '배송비 같이 나누자', 'Look B도 확인해봐'].map(
                  (quick) => (
                    <button
                      key={quick}
                      type="button"
                      onClick={() => onSendMessage(quick)}
                      className="h-7 px-2.5 rounded-md text-[11px] font-medium text-zinc-300 hover:text-white bg-white/[0.05] hover:bg-white/[0.11] border border-white/[0.08] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {quick}
                    </button>
                  ),
                )}
              </div>

              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="민지, 태오에게 메시지 보내기..."
                  aria-label="코쇼핑 룸 메시지 입력"
                  className="flex-1 h-10 px-3.5 text-sm bg-[#0b0b0d] text-white placeholder:text-zinc-500 border border-white/[0.1] rounded-lg focus:outline-none focus:border-[#5b21b6]"
                />
                <button
                  type="submit"
                  className="h-10 px-4 rounded-lg bg-[#5b21b6] hover:bg-[#6d28d9] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>전송</span>
                </button>
              </form>
            </div>
          </div>

          {/* 오른쪽: 공동 장바구니 */}
          <div className="lg:col-span-6 flex flex-col min-h-[320px] lg:min-h-0 bg-[#121216]">
            <div className="px-5 py-3 border-b border-white/[0.06] flex items-center justify-between text-xs">
              <span className="font-semibold text-zinc-200">
                공동 장바구니 ({totalItems}개 상품)
              </span>
              <span className="text-violet-300 font-medium">합배송 무료 특급배송 적용</span>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {jointOrderConfirmed ? (
                <div className="bg-[#17171e] border border-[#7c3aed]/50 rounded-xl p-6 text-center space-y-3">
                  <div className="w-10 h-10 rounded-full bg-[#5b21b6] text-white mx-auto flex items-center justify-center">
                    <Check className="w-5 h-5" />
                  </div>
                  <div className="font-display text-lg font-bold text-white">
                    {jointOrderConfirmed}
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-300">
                    민지, 태오에게 분할 결제 링크가 전송되었으며 서울 물류센터에서 합포장 출고를
                    준비 중입니다.
                  </p>
                </div>
              ) : jointCart.length === 0 ? (
                <div className="py-12 text-center space-y-2">
                  <ShoppingBag className="w-8 h-8 text-zinc-600 mx-auto" />
                  <div className="text-sm font-semibold text-zinc-300">
                    공동 장바구니가 비어 있습니다
                  </div>
                  <p className="text-xs text-zinc-500">
                    스타일 그리드의 + 태그나 쇼핑 랭킹에서 &ldquo;함께담기&rdquo;를 눌러 상품을
                    추가해 보세요.
                  </p>
                </div>
              ) : (
                jointCart.map((entry) => {
                  const activeColorName =
                    entry.colorName || entry.product.colors[0]?.name || '기본 컬러';
                  const activeColorHex =
                    entry.colorHex ||
                    entry.product.colors.find((c) => c.name === activeColorName)?.hex ||
                    entry.product.colors[0]?.hex ||
                    '#18181b';

                  return (
                    <div
                      key={`${entry.product.id}-${entry.size}-${activeColorName}`}
                      className="flex gap-3.5 p-3 rounded-xl bg-[#17171e] border border-white/[0.08]"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onViewProduct(entry.product);
                        }}
                        className="w-16 h-20 rounded-lg overflow-hidden bg-[#1e1e26] shrink-0 cursor-pointer"
                      >
                        <ResilientImage
                          src={entry.product.image}
                          alt={entry.product.name}
                          className="w-full h-full object-cover object-top"
                        />
                      </button>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-2 text-[11px]">
                            <a
                              href={getBrandHomepageUrl(entry.product.brand)}
                              target="_blank"
                              rel="noopener noreferrer"
                              title={`${entry.product.brand} 공식 홈페이지로 이동`}
                              className="inline-flex items-center gap-1 font-medium text-violet-300 hover:text-violet-200 hover:underline min-w-0"
                            >
                              <span className="truncate">{entry.product.brand}</span>
                              <ExternalLink className="w-2.5 h-2.5 shrink-0 opacity-75" />
                            </a>
                            <span className="text-zinc-400 shrink-0">
                              {entry.addedBy}님이 담음
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onViewProduct(entry.product);
                            }}
                            className="text-left text-sm font-semibold text-white hover:text-violet-200 truncate mt-0.5 w-full cursor-pointer"
                          >
                            {entry.product.name}
                          </button>

                          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400 mt-1.5">
                            {entry.product.colors.length > 1 ? (
                              <label className="inline-flex items-center gap-1.5">
                                <span
                                  className="w-2.5 h-2.5 rounded-full border border-white/30 shrink-0"
                                  style={{ backgroundColor: activeColorHex }}
                                  aria-hidden="true"
                                />
                                <select
                                  aria-label={`${entry.product.name} 색상 변경`}
                                  value={activeColorName}
                                  onChange={(e) =>
                                    onChangeColor(
                                      entry.product.id,
                                      entry.size,
                                      activeColorName,
                                      e.target.value,
                                    )
                                  }
                                  className="h-6 px-1.5 rounded bg-[#111115] border border-white/[0.14] text-zinc-200 text-[11px] focus:outline-none focus:border-[#7c3aed] cursor-pointer max-w-[106px]"
                                >
                                  {entry.product.colors.map((c) => (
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

                            {entry.product.sizes.length > 1 ? (
                              <label className="inline-flex items-center gap-1">
                                <select
                                  aria-label={`${entry.product.name} 사이즈 변경`}
                                  value={entry.size}
                                  onChange={(e) =>
                                    onChangeSize(
                                      entry.product.id,
                                      entry.size,
                                      activeColorName,
                                      e.target.value,
                                    )
                                  }
                                  className="h-6 px-1.5 rounded bg-[#111115] border border-white/[0.14] text-violet-200 font-semibold tabular-nums text-[11px] focus:outline-none focus:border-[#7c3aed] cursor-pointer"
                                >
                                  {entry.product.sizes.map((s) => (
                                    <option key={s} value={s}>
                                      {s}
                                    </option>
                                  ))}
                                </select>
                              </label>
                            ) : (
                              <span className="text-[11px] tabular-nums">{entry.size}</span>
                            )}

                            <span aria-hidden="true">·</span>
                            <span className="font-semibold tabular-nums text-zinc-200">
                              {formatKrw(entry.product.price * entry.quantity)}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between mt-2">
                          <div className="inline-flex items-center border border-white/[0.1] rounded-md bg-[#111115]">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(entry.product.id, entry.size, activeColorName, -1)
                              }
                              aria-label={`${entry.product.name} 수량 감소`}
                              className="w-7 h-7 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-7 text-center text-xs font-semibold tabular-nums text-white">
                              {entry.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(entry.product.id, entry.size, activeColorName, 1)
                              }
                              aria-label={`${entry.product.name} 수량 증가`}
                              className="w-7 h-7 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              onRemoveItem(entry.product.id, entry.size, activeColorName)
                            }
                            aria-label={`${entry.product.name} 삭제`}
                            className="text-zinc-500 hover:text-rose-400 p-1.5 rounded transition-colors cursor-pointer"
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

            {/* 공동 장바구니 결제 요약 */}
            <div className="p-5 border-t border-white/[0.08] bg-[#15151b] space-y-3">
              <div className="space-y-1.5 text-xs sm:text-sm">
                <div className="flex items-center justify-between text-zinc-400">
                  <span>1/N 예상 정산 ({ROOM_PARTICIPANTS.length}명)</span>
                  <span className="font-semibold tabular-nums text-zinc-200">
                    1인당 {formatKrw(perPerson)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-base font-bold text-white">
                  <span>공동 결제 합계</span>
                  <span className="tabular-nums">{formatKrw(subtotal)}</span>
                </div>
              </div>

              <button
                type="button"
                disabled={jointCart.length === 0 || Boolean(jointOrderConfirmed)}
                onClick={onCheckoutJointCart}
                className="w-full h-11 px-5 rounded-lg bg-[#5b21b6] hover:bg-[#6d28d9] disabled:opacity-45 disabled:cursor-not-allowed text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {jointOrderConfirmed ? '공동 주문 완료됨' : '함께 분할 결제하기'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
