'use client';

import {MotionConfig} from 'motion/react';
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';

import {
  CartProvider,
  useCart,
  useCartActions,
  type CartData,
  type CartInitialData,
} from '@/lib/cart';
import {isShopifyConfigured} from '@/lib/shopify/config';
import {PREVIEW_PRODUCTS} from '@/lib/shopify/preview';
import type {Product} from '@/lib/shopify/types';

type CartLineItem = CartData['lines']['nodes'][number];

function buildMockCartLine(
  merchandiseId: string,
  quantity: number,
): CartLineItem | null {
  for (const product of PREVIEW_PRODUCTS) {
    const variant = product.variants.nodes.find((v) => v.id === merchandiseId);
    if (!variant) continue;
    const unitAmount = Number.parseFloat(variant.price.amount || '0');
    return {
      id: `mock-line-${variant.id}`,
      quantity,
      attributes: [],
      cost: {
        amountPerQuantity: {
          amount: variant.price.amount,
          currencyCode: variant.price.currencyCode,
        },
        subtotalAmount: {
          amount: String(unitAmount * quantity),
          currencyCode: variant.price.currencyCode,
        },
        totalAmount: {
          amount: String(unitAmount * quantity),
          currencyCode: variant.price.currencyCode,
        },
      },
      merchandise: {
        id: variant.id,
        title: variant.title,
        selectedOptions: variant.selectedOptions,
        image: variant.image ?? product.featuredImage,
        product: {
          id: product.id,
          handle: product.handle,
          title: product.title,
          vendor: product.vendor,
        },
      },
    } as unknown as CartLineItem;
  }
  return null;
}

interface StorefrontCartState {
  isConfigured: boolean;
  status: string;
  totalQuantity: number;
  checkoutUrl: string | undefined;
  subtotalAmount: {amount?: string; currencyCode?: string} | undefined;
  lines: CartLineItem[];
  linesAdd: (lines: Array<{merchandiseId: string; quantity?: number}>) => void;
  linesUpdate: (lines: Array<{id: string; quantity: number}>) => void;
  linesRemove: (lineIds: string[]) => void;
  error: unknown;
}

const EMPTY_CART_STATE: StorefrontCartState = {
  isConfigured: false,
  status: 'idle',
  totalQuantity: 0,
  checkoutUrl: undefined,
  subtotalAmount: undefined,
  lines: [],
  linesAdd: () => {},
  linesUpdate: () => {},
  linesRemove: () => {},
  error: undefined,
};

interface UIOverlayContextValue {
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  isWishlistOpen: boolean;
  openWishlist: () => void;
  closeWishlist: () => void;
  wishlist: Product[];
  toggleWishlist: (product: Product) => void;
  isWishlisted: (productId: string) => boolean;
}

const StorefrontCartContext = createContext<StorefrontCartState>(EMPTY_CART_STATE);
const UIOverlayContext = createContext<UIOverlayContextValue | null>(null);

const WISHLIST_STORAGE_KEY = 'jellymins_wishlist_v1';
const EMPTY_WISHLIST: Product[] = [];
const wishlistListeners = new Set<() => void>();
let cachedWishlistRaw: string | null = null;
let cachedWishlistParsed: Product[] = EMPTY_WISHLIST;

function getWishlistSnapshot(): Product[] {
  if (typeof window === 'undefined') return EMPTY_WISHLIST;
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (raw === cachedWishlistRaw) return cachedWishlistParsed;
    cachedWishlistRaw = raw;
    if (!raw) {
      cachedWishlistParsed = EMPTY_WISHLIST;
      return cachedWishlistParsed;
    }
    const parsed = JSON.parse(raw) as unknown;
    cachedWishlistParsed = Array.isArray(parsed) ? (parsed as Product[]) : EMPTY_WISHLIST;
    return cachedWishlistParsed;
  } catch {
    return EMPTY_WISHLIST;
  }
}

function getWishlistServerSnapshot(): Product[] {
  return EMPTY_WISHLIST;
}

function subscribeWishlist(callback: () => void): () => void {
  wishlistListeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === WISHLIST_STORAGE_KEY) callback();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    wishlistListeners.delete(callback);
    window.removeEventListener('storage', onStorage);
  };
}

function writeWishlist(next: Product[]) {
  try {
    const serialized = JSON.stringify(next);
    cachedWishlistRaw = serialized;
    cachedWishlistParsed = next;
    window.localStorage.setItem(WISHLIST_STORAGE_KEY, serialized);
    wishlistListeners.forEach((listener) => listener());
  } catch {
    // Ignore storage quota errors
  }
}

