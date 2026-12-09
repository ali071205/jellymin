'use client';

import {createCartComponents} from '@shopify/hydrogen/react';

import type {CartHandlers} from '@/lib/handlers';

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
} = createCartComponents<CartHandlers>();

export type CartInitialData = Awaited<ReturnType<CartHandlers['get']>>['data'];
export type CartData = NonNullable<CartInitialData['cart']>;
