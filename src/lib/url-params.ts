/**
 * Converts Next.js `searchParams` object into a standard `URLSearchParams`.
 * Safe to serialize as a string before passing into `"use cache"` functions.
 */
export function toURLSearchParams(
  params: Record<string, string | string[] | undefined>,
): URLSearchParams {
  const searchParams = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (Array.isArray(value)) {
      for (const entry of value) {
        searchParams.append(key, entry);
      }
    } else if (typeof value === 'string') {
      searchParams.set(key, value);
    }
  }
  return searchParams;
}
