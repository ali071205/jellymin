import {defineShopifyI18n} from '@shopify/hydrogen';

/**
 * Storefront i18n configuration matching the Jellymins store (India / INR / English).
 */
export const i18n = defineShopifyI18n({
  defaultLocale: {
    language: 'EN',
    country: 'IN',
  },
});
