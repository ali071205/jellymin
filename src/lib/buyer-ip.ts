/**
 * Extracts a trusted client IP address from reverse-proxy headers (Vercel `x-forwarded-for`).
 * Falls back to `127.0.0.1` in non-production environments.
 */
export function getBuyerIp(headers: Pick<Headers, 'get'>): string {
  const forwarded = headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  if (forwarded) return forwarded;

  const cfIp = headers.get('cf-connecting-ip')?.trim();
  if (cfIp) return cfIp;

  const realIp = headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;

  if (process.env.NODE_ENV !== 'production' || !process.env.VERCEL) {
    return '127.0.0.1';
  }

  throw new Error('Missing trusted client IP header (x-forwarded-for) for private Storefront API request.');
}
