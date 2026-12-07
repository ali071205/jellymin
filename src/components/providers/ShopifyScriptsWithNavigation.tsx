'use client';

import {ShopifyScripts, type ShopifyScriptsProps} from '@shopify/hydrogen/react';
import {useRouter} from 'next/navigation';

import {routeTemplates} from '@/lib/route-templates';

type ShopConfig = ShopifyScriptsProps['shop'];

export function ShopifyScriptsWithNavigation({shop}: {shop: ShopConfig}) {
  const router = useRouter();

  return (
    <ShopifyScripts
      shop={shop}
      i18n={{language: 'EN', country: 'IN', currency: 'INR'}}
      navigate={(url: string) => router.push(url)}
      routes={routeTemplates}
    />
  );
}
