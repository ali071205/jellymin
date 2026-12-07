import {z} from 'zod';

if (typeof window !== 'undefined') {
  throw new Error('src/lib/env.ts must only be imported in server code.');
}

const envSchema = z.object({
  NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN: z.string().min(1, 'NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN is required'),
  SHOPIFY_STOREFRONT_API_VERSION: z.string().default('2026-10'),
  NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN: z.string().optional(),
  SHOPIFY_PRIVATE_STOREFRONT_ACCESS_TOKEN: z
    .string()
    .min(1, 'SHOPIFY_PRIVATE_STOREFRONT_ACCESS_TOKEN is required'),
  NEXT_PUBLIC_SHOPIFY_STOREFRONT_ID: z.string().default('0'),
  SHOPIFY_SHOP_ID: z.string().regex(/^\d+$/, 'SHOPIFY_SHOP_ID must be a numeric shop ID'),
  NEXT_PUBLIC_SHOPIFY_CUSTOMER_ACCOUNT_CLIENT_ID: z
    .string()
    .min(1, 'NEXT_PUBLIC_SHOPIFY_CUSTOMER_ACCOUNT_CLIENT_ID is required'),
  SESSION_SECRET: z.string().min(32, 'SESSION_SECRET must be at least 32 characters'),
  SITE_ORIGIN: z.string().url().default('http://localhost:3000'),
  SHOPIFY_WEBHOOK_SECRET: z.string().optional(),
});

let cachedEnv: z.infer<typeof envSchema> | null = null;

/**
 * Validated server-side environment configuration.
 * Throws immediately if required Shopify or session variables are missing.
 */
export function getServerEnv(): z.infer<typeof envSchema> {
  if (cachedEnv) return cachedEnv;

  const parsed = envSchema.safeParse({
    NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN: process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN,
    SHOPIFY_STOREFRONT_API_VERSION: process.env.SHOPIFY_STOREFRONT_API_VERSION || '2026-10',
    NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN:
      process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN || undefined,
    SHOPIFY_PRIVATE_STOREFRONT_ACCESS_TOKEN: process.env.SHOPIFY_PRIVATE_STOREFRONT_ACCESS_TOKEN,
    NEXT_PUBLIC_SHOPIFY_STOREFRONT_ID: process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ID || '0',
    SHOPIFY_SHOP_ID: process.env.SHOPIFY_SHOP_ID,
    NEXT_PUBLIC_SHOPIFY_CUSTOMER_ACCOUNT_CLIENT_ID:
      process.env.NEXT_PUBLIC_SHOPIFY_CUSTOMER_ACCOUNT_CLIENT_ID,
    SESSION_SECRET: process.env.SESSION_SECRET,
    SITE_ORIGIN: process.env.SITE_ORIGIN || 'http://localhost:3000',
    SHOPIFY_WEBHOOK_SECRET: process.env.SHOPIFY_WEBHOOK_SECRET || undefined,
  });

  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
      .join('; ');
    throw new Error(`Invalid environment configuration: ${details}`);
  }

  cachedEnv = parsed.data;
  return cachedEnv;
}
