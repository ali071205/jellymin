"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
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
import { AnimatePresence, motion } from "motion/react";
import { isShopifyConfigured, shopifyConfig } from "@/lib/shopify/config";
import { PREVIEW_PRODUCTS } from "@/lib/shopify/preview";
import type { Product } from "@/lib/shopify/types";

export interface PreviewOrderItem {
  title: string;
  variantTitle: string;
  quantity: number;
  amount: string;
  currencyCode: string;
  imageUrl: string;
}

export interface PreviewOrder {
  id: string;
  placedAt: string;
  customerName: string;
  phone: string;
  email: string;
  addressType: string;
  address: string;
  deliveryDays: string;
  etaDate: string;
  paymentMethod: string;
  subtotal: number;
  shippingFee: number;
  total: number;
  items: PreviewOrderItem[];
}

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
  clearPreviewCart: () => void;
  error: unknown;
}

const EMPTY_CART_STATE: StorefrontCartState = {
  isConfigured: false,
  status: "idle",
  totalQuantity: 0,
  checkoutUrl: "/checkout",
  subtotalAmount: undefined,
  lines: [],
  linesAdd: () => {},
  linesUpdate: () => {},
  linesRemove: () => {},
  clearPreviewCart: () => {},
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
  orders: PreviewOrder[];
  latestOrderId: string | null;
  placePreviewOrder: (
    order: Omit<PreviewOrder, "id" | "placedAt">,
  ) => PreviewOrder;
  notify: (message: string) => void;
}

const StorefrontCartContext =
  createContext<StorefrontCartState>(EMPTY_CART_STATE);
const UIOverlayContext = createContext<UIOverlayContextValue | null>(null);

function createLocalStorageStore<T>(key: string, fallback: T) {
  const listeners = new Set<() => void>();
  let cachedRaw: string | null = null;
  let cachedValue: T = fallback;

  const getSnapshot = (): T => {
    if (typeof window === "undefined") return fallback;
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === cachedRaw) return cachedValue;
      cachedRaw = raw;
      if (!raw) {
        cachedValue = fallback;
        return cachedValue;
      }
      cachedValue = JSON.parse(raw) as T;
      return cachedValue;
    } catch {
      return fallback;
    }
  };

  const getServerSnapshot = (): T => fallback;

  const subscribe = (callback: () => void) => {
    listeners.add(callback);
    const onStorage = (e: StorageEvent) => {
      if (e.key === key) callback();
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(callback);
      window.removeEventListener("storage", onStorage);
    };
  };

  const write = (next: T) => {
    try {
      const serialized = JSON.stringify(next);
      cachedRaw = serialized;
      cachedValue = next;
      window.localStorage.setItem(key, serialized);
      listeners.forEach((l) => l());
    } catch {
      // Ignore storage quota errors
    }
  };

  return { getSnapshot, getServerSnapshot, subscribe, write };
}

const EMPTY_PRODUCTS: Product[] = [];
const EMPTY_PREVIEW_CART: Array<{ merchandiseId: string; quantity: number }> =
  [];
const EMPTY_ORDERS: PreviewOrder[] = [];

const wishlistStore = createLocalStorageStore<Product[]>(
  "jellymin_wishlist_v1",
  EMPTY_PRODUCTS,
);
const previewCartStore = createLocalStorageStore<
  Array<{ merchandiseId: string; quantity: number }>
>("jellymin_preview_cart_v1", EMPTY_PREVIEW_CART);
const ordersStore = createLocalStorageStore<PreviewOrder[]>(
  "jellymin_orders_v1",
  EMPTY_ORDERS,
);

