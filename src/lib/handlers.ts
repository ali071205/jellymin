import {
  createCartServerHandlers,
  createPredictiveSearchServerHandlers,
} from '@shopify/hydrogen';
import {createCustomerAccountServerHandlers} from '@shopify/hydrogen/customer-account';

import {customerSession} from './customer-account';

/**
 * Cart server handlers (/api/cart) synchronized with Customer Account buyer identity.
 */
export const cartHandlers = createCartServerHandlers({
  customerSession,
  rateLimitHandling: 'response',
});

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
export const customerAccountHandlers = createCustomerAccountServerHandlers({
  customerSession,
  cartServerHandlers: cartHandlers,
  defaultPostLoginRedirectPathname: '/account',
  postLogoutRedirectUri: '/',
});
