'use client';

import {createCartComponents} from '@shopify/hydrogen/react';

import type {cartHandlers} from '@/lib/handlers';

/**
 * Typed client-side Hydrogen cart bindings backed by `/api/cart`.
 * Frontend components should wrap the app in `<CartProvider initialData={cartData}>`
 * and use `useCart`, `useCartActions`, and `useCartForm`.
 */
export const {
  CartProvider,
  useCart,
  useSuspenseCart,
  useCartActions,
  useCartForm,
} = createCartComponents<typeof cartHandlers>();

export type CartInitialData = Awaited<ReturnType<typeof cartHandlers.get>>['data'];
export type CartData = NonNullable<CartInitialData['cart']>;
