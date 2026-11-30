import { ArrowDownRight, Users } from 'lucide-react';
import { GenderCategory, HERO_IMAGE } from '../data/fashionData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  gender: GenderCategory;
  onSelectGenderAndExplore: (gender: GenderCategory) => void;
  onExploreGrid: () => void;
  onStartCoShopping: () => void;
  activeFriendsCount: number;
}

export function HeroSection({
  gender,
  onSelectGenderAndExplore,
  onExploreGrid,
  onStartCoShopping,
  activeFriendsCount,
}: HeroSectionProps) {
  return (
    <section id="top" className="relative w-full border-b border-white/[0.08] overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="relative rounded-2xl overflow-hidden border border-white/[0.09] bg-[#121216] min-h-[440px] lg:min-h-[540px] flex items-end">
          <ResilientImage
            src={HERO_IMAGE}
            alt="서울 콘크리트 테라스에서 차콜 오버코트와 인디고 니트웨어를 착장한 남녀 에디토리얼 패션 화보"
            titleFallback="MUSINSA RELOADED — 서울 어텀/윈터 에디토리얼"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0b0b0d] via-[#0b0b0d]/65 to-[#0b0b0d]/25"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0b0b0d]/90 via-[#0b0b0d]/45 to-transparent"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full p-6 sm:p-10 lg:p-14 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-zinc-300 font-medium tracking-wide">
                <span className="text-violet-300">서울 에디토리얼 드롭</span>
                <span aria-hidden="true" className="text-zinc-600">
                  ·
                </span>
                <span>남성 · 여성 분리 큐레이션</span>
                <span aria-hidden="true" className="text-zinc-600">
                  ·
                </span>
                <span className="tabular-nums">공동룸 RELOAD-804 ({activeFriendsCount}명 참여 중)</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08] text-balance">
                함께 고르는 다음 시즌 핏
              </h1>

              <p className="text-sm sm:text-base text-zinc-300 max-w-xl leading-relaxed">
                남성과 여성 라인을 분리한 체형 맞춤 룩북, 크롭부터 오버핏까지 AI 사이즈 추천,
                실시간 A/B 스타일 투표와 공동 장바구니를 한 화면에서 경험하세요.
              </p>

              {/* 빠른 성별 진입 + 듀얼 CTA */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <div className="inline-flex items-center p-1 rounded-lg bg-[#0b0b0d]/85 border border-white/[0.15] backdrop-blur-sm">
                  {(['남성', '여성'] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => onSelectGenderAndExplore(g)}
                      className={`h-9 px-4 rounded-md text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        gender === g
                          ? 'bg-[#5b21b6] text-white'
                          : 'text-zinc-300 hover:text-white'
                      }`}
                    >
                      {g === '남성' ? '남성 (MEN)' : '여성 (WOMEN)'}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={onExploreGrid}
                  className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-semibold text-white bg-[#5b21b6] hover:bg-[#6d28d9] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                >
                  <span>{gender} 스타일 그리드 보기</span>
                  <ArrowDownRight className="w-4 h-4" strokeWidth={2} />
                </button>

                <button
                  type="button"
                  onClick={onStartCoShopping}
                  className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-semibold text-zinc-100 bg-[#141419]/85 hover:bg-[#1c1c24] border border-white/[0.16] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                >
                  <Users className="w-4 h-4 text-violet-300" strokeWidth={1.8} />
                  <span>라이브 코쇼핑 시작</span>
                </button>
              </div>
            </div>

            <div className="hidden lg:flex items-center gap-8 border-t lg:border-t-0 lg:border-l border-white/[0.12] lg:pl-8 pt-4 lg:pt-0 text-xs text-zinc-300 shrink-0">
              <div>
                <div className="text-zinc-400 mb-1">큐레이션 브랜드</div>
                <div className="font-mono text-base font-medium text-white tabular-nums">140+</div>
              </div>
              <div>
                <div className="text-zinc-400 mb-1">남녀 실시간 투표</div>
                <div className="font-mono text-base font-medium text-white tabular-nums">5,700</div>
              </div>
              <div>
                <div className="text-zinc-400 mb-1">체형 핏 매칭 오차</div>
                <div className="font-mono text-base font-medium text-violet-300 tabular-nums">±2 cm</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