function useMockCartLines(onLineAdded: () => void) {
  const [mockLines, setMockLines] = useState<CartLineItem[]>([]);

  const addMockLines = useCallback(
    (lines: Array<{merchandiseId: string; quantity?: number}>) => {
      setMockLines((prev) => {
        const next = [...prev];
        for (const input of lines) {
          const qty = input.quantity ?? 1;
          const existingIdx = next.findIndex(
            (item) => item.merchandise?.id === input.merchandiseId,
          );
          if (existingIdx >= 0) {
            const current = next[existingIdx]!;
            const newQty = (current.quantity ?? 1) + qty;
            const updated = buildMockCartLine(input.merchandiseId, newQty);
            if (updated) next[existingIdx] = updated;
          } else {
            const created = buildMockCartLine(input.merchandiseId, qty);
            if (created) next.push(created);
          }
        }
        return next;
      });
      onLineAdded();
    },
    [onLineAdded],
  );

  const updateMockLines = useCallback((lines: Array<{id: string; quantity: number}>) => {
    setMockLines((prev) =>
      prev
        .map((item) => {
          const match = lines.find((u) => u.id === item.id);
          if (!match) return item;
          if (match.quantity <= 0) return null;
          return buildMockCartLine(item.merchandise?.id ?? '', match.quantity);
        })
        .filter((item): item is CartLineItem => Boolean(item)),
    );
  }, []);

  const removeMockLines = useCallback((lineIds: string[]) => {
    const removeSet = new Set(lineIds);
    setMockLines((prev) => prev.filter((item) => !removeSet.has(item.id ?? '')));
  }, []);

  const mockTotalQuantity = useMemo(
    () => mockLines.reduce((sum, item) => sum + (item.quantity ?? 1), 0),
    [mockLines],
  );

  const mockSubtotalAmount = useMemo(
    () => ({
      amount: String(
        mockLines.reduce(
          (sum, item) => sum + Number.parseFloat(item.cost?.totalAmount?.amount ?? '0'),
          0,
        ),
      ),
      currencyCode: mockLines[0]?.cost?.totalAmount?.currencyCode ?? 'INR',
    }),
    [mockLines],
  );

  return {
    mockLines,
    mockTotalQuantity,
    mockSubtotalAmount,
    addMockLines,
    updateMockLines,
    removeMockLines,
  };
}

function PreviewCartBridge({
  children,
  onLineAdded,
}: {
  children: ReactNode;
  onLineAdded: () => void;
}) {
  const {
    mockLines,
    mockTotalQuantity,
    mockSubtotalAmount,
    addMockLines,
    updateMockLines,
    removeMockLines,
  } = useMockCartLines(onLineAdded);

  const value = useMemo<StorefrontCartState>(
    () => ({
      isConfigured: false,
      status: 'idle',
      totalQuantity: mockTotalQuantity,
      checkoutUrl: undefined,
      subtotalAmount: mockSubtotalAmount,
      lines: mockLines,
      linesAdd: addMockLines,
      linesUpdate: updateMockLines,
      linesRemove: removeMockLines,
      error: undefined,
    }),
    [
      addMockLines,
      mockLines,
      mockSubtotalAmount,
      mockTotalQuantity,
      removeMockLines,
      updateMockLines,
    ],
  );

  return <StorefrontCartContext.Provider value={value}>{children}</StorefrontCartContext.Provider>;
}

