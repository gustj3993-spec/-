import { useEffect, useState } from 'react';
import { Check, ShoppingBag, Users } from 'lucide-react';
import {
  formatKrw,
  GenderCategory,
  ProductItem,
  VOTE_BATTLES,
} from '../data/fashionData';
import { ResilientImage } from './ResilientImage';

interface LiveVotingCardProps {
  gender: GenderCategory;
  userVote: 'A' | 'B' | null;
  onVote: (choice: 'A' | 'B') => void;
  onViewProduct: (product: ProductItem) => void;
  onAddToJointCart: (product: ProductItem, size: string) => void;
}

export function LiveVotingCard({
  gender,
  userVote,
  onVote,
  onViewProduct,
  onAddToJointCart,
}: LiveVotingCardProps) {
  const battle = VOTE_BATTLES[gender];
  const [selectedSizes, setSelectedSizes] = useState<Record<'A' | 'B', string>>({
    A: battle.lookA.product.sizes.includes('M') ? 'M' : battle.lookA.product.sizes[0],
    B: battle.lookB.product.sizes.includes('M') ? 'M' : battle.lookB.product.sizes[0],
  });

  useEffect(() => {
    setSelectedSizes({
      A: battle.lookA.product.sizes.includes('M') ? 'M' : battle.lookA.product.sizes[0],
      B: battle.lookB.product.sizes.includes('M') ? 'M' : battle.lookB.product.sizes[0],
    });
  }, [gender, battle.lookA.product.sizes, battle.lookB.product.sizes]);

  const votesA = battle.lookA.initialVotes + (userVote === 'A' ? 1 : 0);
  const votesB = battle.lookB.initialVotes + (userVote === 'B' ? 1 : 0);
  const totalVotes = votesA + votesB;

  const pctA = Math.round((votesA / totalVotes) * 100);
  const pctB = 100 - pctA;

  return (
    <article className="bg-[#121216] border border-white/[0.09] rounded-xl p-5 sm:p-6 flex flex-col justify-between h-full">
      {/* 상단 헤더 */}
      <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-violet-300 font-medium">
            <span>{gender} 커뮤니티 실시간 스타일 투표</span>
            <span aria-hidden="true" className="text-zinc-600">
              ·
            </span>
            <span className="tabular-nums text-zinc-400">
              {totalVotes.toLocaleString('ko-KR')}표 참여
            </span>
          </div>
          <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-snug text-balance break-keep">
            {battle.title}
          </h3>
        </div>
        <span className="text-xs text-zinc-400 font-medium whitespace-nowrap">
          {userVote ? `${userVote} 룩 선택 완료` : '원하는 코디를 선택하세요'}
        </span>
      </div>

      {/* A vs B 아웃핏 비교 */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 flex-1">
        {[battle.lookA, battle.lookB].map((option) => {
          const isSelected = userVote === option.id;
          const pct = option.id === 'A' ? pctA : pctB;
          const voteCount = option.id === 'A' ? votesA : votesB;
          const currentSize = selectedSizes[option.id] ?? option.product.sizes[0];

          return (
            <div
              key={option.id}
              className={`group flex flex-col rounded-lg border transition-colors duration-150 overflow-hidden bg-[#17171d] ${
                isSelected
                  ? 'border-[#7c3aed] ring-1 ring-[#5b21b6]'
                  : 'border-white/[0.08] hover:border-white/[0.18]'
              }`}
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#1b1b22]">
                <ResilientImage
                  src={option.image}
                  alt={option.title}
                  titleFallback={option.title}
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0b0b0d]/95 via-[#0b0b0d]/50 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between gap-2">
                  <span className="font-display text-sm font-bold text-white">
                    {option.label}
                  </span>
                  <span className="text-sm font-semibold tabular-nums text-violet-200">
                    {pct}%
                  </span>
                </div>
              </div>

              <div className="p-3 sm:p-3.5 flex flex-col justify-between flex-1 gap-3">
                <div>
                  <div className="text-[11px] tracking-wide text-zinc-400 font-medium truncate">
                    {option.subtitle}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-zinc-100 mt-0.5 line-clamp-2 break-keep">
                    {option.title}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="h-1.5 w-full bg-white/[0.07] rounded-full overflow-hidden">
                    <div
                      className={`h-full origin-left rounded-full transition-transform duration-500 ease-out ${
                        isSelected ? 'bg-[#7c3aed]' : 'bg-zinc-400/70'
                      }`}
                      style={{ transform: `scaleX(${pct / 100})` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-zinc-400 tabular-nums">
                    <span>{voteCount.toLocaleString('ko-KR')}표</span>
                    <span>{formatKrw(option.product.price)}</span>
                  </div>
                </div>

                {/* 사이즈 선택 */}
                <div className="flex flex-wrap items-center gap-1">
                  {option.product.sizes.map((size) => {
                    const active = currentSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() =>
                          setSelectedSizes((prev) => ({ ...prev, [option.id]: size }))
                        }
                        className={`h-6 px-2 rounded text-[11px] font-semibold tabular-nums border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#5b21b6] border-[#7c3aed] text-white'
                            : 'bg-[#121216] border-white/[0.09] text-zinc-400 hover:text-white'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-col gap-1.5 pt-0.5">
                  <button
                    type="button"
                    onClick={() => onVote(option.id)}
                    className={`w-full h-9 px-3 rounded-md text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                      isSelected
                        ? 'bg-[#5b21b6] text-white'
                        : 'bg-[#212129] text-zinc-200 hover:bg-[#2a2a35] hover:text-white'
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5" strokeWidth={2.5} />}
                    <span>{isSelected ? `${option.label} 선택됨` : `${option.label} 투표`}</span>
                  </button>

                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => onViewProduct(option.product)}
                      className="h-8 px-2 rounded text-[11px] font-medium text-zinc-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.09] inline-flex items-center justify-center gap-1 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <ShoppingBag className="w-3 h-3" />
                      <span>상세보기</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onAddToJointCart(option.product, currentSize)}
                      className="h-8 px-2 rounded text-[11px] font-medium text-violet-300 hover:text-white bg-[#5b21b6]/15 hover:bg-[#5b21b6]/40 inline-flex items-center justify-center gap-1 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Users className="w-3 h-3" />
                      <span>{currentSize} 함께담기</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </article>
  );
}
