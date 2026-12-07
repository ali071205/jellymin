"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  CartProvider,
  ShopifyProvider,
  useCart,
} from "@shopify/hydrogen-react";
import type { CartLine } from "@shopify/hydrogen-react/storefront-api-types";
import type { PartialDeep } from "type-fest";
import { isShopifyConfigured, shopifyConfig } from "@/lib/shopify/config";
import type { Product } from "@/lib/shopify/types";

interface StorefrontCartState {
  isConfigured: boolean;
  status: string;
  totalQuantity: number;
  checkoutUrl: string | undefined;
  subtotalAmount: { amount?: string; currencyCode?: string } | undefined;
  lines: Array<PartialDeep<CartLine, { recurseIntoArrays: true }>>;
  linesAdd: (lines: Array<{ merchandiseId: string; quantity?: number }>) => void;
  linesUpdate: (lines: Array<{ id: string; quantity: number }>) => void;
  linesRemove: (lineIds: string[]) => void;
  error: unknown;
}

const EMPTY_CART_STATE: StorefrontCartState = {
  isConfigured: false,
  status: "idle",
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

const StorefrontCartContext =
  createContext<StorefrontCartState>(EMPTY_CART_STATE);
const UIOverlayContext = createContext<UIOverlayContextValue | null>(null);

const WISHLIST_STORAGE_KEY = "jsllymins_wishlist_v1";
const EMPTY_WISHLIST: Product[] = [];
const wishlistListeners = new Set<() => void>();
let cachedWishlistRaw: string | null = null;
let cachedWishlistParsed: Product[] = EMPTY_WISHLIST;

function getWishlistSnapshot(): Product[] {
  if (typeof window === "undefined") return EMPTY_WISHLIST;
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (raw === cachedWishlistRaw) return cachedWishlistParsed;
    cachedWishlistRaw = raw;
    if (!raw) {
      cachedWishlistParsed = EMPTY_WISHLIST;
      return cachedWishlistParsed;
    }
    const parsed = JSON.parse(raw) as unknown;
    cachedWishlistParsed = Array.isArray(parsed)
      ? (parsed as Product[])
      : EMPTY_WISHLIST;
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
  window.addEventListener("storage", onStorage);
  return () => {
    wishlistListeners.delete(callback);
    window.removeEventListener("storage", onStorage);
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

function HydrogenCartBridge({ children }: { children: ReactNode }) {
  const cart = useCart();

  const value = useMemo<StorefrontCartState>(
    () => ({
      isConfigured: true,
      status: cart.status ?? "idle",
      totalQuantity: cart.totalQuantity ?? 0,
      checkoutUrl: cart.checkoutUrl,
      subtotalAmount: cart.cost?.subtotalAmount,
      lines: (cart.lines ?? []).filter(
        (line): line is PartialDeep<CartLine, { recurseIntoArrays: true }> =>
          Boolean(line),
      ),
      linesAdd: cart.linesAdd,
      linesUpdate: cart.linesUpdate,
      linesRemove: cart.linesRemove,
      error: cart.error,
    }),
    [cart],
  );

  return (
    <StorefrontCartContext.Provider value={value}>
      {children}
    </StorefrontCartContext.Provider>
  );
}

export function ShopifyProviders({ children }: { children: ReactNode }) {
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
    <ShopifyProvider
      storeDomain={shopifyConfig.storeDomain}
      storefrontToken={shopifyConfig.storefrontToken}
      storefrontApiVersion={shopifyConfig.apiVersion}
      countryIsoCode="IN"
      languageIsoCode="EN"
    >
      <CartProvider onLineAddComplete={() => setIsCartOpen(true)}>
        <HydrogenCartBridge>{children}</HydrogenCartBridge>
      </CartProvider>
    </ShopifyProvider>
  ) : (
    <StorefrontCartContext.Provider value={EMPTY_CART_STATE}>
      {children}
    </StorefrontCartContext.Provider>
  );

  return (
    <UIOverlayContext.Provider value={overlayValue}>
      {content}
    </UIOverlayContext.Provider>
  );
}

export function useStorefrontCart(): StorefrontCartState {
  return useContext(StorefrontCartContext);
}

export function useStorefrontUI(): UIOverlayContextValue {
  const ctx = useContext(UIOverlayContext);
  if (!ctx) {
    throw new Error("useStorefrontUI must be used inside ShopifyProviders");
  }
  return ctx;
}