function HydrogenCartBridge({
  children,
  onLineAdded,
}: {
  children: ReactNode;
  onLineAdded: () => void;
}) {
  const data = useCart((state) => state.data);
  const pending = useCart((state) => state.pending);
  const errors = useCart((state) => state.errors);
  const {refresh} = useCartActions();
  const {
    mockLines,
    mockTotalQuantity,
    mockSubtotalAmount,
    addMockLines,
    updateMockLines,
    removeMockLines,
  } = useMockCartLines(onLineAdded);
  const [mutating, setMutating] = useState(false);
  const [mutationError, setMutationError] = useState<unknown>(undefined);

  const postCartIntent = useCallback(
    async (payload: Record<string, unknown>, openDrawerOnSuccess = false) => {
      setMutating(true);
      setMutationError(undefined);
      try {
        const response = await fetch('/api/cart', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify(payload),
        });
        if (!response.ok) {
          const errorBody = await response.json().catch(() => null);
          throw new Error(
            (errorBody as {error?: {message?: string}} | null)?.error?.message ??
              'Cart update failed',
          );
        }
        refresh();
        if (openDrawerOnSuccess) {
          onLineAdded();
        }
      } catch (err) {
        setMutationError(err);
      } finally {
        setMutating(false);
      }
    },
    [onLineAdded, refresh],
  );

  const linesAdd = useCallback(
    (lines: Array<{merchandiseId: string; quantity?: number}>) => {
      if (lines.every((line) => line.merchandiseId.startsWith('preview-'))) {
        addMockLines(lines);
        return;
      }
      void postCartIntent(
        {
          intent: 'add',
          lines: lines.map((line) => ({
            merchandiseId: line.merchandiseId,
            quantity: line.quantity ?? 1,
          })),
        },
        true,
      );
    },
    [addMockLines, postCartIntent],
  );

  const linesUpdate = useCallback(
    (lines: Array<{id: string; quantity: number}>) => {
      if (lines.every((line) => line.id.startsWith('mock-line-'))) {
        updateMockLines(lines);
        return;
      }
      void postCartIntent({intent: 'update', lines});
    },
    [postCartIntent, updateMockLines],
  );

  const linesRemove = useCallback(
    (lineIds: string[]) => {
      if (lineIds.every((id) => id.startsWith('mock-line-'))) {
        removeMockLines(lineIds);
        return;
      }
      void postCartIntent({intent: 'remove', lineIds});
    },
    [postCartIntent, removeMockLines],
  );

  const isBusy = mutating || pending.lines.size > 0 || Boolean(pending.cost);
  const firstError =
    mutationError ?? errors.network[0] ?? errors.cart.userErrors[0] ?? undefined;

  const usingMockLines = data.lines.nodes.length === 0 && mockLines.length > 0;

  const value = useMemo<StorefrontCartState>(() => {
    const activeLines = usingMockLines ? mockLines : data.lines.nodes;
    const activeTotalQuantity = usingMockLines ? mockTotalQuantity : (data.totalQuantity ?? 0);
    const activeSubtotal = usingMockLines ? mockSubtotalAmount : data.cost?.subtotalAmount;

    return {
      isConfigured: true,
      status: isBusy ? 'updating' : 'idle',
      totalQuantity: activeTotalQuantity,
      checkoutUrl: usingMockLines ? undefined : data.checkoutUrl || undefined,
      subtotalAmount: activeSubtotal,
      lines: activeLines,
      linesAdd,
      linesUpdate,
      linesRemove,
      error: firstError,
    };
  }, [
    data,
    firstError,
    isBusy,
    linesAdd,
    linesRemove,
    linesUpdate,
    mockLines,
    mockSubtotalAmount,
    mockTotalQuantity,
    usingMockLines,
  ]);

  return (
    <StorefrontCartContext.Provider value={value}>
      {children}
    </StorefrontCartContext.Provider>
  );
}

export function ShopifyProviders({
  initialCartData,
  children,
}: {
  initialCartData?: Promise<CartInitialData> | CartInitialData;
  children: ReactNode;
}) {
  const configured = isShopifyConfigured();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const wishlist = useSyncExternalStore(
    subscribeWishlist,
    getWishlistSnapshot,
    getWishlistServerSnapshot,
  );

  const toggleWishlist = useCallback(
    (product: Product) => {
      const exists = wishlist.some((item) => item.id === product.id);
      const next = exists
        ? wishlist.filter((item) => item.id !== product.id)
        : [product, ...wishlist];
      writeWishlist(next);
    },
    [wishlist],
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlist.some((item) => item.id === productId),
    [wishlist],
  );

  const overlayValue = useMemo<UIOverlayContextValue>(
    () => ({
      isCartOpen,
      openCart: () => {
        setIsWishlistOpen(false);
        setIsCartOpen(true);
      },
      closeCart: () => setIsCartOpen(false),
      isWishlistOpen,
      openWishlist: () => {
        setIsCartOpen(false);
        setIsWishlistOpen(true);
      },
      closeWishlist: () => setIsWishlistOpen(false),
      wishlist,
      toggleWishlist,
      isWishlisted,
    }),
    [isCartOpen, isWishlistOpen, wishlist, toggleWishlist, isWishlisted],
  );

  const content = configured ? (
    <CartProvider initialData={initialCartData}>
      <HydrogenCartBridge onLineAdded={() => setIsCartOpen(true)}>
        {children}
      </HydrogenCartBridge>
    </CartProvider>
  ) : (
    <PreviewCartBridge onLineAdded={() => setIsCartOpen(true)}>{children}</PreviewCartBridge>
  );

  return (
    <MotionConfig reducedMotion="user">
      <UIOverlayContext.Provider value={overlayValue}>{content}</UIOverlayContext.Provider>
    </MotionConfig>
  );
}

export function useStorefrontCart(): StorefrontCartState {
  return useContext(StorefrontCartContext);
}

export function useStorefrontUI(): UIOverlayContextValue {
  const ctx = useContext(UIOverlayContext);
  if (!ctx) {
    throw new Error('useStorefrontUI must be used inside ShopifyProviders');
  }
  return ctx;
}
