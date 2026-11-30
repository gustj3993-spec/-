/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { BentoStyleGrid } from './components/BentoStyleGrid';
import { BrandTierSection } from './components/BrandTierSection';
import { CoShoppingModal } from './components/CoShoppingModal';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MoodStylingSection } from './components/MoodStylingSection';
import { MyPageDrawer } from './components/MyPageDrawer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ShoppingRankingSection } from './components/ShoppingRankingSection';
import { SnapReviewSection } from './components/SnapReviewSection';
import {
  ChatMessage,
  FitGoal,
  FitSilhouette,
  GenderCategory,
  INITIAL_CHAT_MESSAGES,
  INITIAL_JOINT_CART,
  INITIAL_SNAP_REVIEWS,
  JointCartItem,
  LookbookCard,
  PersonalCartItem,
  PriceTier,
  PRODUCTS,
  ProductColorVariant,
  ProductItem,
  ROOM_PARTICIPANTS,
  SnapReview,
  TpoCategory,
} from './data/fashionData';

const STORAGE_PREFIX = 'musinsa_reloaded_v1_';

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${key}`);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(value));
  } catch {
    // 스토리지 용량 제한 등 무시
  }
}

const PRODUCT_BY_ID: Record<string, ProductItem> = Object.fromEntries(
  Object.values(PRODUCTS).map((item) => [item.id, item]),
);

const INITIAL_SNAP_BY_ID: Record<string, SnapReview> = Object.fromEntries(
  INITIAL_SNAP_REVIEWS.map((snap) => [snap.id, snap]),
);

function hydrateSnapReviews(stored: SnapReview[]): SnapReview[] {
  const hydrated = stored.map((snap) => {
    const builtIn = INITIAL_SNAP_BY_ID[snap.id];
    if (builtIn) {
      return {
        ...builtIn,
        helpfulCount: snap.helpfulCount ?? builtIn.helpfulCount,
      };
    }
    return {
      ...snap,
      product: PRODUCT_BY_ID[snap.product?.id] ?? snap.product,
    };
  });

  const existingIds = new Set(hydrated.map((snap) => snap.id));
  const missingBuiltIns = INITIAL_SNAP_REVIEWS.filter((snap) => !existingIds.has(snap.id));
  return [...hydrated, ...missingBuiltIns];
}

function hydrateCartProducts<T extends { product: ProductItem }>(stored: T[]): T[] {
  return stored.map((entry) => ({
    ...entry,
    product: PRODUCT_BY_ID[entry.product?.id] ?? entry.product,
  }));
}

function resolveColorName(product: ProductItem, colorName?: string): string {
  return colorName || product.colors[0]?.name || '기본 컬러';
}

function resolveColorHex(product: ProductItem, colorName?: string): string {
  const matched = product.colors.find((c) => c.name === colorName);
  return matched?.hex || product.colors[0]?.hex || '#18181b';
}

function isSameCartLine(
  entry: { product: ProductItem; size: string; colorName?: string },
  productId: string,
  size: string,
  colorName?: string,
): boolean {
  const entryColor = resolveColorName(entry.product, entry.colorName);
  const targetColor = resolveColorName(entry.product, colorName);
  return entry.product.id === productId && entry.size === size && entryColor === targetColor;
}

export default function App() {
  const [gender, setGender] = useState<GenderCategory>(() =>
    readStorage<GenderCategory>('gender', '남성'),
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [heightCm, setHeightCm] = useState<number | ''>(() =>
    readStorage<number | ''>('heightCm', ''),
  );
  const [weightKg, setWeightKg] = useState<number | ''>(() =>
    readStorage<number | ''>('weightKg', ''),
  );
  const [fitFilter, setFitFilter] = useState<FitSilhouette>(() =>
    readStorage<FitSilhouette>('fitFilter', '전체'),
  );
  const [preferredFitGoal, setPreferredFitGoal] = useState<FitGoal>(() =>
    readStorage<FitGoal>('preferredFitGoal', '스탠다드'),
  );
  const [selectedRankingCategory, setSelectedRankingCategory] = useState<TpoCategory>('전체');
  const [selectedPriceTier, setSelectedPriceTier] = useState<PriceTier>('전체');

  const [likedLookIds, setLikedLookIds] = useState<string[]>(() =>
    readStorage<string[]>('likedLookIds', ['look-mens-minimal', 'look-minimal-blazer']),
  );
  const [savedLookIds, setSavedLookIds] = useState<string[]>(() =>
    readStorage<string[]>('savedLookIds', ['look-mens-street', 'look-gorp-street']),
  );
  const [votesByGender, setVotesByGender] = useState<Record<GenderCategory, 'A' | 'B' | null>>(() =>
    readStorage<Record<GenderCategory, 'A' | 'B' | null>>('votesByGender', {
      남성: null,
      여성: null,
    }),
  );

  const [snapReviews, setSnapReviews] = useState<SnapReview[]>(() =>
    hydrateSnapReviews(readStorage<SnapReview[]>('snapReviews', INITIAL_SNAP_REVIEWS)),
  );
  const [helpfulSnapIds, setHelpfulSnapIds] = useState<string[]>(() =>
    readStorage<string[]>('helpfulSnapIds', ['snap-m1']),
  );

  const [personalBag, setPersonalBag] = useState<PersonalCartItem[]>(() =>
    hydrateCartProducts(readStorage<PersonalCartItem[]>('personalBag', [])),
  );
  const [jointCart, setJointCart] = useState<JointCartItem[]>(() =>
    hydrateCartProducts(readStorage<JointCartItem[]>('jointCart', INITIAL_JOINT_CART)),
  );
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() =>
    readStorage<ChatMessage[]>('chatMessages', INITIAL_CHAT_MESSAGES).map((msg) =>
      msg.sharedProduct
        ? { ...msg, sharedProduct: PRODUCT_BY_ID[msg.sharedProduct.id] ?? msg.sharedProduct }
        : msg,
    ),
  );

  const [coShoppingOpen, setCoShoppingOpen] = useState(false);
  const [myPageOpen, setMyPageOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);

  const [jointOrderConfirmed, setJointOrderConfirmed] = useState<string | null>(null);
  const [personalOrderConfirmed, setPersonalOrderConfirmed] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => writeStorage('gender', gender), [gender]);
  useEffect(() => writeStorage('heightCm', heightCm), [heightCm]);
  useEffect(() => writeStorage('weightKg', weightKg), [weightKg]);
  useEffect(() => writeStorage('fitFilter', fitFilter), [fitFilter]);
  useEffect(() => writeStorage('preferredFitGoal', preferredFitGoal), [preferredFitGoal]);
  useEffect(() => writeStorage('likedLookIds', likedLookIds), [likedLookIds]);
  useEffect(() => writeStorage('savedLookIds', savedLookIds), [savedLookIds]);
  useEffect(() => writeStorage('votesByGender', votesByGender), [votesByGender]);
  useEffect(() => writeStorage('snapReviews', snapReviews), [snapReviews]);
  useEffect(() => writeStorage('helpfulSnapIds', helpfulSnapIds), [helpfulSnapIds]);
  useEffect(() => writeStorage('personalBag', personalBag), [personalBag]);
  useEffect(() => writeStorage('jointCart', jointCart), [jointCart]);
  useEffect(() => writeStorage('chatMessages', chatMessages), [chatMessages]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2200);
  };

  const handleGenderChange = (nextGender: GenderCategory) => {
    setGender(nextGender);
    showToast(
      nextGender === '남성'
        ? '남성 (MEN) 컬렉션으로 전환했습니다'
        : '여성 (WOMEN) 컬렉션으로 전환했습니다',
    );
  };

  const handleToggleLike = (id: string) => {
    setLikedLookIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleToggleSave = (id: string) => {
    setSavedLookIds((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? '저장을 해제했습니다' : '마이페이지에 룩북을 저장했습니다');
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  const handleToggleHelpfulSnap = (id: string) => {
    setHelpfulSnapIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleAddSnapReview = (newReview: SnapReview) => {
    setSnapReviews((prev) => [newReview, ...prev]);
    setHelpfulSnapIds((prev) => [...prev, newReview.id]);
    showToast('새 스냅 리뷰가 등록되었습니다');
  };

  const handleAddToBag = (
    product: ProductItem,
    size?: string,
    color?: ProductColorVariant,
  ) => {
    const resolvedSize = size || (product.sizes.includes('M') ? 'M' : product.sizes[0]);
    const resolvedColor = color ?? product.colors[0];
    const colorName = resolvedColor?.name ?? '기본 컬러';
    const colorHex = resolvedColor?.hex ?? '#18181b';

    setPersonalOrderConfirmed(null);
    setPersonalBag((prev) => {
      const idx = prev.findIndex((entry) =>
        isSameCartLine(entry, product.id, resolvedSize, colorName),
      );
      if (idx >= 0) {
        return prev.map((entry, i) =>
          i === idx ? { ...entry, quantity: entry.quantity + 1 } : entry,
        );
      }
      return [...prev, { product, size: resolvedSize, colorName, colorHex, quantity: 1 }];
    });
    showToast(`${product.name} (${colorName} · ${resolvedSize}) 장바구니에 담았습니다`);
  };

  const handleAddToJointCart = (
    product: ProductItem,
    size?: string,
    color?: ProductColorVariant,
  ) => {
    const resolvedSize = size || (product.sizes.includes('M') ? 'M' : product.sizes[0]);
    const resolvedColor = color ?? product.colors[0];
    const colorName = resolvedColor?.name ?? '기본 컬러';
    const colorHex = resolvedColor?.hex ?? '#18181b';

    setJointOrderConfirmed(null);
    setJointCart((prev) => {
      const idx = prev.findIndex((entry) =>
        isSameCartLine(entry, product.id, resolvedSize, colorName),
      );
      if (idx >= 0) {
        return prev.map((entry, i) =>
          i === idx ? { ...entry, quantity: entry.quantity + 1 } : entry,
        );
      }
      return [
        ...prev,
        { product, size: resolvedSize, colorName, colorHex, quantity: 1, addedBy: '나' },
      ];
    });

    const now = new Date();
    const timestamp = `${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes(),
    ).padStart(2, '0')}`;

    setChatMessages((prev) => [
      ...prev,
      {
        id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        sender: '나 (호스트)',
        initials: '나',
        text: `${product.name} (${colorName} · ${resolvedSize} 사이즈)를 공동 장바구니에 추가했습니다.`,
        timestamp,
        isSelf: true,
        sharedProduct: product,
      },
    ]);

    showToast(`RELOAD-804 공동 장바구니에 ${product.name} (${colorName}) 공유됨`);
  };

  const handleSendMessage = (text: string) => {
    const now = new Date();
    const timestamp = `${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes(),
    ).padStart(2, '0')}`;

    setChatMessages((prev) => [
      ...prev,
      {
        id: `msg-${Date.now()}`,
        sender: '나 (호스트)',
        initials: '나',
        text,
        timestamp,
        isSelf: true,
      },
    ]);

    window.setTimeout(() => {
      const replyPool = [
        {
          sender: '민지',
          initials: 'MJ',
          text: '인정! 그 실루엣 비율이랑 컬러감이 확실히 깔끔해 보여.',
        },
        {
          sender: '태오',
          initials: 'TO',
          text: '굿 초이스! 다 골랐으면 바로 분할 결제 넘어가자.',
        },
      ];
      const pick = replyPool[Math.floor(Math.random() * replyPool.length)];
      setChatMessages((prev) => [
        ...prev,
        {
          id: `reply-${Date.now()}`,
          sender: pick.sender,
          initials: pick.initials,
          text: pick.text,
          timestamp,
        },
      ]);
    }, 650);
  };

  const handleUpdateJointQty = (
    productId: string,
    size: string,
    colorName: string | undefined,
    delta: number,
  ) => {
    setJointCart((prev) =>
      prev
        .map((entry) =>
          isSameCartLine(entry, productId, size, colorName)
            ? { ...entry, quantity: entry.quantity + delta }
            : entry,
        )
        .filter((entry) => entry.quantity > 0),
    );
  };

  const handleChangeJointSize = (
    productId: string,
    oldSize: string,
    colorName: string | undefined,
    newSize: string,
  ) => {
    if (oldSize === newSize) return;
    setJointCart((prev) => {
      const target = prev.find((entry) =>
        isSameCartLine(entry, productId, oldSize, colorName),
      );
      if (!target) return prev;
      const existingNew = prev.find((entry) =>
        isSameCartLine(entry, productId, newSize, colorName),
      );
      if (existingNew) {
        return prev
          .filter((entry) => !isSameCartLine(entry, productId, oldSize, colorName))
          .map((entry) =>
            isSameCartLine(entry, productId, newSize, colorName)
              ? { ...entry, quantity: entry.quantity + target.quantity }
              : entry,
          );
      }
      return prev.map((entry) =>
        isSameCartLine(entry, productId, oldSize, colorName)
          ? { ...entry, size: newSize }
          : entry,
      );
    });
    showToast(`공동 장바구니 사이즈를 ${newSize}(으)로 변경했습니다`);
  };

  const handleChangeJointColor = (
    productId: string,
    size: string,
    oldColorName: string | undefined,
    newColorName: string,
  ) => {
    if (oldColorName === newColorName) return;
    setJointCart((prev) => {
      const target = prev.find((entry) =>
        isSameCartLine(entry, productId, size, oldColorName),
      );
      if (!target) return prev;
      const newHex = resolveColorHex(target.product, newColorName);
      const existingNew = prev.find((entry) =>
        isSameCartLine(entry, productId, size, newColorName),
      );
      if (existingNew) {
        return prev
          .filter((entry) => !isSameCartLine(entry, productId, size, oldColorName))
          .map((entry) =>
            isSameCartLine(entry, productId, size, newColorName)
              ? { ...entry, quantity: entry.quantity + target.quantity }
              : entry,
          );
      }
      return prev.map((entry) =>
        isSameCartLine(entry, productId, size, oldColorName)
          ? { ...entry, colorName: newColorName, colorHex: newHex }
          : entry,
      );
    });
    showToast(`공동 장바구니 색상을 ${newColorName}(으)로 변경했습니다`);
  };

  const handleRemoveJointItem = (
    productId: string,
    size: string,
    colorName: string | undefined,
  ) => {
    setJointCart((prev) =>
      prev.filter((entry) => !isSameCartLine(entry, productId, size, colorName)),
    );
  };

  const handleUpdateBagQty = (
    productId: string,
    size: string,
    colorName: string | undefined,
    delta: number,
  ) => {
    setPersonalBag((prev) =>
      prev
        .map((entry) =>
          isSameCartLine(entry, productId, size, colorName)
            ? { ...entry, quantity: entry.quantity + delta }
            : entry,
        )
        .filter((entry) => entry.quantity > 0),
    );
  };

  const handleChangeBagSize = (
    productId: string,
    oldSize: string,
    colorName: string | undefined,
    newSize: string,
  ) => {
    if (oldSize === newSize) return;
    setPersonalBag((prev) => {
      const target = prev.find((entry) =>
        isSameCartLine(entry, productId, oldSize, colorName),
      );
      if (!target) return prev;
      const existingNew = prev.find((entry) =>
        isSameCartLine(entry, productId, newSize, colorName),
      );
      if (existingNew) {
        return prev
          .filter((entry) => !isSameCartLine(entry, productId, oldSize, colorName))
          .map((entry) =>
            isSameCartLine(entry, productId, newSize, colorName)
              ? { ...entry, quantity: entry.quantity + target.quantity }
              : entry,
          );
      }
      return prev.map((entry) =>
        isSameCartLine(entry, productId, oldSize, colorName)
          ? { ...entry, size: newSize }
          : entry,
      );
    });
    showToast(`장바구니 사이즈를 ${newSize}(으)로 변경했습니다`);
  };

  const handleChangeBagColor = (
    productId: string,
    size: string,
    oldColorName: string | undefined,
    newColorName: string,
  ) => {
    if (oldColorName === newColorName) return;
    setPersonalBag((prev) => {
      const target = prev.find((entry) =>
        isSameCartLine(entry, productId, size, oldColorName),
      );
      if (!target) return prev;
      const newHex = resolveColorHex(target.product, newColorName);
      const existingNew = prev.find((entry) =>
        isSameCartLine(entry, productId, size, newColorName),
      );
      if (existingNew) {
        return prev
          .filter((entry) => !isSameCartLine(entry, productId, size, oldColorName))
          .map((entry) =>
            isSameCartLine(entry, productId, size, newColorName)
              ? { ...entry, quantity: entry.quantity + target.quantity }
              : entry,
          );
      }
      return prev.map((entry) =>
        isSameCartLine(entry, productId, size, oldColorName)
          ? { ...entry, colorName: newColorName, colorHex: newHex }
          : entry,
      );
    });
    showToast(`장바구니 색상을 ${newColorName}(으)로 변경했습니다`);
  };

  const handleRemoveBagItem = (
    productId: string,
    size: string,
    colorName: string | undefined,
  ) => {
    setPersonalBag((prev) =>
      prev.filter((entry) => !isSameCartLine(entry, productId, size, colorName)),
    );
  };

  const handleInspectSavedLook = (look: LookbookCard) => {
    setGender(look.gender);
    setFitFilter('전체');
    setHeightCm('');
    setWeightKg('');
    setSearchQuery('');
    setMyPageOpen(false);
    window.setTimeout(() => {
      const target =
        document.getElementById(`look-card-${look.id}`) ??
        document.getElementById('style-feed');
      target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 90);
    showToast(`"${look.title}" 룩북으로 이동했습니다`);
  };

  const jointCartCount = jointCart.reduce((sum, entry) => sum + entry.quantity, 0);
  const personalBagCount = personalBag.reduce((sum, entry) => sum + entry.quantity, 0);

  return (
    <div className="min-h-screen bg-[#0b0b0d] text-zinc-100 flex flex-col">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        jointCartCount={jointCartCount}
        personalBagCount={personalBagCount}
        onOpenCoShopping={() => setCoShoppingOpen(true)}
        onOpenMyPage={() => setMyPageOpen(true)}
      />

      <main className="flex-1">
        <HeroSection
          gender={gender}
          onSelectGenderAndExplore={(nextGender) => {
            setGender(nextGender);
            document.getElementById('style-feed')?.scrollIntoView({ behavior: 'smooth' });
          }}
          onExploreGrid={() => {
            document.getElementById('style-feed')?.scrollIntoView({ behavior: 'smooth' });
          }}
          onStartCoShopping={() => setCoShoppingOpen(true)}
          activeFriendsCount={ROOM_PARTICIPANTS.length}
        />

        <BentoStyleGrid
          gender={gender}
          onGenderChange={handleGenderChange}
          heightCm={heightCm}
          weightKg={weightKg}
          onHeightChange={setHeightCm}
          onWeightChange={setWeightKg}
          fitFilter={fitFilter}
          onFitFilterChange={setFitFilter}
          preferredFitGoal={preferredFitGoal}
          onPreferredFitGoalChange={setPreferredFitGoal}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          likedLookIds={likedLookIds}
          savedLookIds={savedLookIds}
          onToggleLike={handleToggleLike}
          onToggleSave={handleToggleSave}
          userVote={votesByGender[gender]}
          onVote={(choice) => {
            setVotesByGender((prev) => ({ ...prev, [gender]: choice }));
            showToast(`${gender} Look ${choice}에 투표했습니다`);
          }}
          onAddToBag={handleAddToBag}
          onAddToJointCart={handleAddToJointCart}
          onViewProduct={(product) => setActiveProduct(product)}
        />

        <MoodStylingSection
          gender={gender}
          onGenderChange={handleGenderChange}
          userHeightCm={heightCm}
          userWeightKg={weightKg}
          preferredFitGoal={preferredFitGoal}
          onAddToBag={handleAddToBag}
          onAddToJointCart={handleAddToJointCart}
          onViewProduct={(product) => setActiveProduct(product)}
        />

        <SnapReviewSection
          gender={gender}
          onGenderChange={handleGenderChange}
          snapReviews={snapReviews}
          helpfulSnapIds={helpfulSnapIds}
          onToggleHelpful={handleToggleHelpfulSnap}
          onAddSnapReview={handleAddSnapReview}
          userHeightCm={heightCm}
          userWeightKg={weightKg}
          searchQuery={searchQuery}
          onViewProduct={(product) => setActiveProduct(product)}
          onAddToBag={handleAddToBag}
        />

        <BrandTierSection
          gender={gender}
          onGenderChange={handleGenderChange}
          userHeightCm={heightCm}
          userWeightKg={weightKg}
          preferredFitGoal={preferredFitGoal}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          onViewProduct={(product) => setActiveProduct(product)}
          onAddToBag={handleAddToBag}
          onFilterBrandInRanking={(brandName, tier) => {
            setSelectedRankingCategory('전체');
            setSelectedPriceTier(tier);
            setSearchQuery(brandName);
            document.getElementById('shop-ranking')?.scrollIntoView({ behavior: 'smooth' });
            showToast(`${tier}대 "${brandName}" 랭킹 상품을 필터링했습니다`);
          }}
        />

        <ShoppingRankingSection
          gender={gender}
          onGenderChange={handleGenderChange}
          selectedCategory={selectedRankingCategory}
          onSelectCategory={setSelectedRankingCategory}
          selectedPriceTier={selectedPriceTier}
          onSelectPriceTier={setSelectedPriceTier}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          userHeightCm={heightCm}
          userWeightKg={weightKg}
          preferredFitGoal={preferredFitGoal}
          onAddToBag={handleAddToBag}
          onAddToJointCart={handleAddToJointCart}
          onViewProduct={(product) => setActiveProduct(product)}
        />
      </main>

      {/* 에디토리얼 푸터 */}
      <footer className="border-t border-white/[0.08] bg-[#0b0b0d]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="flex items-center gap-3">
            <span className="font-display font-bold text-zinc-200 tracking-tight">
              MUSINSA RELOADED
            </span>
            <span aria-hidden="true">·</span>
            <span>서울 에디토리얼 패션 커머스 &amp; OOTD 커뮤니티</span>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-zinc-400">
            <button
              type="button"
              onClick={() =>
                document.getElementById('style-feed')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="hover:text-white transition-colors cursor-pointer"
            >
              스타일 피드
            </button>
            <button
              type="button"
              onClick={() =>
                document.getElementById('mood-studio')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="hover:text-white transition-colors cursor-pointer"
            >
              무드 조합
            </button>
            <button
              type="button"
              onClick={() =>
                document.getElementById('snap-review')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="hover:text-white transition-colors cursor-pointer"
            >
              스냅 리뷰
            </button>
            <button
              type="button"
              onClick={() =>
                document.getElementById('brand-tiers')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="hover:text-white transition-colors cursor-pointer"
            >
              가격대별 브랜드
            </button>
            <button
              type="button"
              onClick={() =>
                document.getElementById('shop-ranking')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="hover:text-white transition-colors cursor-pointer"
            >
              쇼핑 랭킹
            </button>
            <button
              type="button"
              onClick={() => setCoShoppingOpen(true)}
              className="hover:text-white transition-colors cursor-pointer"
            >
              투게더 코쇼핑
            </button>
            <button
              type="button"
              onClick={() => setMyPageOpen(true)}
              className="hover:text-white transition-colors cursor-pointer"
            >
              마이페이지
            </button>
          </div>
        </div>
      </footer>

      {/* 모달 및 드로어 */}
      <CoShoppingModal
        isOpen={coShoppingOpen}
        onClose={() => setCoShoppingOpen(false)}
        roomCode="RELOAD-804"
        messages={chatMessages}
        onSendMessage={handleSendMessage}
        jointCart={jointCart}
        onUpdateQuantity={handleUpdateJointQty}
        onChangeSize={handleChangeJointSize}
        onChangeColor={handleChangeJointColor}
        onRemoveItem={handleRemoveJointItem}
        onViewProduct={(product) => setActiveProduct(product)}
        onCheckoutJointCart={() => {
          setJointOrderConfirmed('공동 주문 #MR-8041 확정 완료');
          setJointCart([]);
        }}
        jointOrderConfirmed={jointOrderConfirmed}
      />

      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        gender={gender}
        userHeightCm={heightCm}
        userWeightKg={weightKg}
        preferredFitGoal={preferredFitGoal}
        snapReviews={snapReviews}
        onAddToBag={handleAddToBag}
        onAddToJointCart={handleAddToJointCart}
      />

      <MyPageDrawer
        isOpen={myPageOpen}
        onClose={() => setMyPageOpen(false)}
        gender={gender}
        onGenderChange={handleGenderChange}
        personalBag={personalBag}
        onUpdateBagQty={handleUpdateBagQty}
        onChangeBagSize={handleChangeBagSize}
        onChangeBagColor={handleChangeBagColor}
        onRemoveBagItem={handleRemoveBagItem}
        onCheckoutPersonalBag={() => {
          setPersonalOrderConfirmed('주문 #MR-2048 확정 완료');
          setPersonalBag([]);
        }}
        personalOrderConfirmed={personalOrderConfirmed}
        savedLookIds={savedLookIds}
        onUnsaveLook={(id) =>
          setSavedLookIds((prev) => prev.filter((item) => item !== id))
        }
        onInspectSavedLook={handleInspectSavedLook}
        onViewProduct={(product) => {
          setMyPageOpen(false);
          setActiveProduct(product);
        }}
        heightCm={heightCm}
        weightKg={weightKg}
        onHeightChange={setHeightCm}
        onWeightChange={setWeightKg}
      />

      {/* 액션 피드백 토스트 */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#181820] border border-[#7c3aed]/60 text-xs sm:text-sm font-medium text-white shadow-xl"
        >
          <Check className="w-4 h-4 text-violet-300 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
