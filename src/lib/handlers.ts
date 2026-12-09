import {
  createCartServerHandlers,
  createPredictiveSearchServerHandlers,
} from '@shopify/hydrogen';
import {createCustomerAccountServerHandlers} from '@shopify/hydrogen/customer-account';

import {getCustomerSession} from './customer-account';

export type CartHandlers = ReturnType<typeof createCartServerHandlers>;
export type CustomerAccountHandlers = ReturnType<typeof createCustomerAccountServerHandlers>;

let cachedCartHandlers: CartHandlers | null = null;
let cachedCustomerAccountHandlers: CustomerAccountHandlers | null = null;

/**
 * Cart server handlers (/api/cart) synchronized with Customer Account buyer identity.
 */
export function getCartHandlers(): CartHandlers {
  if (!cachedCartHandlers) {
    cachedCartHandlers = createCartServerHandlers({
      customerSession: getCustomerSession(),
      rateLimitHandling: 'response',
    });
  }
  return cachedCartHandlers;
}

/**
 * Predictive search server handlers (/api/predictive-search).
 */
export const predictiveSearchHandlers = createPredictiveSearchServerHandlers({
  rateLimitHandling: 'response',
  limit: 8,
});

/**
 * Customer Account OAuth and widget handlers (/account/login, /account/authorize,
 * /account/refresh, /account/logout, /account/widget-data).
 */
export function getCustomerAccountHandlers(): CustomerAccountHandlers {
  if (!cachedCustomerAccountHandlers) {
    cachedCustomerAccountHandlers = createCustomerAccountServerHandlers({
      customerSession: getCustomerSession(),
      defaultPostLoginRedirectPathname: '/account',
      postLogoutRedirectUri: '/',
    });
  }
  return cachedCustomerAccountHandlers;
}
