import crypto from 'node:crypto';
import {revalidateTag} from 'next/cache';
import {NextResponse} from 'next/server';
import {z} from 'zod';

import {getOptionalServerEnv} from '@/lib/env';

const webhookPayloadSchema = z
  .object({
    handle: z.string().optional(),
  })
  .passthrough();

function verifyShopifyHmac(rawBody: string, hmacHeader: string | null, secret: string): boolean {
  if (!hmacHeader) return false;

  const expectedDigest = crypto
    .createHmac('sha256', secret)
    .update(rawBody, 'utf8')
    .digest('base64');

  const expectedBuffer = Buffer.from(expectedDigest, 'utf8');
  const receivedBuffer = Buffer.from(hmacHeader, 'utf8');

  if (expectedBuffer.length !== receivedBuffer.length) {
    return false;
  }
  return crypto.timingSafeEqual(expectedBuffer, receivedBuffer);
}

/**
 * Receives HMAC-verified Shopify webhooks to invalidate targeted Next.js cache tags
 * without triggering full-site rebuilds.
 */
export async function POST(request: Request) {
  const env = getOptionalServerEnv();
  const webhookSecret = env?.SHOPIFY_WEBHOOK_SECRET ?? process.env.SHOPIFY_WEBHOOK_SECRET;
  if (!webhookSecret) {
    return NextResponse.json(
      {ok: false, error: 'Webhook verification secret is not configured.'},
      {status: 503},
    );
  }

  const rawBody = await request.text();
  const hmacHeader = request.headers.get('x-shopify-hmac-sha256');
  const topic = request.headers.get('x-shopify-topic') ?? '';

  if (!verifyShopifyHmac(rawBody, hmacHeader, webhookSecret)) {
    return NextResponse.json({ok: false, error: 'Invalid webhook signature.'}, {status: 401});
  }

  let handle: string | undefined;
  if (rawBody.trim().length > 0) {
    try {
      const json: unknown = JSON.parse(rawBody);
      const parsed = webhookPayloadSchema.safeParse(json);
      if (!parsed.success) {
        return NextResponse.json({ok: false, error: 'Invalid webhook payload.'}, {status: 400});
      }
      handle = parsed.data.handle;
    } catch {
      return NextResponse.json({ok: false, error: 'Malformed JSON payload.'}, {status: 400});
    }
  }

  const revalidated: string[] = [];
  const invalidate = (tag: string) => {
    revalidateTag(tag, {expire: 0});
    revalidated.push(tag);
  };

  if (topic.startsWith('products/') || topic.startsWith('inventory_levels/')) {
    invalidate('products');
    invalidate('collections');
    invalidate('search');
    invalidate('sitemap');
    if (handle) invalidate(`product:${handle}`);
  } else if (topic.startsWith('collections/')) {
    invalidate('collections');
    invalidate('sitemap');
    if (handle) invalidate(`collection:${handle}`);
  } else if (topic === 'shop/update') {
    invalidate('shop');
  }

  return NextResponse.json({ok: true, topic, revalidated});
}
