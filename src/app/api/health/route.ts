import {NextResponse} from 'next/server';

import {getShopInfo} from '@/lib/services/catalog';

export async function GET(request: Request) {
  const {searchParams} = new URL(request.url);
  const checkShopify = searchParams.get('check') === 'shopify';

  if (!checkShopify) {
    return NextResponse.json(
      {ok: true, service: 'jellymins-storefront-api'},
      {headers: {'Cache-Control': 'no-store'}},
    );
  }

  try {
    const shop = await getShopInfo();
    return NextResponse.json(
      {
        ok: true,
        service: 'jellymins-storefront-api',
        shopify: {
          name: shop.name,
          currencyCode: shop.paymentSettings.currencyCode,
        },
      },
      {headers: {'Cache-Control': 'no-store'}},
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Shopify check failed';
    return NextResponse.json(
      {ok: false, error: message},
      {status: 503, headers: {'Cache-Control': 'no-store'}},
    );
  }
}
