import crypto from 'node:crypto';
import type {
  ReadonlyCustomerSessionManager,
  WritableCustomerSessionManager,
} from '@shopify/hydrogen/customer-account';
import {cookies} from 'next/headers';

import {getServerEnv} from './env';

const HTTPS_COOKIE_NAME = '__Host-jellymins_session';
const DEV_COOKIE_NAME = 'jellymins_session';
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 30; // 30 days

function getEncryptionKey(secret: string): Buffer {
  return crypto.createHash('sha256').update(secret).digest();
}

function getCookieName(origin: string): string {
  return origin.startsWith('https://') ? HTTPS_COOKIE_NAME : DEV_COOKIE_NAME;
}

function encryptPayload(data: Record<string, unknown>, secret: string): string {
  const key = getEncryptionKey(secret);
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const plaintext = Buffer.from(JSON.stringify(data), 'utf8');
  const encrypted = Buffer.concat([cipher.update(plaintext), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `${iv.toString('base64url')}.${tag.toString('base64url')}.${encrypted.toString('base64url')}`;
}

function decryptPayload(raw: string | undefined, secret: string): Record<string, unknown> {
  if (!raw) return {};
  const parts = raw.split('.');
  if (parts.length !== 3) return {};

  const [ivB64, tagB64, dataB64] = parts;
  if (!ivB64 || !tagB64 || !dataB64) return {};

  try {
    const key = getEncryptionKey(secret);
    const iv = Buffer.from(ivB64, 'base64url');
    const tag = Buffer.from(tagB64, 'base64url');
    const encrypted = Buffer.from(dataB64, 'base64url');
    if (iv.length !== 12 || tag.length !== 16) return {};

    const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
    decipher.setAuthTag(tag);
    const decrypted = Buffer.concat([decipher.update(encrypted), decipher.final()]);
    const parsed: unknown = JSON.parse(decrypted.toString('utf8'));
    if (typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed)) {
      return parsed as Record<string, unknown>;
    }
    return {};
  } catch {
    return {};
  }
}

function parseCookieHeader(cookieHeader: string | null): Map<string, string> {
  const map = new Map<string, string>();
  if (!cookieHeader) return map;

  for (const part of cookieHeader.split(';')) {
    const eqIndex = part.indexOf('=');
    if (eqIndex <= 0) continue;
    const name = part.slice(0, eqIndex).trim();
    const value = part.slice(eqIndex + 1).trim();
    try {
      map.set(name, decodeURIComponent(value));
    } catch {
      map.set(name, value);
    }
  }
  return map;
}

function serializeCookie(
  name: string,
  value: string,
  options: {secure: boolean; maxAge: number},
): string {
  const segments = [
    `${name}=${encodeURIComponent(value)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${options.maxAge}`,
  ];
  if (options.secure) {
    segments.push('Secure');
  }
  return segments.join('; ');
}

/**
 * Writable encrypted-cookie session manager for route handlers and Next.js proxy.ts.
 */
export function createCustomerSessionManager(request: Request): WritableCustomerSessionManager {
  const env = getServerEnv();
  const origin = new URL(request.url).origin;
  const cookieName = getCookieName(origin);
  const cookieMap = parseCookieHeader(request.headers.get('cookie'));
  const rawCookie = cookieMap.get(cookieName) ?? cookieMap.get(DEV_COOKIE_NAME);
  const store = decryptPayload(rawCookie, env.SESSION_SECRET);
  let dirty = false;

  return {
    getSessionOrigin: () => origin,
    getSessionItem: (key: string) => store[key],
    setSessionItem: (key: string, value: unknown) => {
      store[key] = value;
      dirty = true;
    },
    removeSessionItem: (key: string) => {
      if (key in store) {
        delete store[key];
        dirty = true;
      }
    },
    commit() {
      if (!dirty) return;
      const isSecure = origin.startsWith('https://');
      if (Object.keys(store).length === 0) {
        return {
          'set-cookie': serializeCookie(cookieName, '', {secure: isSecure, maxAge: 0}),
        };
      }
      const sealed = encryptPayload(store, env.SESSION_SECRET);
      return {
        'set-cookie': serializeCookie(cookieName, sealed, {
          secure: isSecure,
          maxAge: SESSION_MAX_AGE_SECONDS,
        }),
      };
    },
  };
}

/**
 * Read-only session manager for Next.js Server Components and layouts (cannot refresh or set cookies).
 */
export async function getReadonlyCustomerSessionManager(): Promise<ReadonlyCustomerSessionManager> {
  const env = getServerEnv();
  const cookieStore = await cookies();
  const rawCookie =
    cookieStore.get(HTTPS_COOKIE_NAME)?.value ?? cookieStore.get(DEV_COOKIE_NAME)?.value;
  const store = decryptPayload(rawCookie, env.SESSION_SECRET);

  return {
    getSessionItem: (key: string) => store[key],
  };
}
