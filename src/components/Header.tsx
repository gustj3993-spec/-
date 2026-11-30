import { Search, ShoppingBag, Users, X, Menu } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  jointCartCount: number;
  personalBagCount: number;
  onOpenCoShopping: () => void;
  onOpenMyPage: () => void;
}

export function Header({
  searchQuery,
  onSearchChange,
  jointCartCount,
  personalBagCount,
  onOpenCoShopping,
  onOpenMyPage,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0b0b0d]/90 backdrop-blur-md border-b border-white/[0.08]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* 브랜드 로고 */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-display text-base sm:text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b21b6] rounded-sm"
        >
          MUSINSA RELOADED
        </a>

        {/* 주요 메뉴 */}
        <nav
          aria-label="주요 내비게이션"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-400"
        >
          <button
            type="button"
            onClick={() => scrollToSection('style-feed')}
            className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer py-1 border-b border-transparent hover:border-zinc-500 focus-visible:outline-none focus-visible:text-white"
          >
            스타일 피드
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('mood-studio')}
            className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer py-1 border-b border-transparent hover:border-zinc-500 focus-visible:outline-none focus-visible:text-white"
          >
            무드 조합
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('snap-review')}
            className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer py-1 border-b border-transparent hover:border-zinc-500 focus-visible:outline-none focus-visible:text-white"
          >
            스냅 리뷰
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('shop-ranking')}
            className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer py-1 border-b border-transparent hover:border-zinc-500 focus-visible:outline-none focus-visible:text-white"
          >
            쇼핑 랭킹
          </button>
          <button
            type="button"
            onClick={onOpenCoShopping}
            className="inline-flex items-center gap-2 text-zinc-200 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer py-1 border-b border-transparent hover:border-[#7c3aed] focus-visible:outline-none focus-visible:text-white"
          >
            <Users className="w-4 h-4 text-violet-400" strokeWidth={1.8} />
            <span>투게더</span>
            <span className="font-mono text-xs tabular-nums px-1.5 py-0.5 rounded bg-[#5b21b6]/30 text-violet-200 border border-[#5b21b6]/50">
              {jointCartCount}
            </span>
          </button>
        </nav>

        {/* 검색창 + 마이페이지 */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:flex items-center relative w-48 lg:w-64">
            <Search
              className="w-4 h-4 text-zinc-500 absolute left-3 pointer-events-none"
              strokeWidth={1.8}
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="브랜드, 핏, TPO 검색..."
              aria-label="브랜드, 핏, TPO 검색"
              className="w-full h-9 pl-9 pr-8 text-xs sm:text-sm bg-[#131317] text-zinc-100 placeholder:text-zinc-500 border border-white/[0.09] rounded-lg focus:outline-none focus:border-[#5b21b6] focus:ring-1 focus:ring-[#5b21b6] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="검색어 지우기"
                className="absolute right-2.5 text-zinc-400 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenMyPage}
            className="inline-flex items-center gap-2 h-9 px-4 text-xs sm:text-sm font-semibold text-white bg-[#5b21b6] hover:bg-[#6d28d9] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            <ShoppingBag className="w-4 h-4" strokeWidth={1.8} />
            <span>마이페이지</span>
            {personalBagCount > 0 && (
              <span className="font-mono text-xs tabular-nums text-violet-100">
                ({personalBagCount})
              </span>
            )}
          </button>

          {/* 모바일 메뉴 토글 */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/[0.1] text-zinc-300 hover:text-white hover:bg-[#16161b] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* 모바일 드롭다운 메뉴 */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/[0.08] bg-[#0f0f13] px-4 py-4 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-2.5 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="브랜드, 핏, TPO 검색..."
              aria-label="브랜드, 핏, TPO 검색"
              className="w-full h-9 pl-9 pr-8 text-sm bg-[#16161b] text-zinc-100 placeholder:text-zinc-500 border border-white/[0.09] rounded-lg focus:outline-none focus:border-[#5b21b6]"
            />
          </div>
          <div className="flex items-center gap-4 pt-1">
            <button
              type="button"
              onClick={() => scrollToSection('style-feed')}
              className="text-sm font-medium text-zinc-300 hover:text-white py-2"
            >
              스타일 피드
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('mood-studio')}
              className="text-sm font-medium text-zinc-300 hover:text-white py-2"
            >
              무드 조합
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('snap-review')}
              className="text-sm font-medium text-zinc-300 hover:text-white py-2"
            >
              스냅 리뷰
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('shop-ranking')}
              className="text-sm font-medium text-zinc-300 hover:text-white py-2"
            >
              쇼핑 랭킹
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCoShopping();
              }}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-300 hover:text-white py-2"
            >
              <span>투게더</span>
              <span className="font-mono text-xs tabular-nums">({jointCartCount})</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