function findPreviewVariant(merchandiseId: string) {
  for (const product of PREVIEW_PRODUCTS) {
    const variant = product.variants.nodes.find((v) => v.id === merchandiseId);
    if (variant) {
      return { product, variant };
    }
  }
  return null;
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
      clearPreviewCart: () => {},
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

function PreviewCartProvider({
  children,
  onAddOpenCart,
  notify,
}: {
  children: ReactNode;
  onAddOpenCart: () => void;
  notify: (msg: string) => void;
}) {
  const rawLines = useSyncExternalStore(
    previewCartStore.subscribe,
    previewCartStore.getSnapshot,
    previewCartStore.getServerSnapshot,
  );

  const linesAdd = useCallback(
    (incoming: Array<{ merchandiseId: string; quantity?: number }>) => {
      const next = [...rawLines];
      let addedTitle = "Item";
      for (const item of incoming) {
        const qty = item.quantity ?? 1;
        const foundIndex = next.findIndex(
          (l) => l.merchandiseId === item.merchandiseId,
        );
        const resolved = findPreviewVariant(item.merchandiseId);
        if (resolved) addedTitle = resolved.product.title;
        if (foundIndex >= 0) {
          const existing = next[foundIndex]!;
          next[foundIndex] = {
            ...existing,
            quantity: existing.quantity + qty,
          };
        } else {
          next.push({ merchandiseId: item.merchandiseId, quantity: qty });
        }
      }
      previewCartStore.write(next);
      notify(`${addedTitle} added to bag`);
      onAddOpenCart();
    },
    [rawLines, notify, onAddOpenCart],
  );

  const linesUpdate = useCallback(
    (updates: Array<{ id: string; quantity: number }>) => {
      const next = rawLines
        .map((line) => {
          const upd = updates.find((u) => u.id === line.merchandiseId);
          return upd ? { ...line, quantity: upd.quantity } : line;
        })
        .filter((line) => line.quantity > 0);
      previewCartStore.write(next);
    },
    [rawLines],
  );

  const linesRemove = useCallback(
    (lineIds: string[]) => {
      const next = rawLines.filter(
        (line) => !lineIds.includes(line.merchandiseId),
      );
      previewCartStore.write(next);
    },
    [rawLines],
  );

  const clearPreviewCart = useCallback(() => {
    previewCartStore.write([]);
  }, []);

  const value = useMemo<StorefrontCartState>(() => {
    let totalQuantity = 0;
    let subtotal = 0;
    const mappedLines: Array<
      PartialDeep<CartLine, { recurseIntoArrays: true }>
    > = [];

    for (const raw of rawLines) {
      const resolved = findPreviewVariant(raw.merchandiseId);
      if (!resolved) continue;
      const { product, variant } = resolved;
      const unitPrice = Number.parseFloat(variant.price.amount);
      const lineTotal = unitPrice * raw.quantity;
      totalQuantity += raw.quantity;
      subtotal += lineTotal;

      mappedLines.push({
        id: variant.id,
        quantity: raw.quantity,
        cost: {
          totalAmount: {
            amount: String(lineTotal),
            currencyCode: "INR",
          },
        },
        merchandise: {
          id: variant.id,
          title: variant.title,
          image: variant.image ?? product.featuredImage ?? undefined,
          product: {
            id: product.id,
            title: product.title,
            handle: product.handle,
          },
        },
      });
    }

    return {
      isConfigured: false,
      status: "idle",
      totalQuantity,
      checkoutUrl: "/checkout",
      subtotalAmount: { amount: String(subtotal), currencyCode: "INR" },
      lines: mappedLines,
      linesAdd,
      linesUpdate,
      linesRemove,
      clearPreviewCart,
      error: undefined,
    };
  }, [rawLines, linesAdd, linesUpdate, linesRemove, clearPreviewCart]);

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
  const [latestOrderId, setLatestOrderId] = useState<string | null>(null);
  const [toast, setToast] = useState("");
  const toastTimerRef = useRef<number | undefined>(undefined);

  const wishlist = useSyncExternalStore(
    wishlistStore.subscribe,
    wishlistStore.getSnapshot,
    wishlistStore.getServerSnapshot,
  );

  const orders = useSyncExternalStore(
    ordersStore.subscribe,
    ordersStore.getSnapshot,
    ordersStore.getServerSnapshot,
  );

  const notify = useCallback((message: string) => {
    setToast(message);
    window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(""), 2400);
  }, []);

  const toggleWishlist = useCallback(
    (product: Product) => {
      const exists = wishlist.some((item) => item.id === product.id);
      const next = exists
        ? wishlist.filter((item) => item.id !== product.id)
        : [product, ...wishlist];
      wishlistStore.write(next);
      notify(
        exists
          ? `${product.title} removed from wishlist`
          : `${product.title} saved to wishlist`,
      );
    },
    [wishlist, notify],
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlist.some((item) => item.id === productId),
    [wishlist],
  );

  const placePreviewOrder = useCallback(
    (details: Omit<PreviewOrder, "id" | "placedAt">): PreviewOrder => {
      const orderId = `JLM-${Math.floor(10000 + Math.random() * 90000)}`;
      const newOrder: PreviewOrder = {
        id: orderId,
        placedAt: new Date().toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
        ...details,
      };
      ordersStore.write([newOrder, ...orders]);
      setLatestOrderId(orderId);
      notify(`Order #${orderId} confirmed!`);
      return newOrder;
    },
    [orders, notify],
  );

  const openCart = useCallback(() => {
    setIsWishlistOpen(false);
    setIsCartOpen(true);
  }, []);

  const overlayValue = useMemo<UIOverlayContextValue>(
    () => ({
      isCartOpen,
      openCart,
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
      orders,
      latestOrderId,
      placePreviewOrder,
      notify,
    }),
    [
      isCartOpen,
      openCart,
      isWishlistOpen,
      wishlist,
      toggleWishlist,
      isWishlisted,
      orders,
      latestOrderId,
      placePreviewOrder,
      notify,
    ],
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
    <PreviewCartProvider onAddOpenCart={openCart} notify={notify}>
      {children}
    </PreviewCartProvider>
  );

  return (
    <UIOverlayContext.Provider value={overlayValue}>
      {content}
      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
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
