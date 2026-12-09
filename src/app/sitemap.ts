import type {MetadataRoute} from 'next';
import {cacheLife, cacheTag} from 'next/cache';

import {getOptionalServerEnv, getSiteOrigin} from '@/lib/env';
import {
  SITEMAP_COLLECTIONS_QUERY,
  SITEMAP_PRODUCTS_QUERY,
} from '@/lib/queries/catalog';
import {getStaticStorefrontClient} from '@/lib/storefront-static';

const PAGE_SIZE = 250;
const MAX_PAGES = 40; // Caps traversal at 10,000 entries per resource type.

async function loadSitemapEntries(): Promise<MetadataRoute.Sitemap> {
  'use cache';
  cacheLife('hours');
  cacheTag('sitemap');

  const env = getOptionalServerEnv();
  const origin = getSiteOrigin().replace(/\/$/, '');

  const entries: MetadataRoute.Sitemap = [
    {
      url: `${origin}/`,
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${origin}/collections`,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${origin}/privacy-policy`,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];

  if (!env) {
    return entries;
  }

  const client = getStaticStorefrontClient();

  // Cursor-paginated collections
  let collectionAfter: string | undefined;
  for (let page = 0; page < MAX_PAGES; page++) {
    const {data, errors} = await client.graphql(SITEMAP_COLLECTIONS_QUERY, {
      variables: {first: PAGE_SIZE, after: collectionAfter},
    });
    if (errors || !data?.collections) break;

    for (const node of data.collections.nodes) {
      entries.push({
        url: `${origin}/collections/${node.handle}`,
        lastModified: node.updatedAt,
        changeFrequency: 'daily',
        priority: 0.8,
      });
    }

    if (!data.collections.pageInfo.hasNextPage || !data.collections.pageInfo.endCursor) {
      break;
    }
    collectionAfter = data.collections.pageInfo.endCursor;
  }

  // Cursor-paginated products (for 4,000+ product catalog)
  let productAfter: string | undefined;
  for (let page = 0; page < MAX_PAGES; page++) {
    const {data, errors} = await client.graphql(SITEMAP_PRODUCTS_QUERY, {
      variables: {first: PAGE_SIZE, after: productAfter},
    });
    if (errors || !data?.products) break;

    for (const node of data.products.nodes) {
      entries.push({
        url: `${origin}/products/${node.handle}`,
        lastModified: node.updatedAt,
        changeFrequency: 'daily',
        priority: 0.7,
      });
    }

    if (!data.products.pageInfo.hasNextPage || !data.products.pageInfo.endCursor) {
      break;
    }
    productAfter = data.products.pageInfo.endCursor;
  }

  return entries;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return loadSitemapEntries();
}
