import type {MetadataRoute} from 'next';

import {getServerEnv} from '@/lib/env';

export default function robots(): MetadataRoute.Robots {
  const env = getServerEnv();
  const origin = env.SITE_ORIGIN.replace(/\/$/, '');
  const isProduction =
    process.env.VERCEL_ENV === 'production' ||
    (process.env.NODE_ENV === 'production' &&
      !process.env.VERCEL_ENV &&
      !origin.includes('localhost') &&
      !origin.includes('tryhydrogen.dev'));

  if (!isProduction) {
    return {
      rules: [
        {
          userAgent: '*',
          disallow: '/',
        },
      ],
    };
  }

  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/.well-known/'],
        disallow: [
          '/admin',
          '/cart',
          '/account',
          '/checkout',
          '/buy/',
          '/api/',
          '/__shopify',
          '/search',
          '/collections/*sort_by*',
          '/collections/*filter*&*filter*',
        ],
      },
      {
        userAgent: 'adsbot-google',
        disallow: ['/cart', '/account', '/checkout', '/search'],
      },
    ],
    sitemap: `${origin}/sitemap.xml`,
  };
}
