import {createShopifyRequestContext} from '@shopify/hydrogen';
import {gql, type InferResult, type SourceOf} from '@shopify/hydrogen/customer-account';
import {headers} from 'next/headers';
import {redirect} from 'next/navigation';

import {
  createRequestCustomerAccountClient,
  getCustomerSession,
} from '@/lib/customer-account';
import {getOptionalServerEnv, getServerEnv} from '@/lib/env';
import {i18n} from '@/lib/i18n';
import {getReadonlyCustomerSessionManager} from '@/lib/session';

const CUSTOMER_PROFILE_QUERY = gql(`
  query CustomerProfile {
    customer {
      id
      firstName
      lastName
      displayName
      emailAddress {
        emailAddress
      }
      phoneNumber {
        phoneNumber
      }
      defaultAddress {
        id
        firstName
        lastName
        address1
        address2
        city
        zoneCode
        zip
        country
        phoneNumber
      }
    }
  }
`);

const CUSTOMER_ORDERS_QUERY = gql(`
  query CustomerOrders($first: Int!, $after: String) {
    customer {
      orders(first: $first, after: $after, sortKey: PROCESSED_AT, reverse: true) {
        pageInfo {
          hasNextPage
          endCursor
        }
        nodes {
          id
          number
          processedAt
          financialStatus
          fulfillmentStatus
          statusPageUrl
          totalPrice {
            amount
            currencyCode
          }
          lineItems(first: 20) {
            nodes {
              id
              title
              variantTitle
              quantity
              image {
                url
                altText
              }
              totalPrice {
                amount
                currencyCode
              }
            }
          }
        }
      }
    }
  }
`);

export type CustomerProfile = NonNullable<
  InferResult<SourceOf<typeof CUSTOMER_PROFILE_QUERY>>['customer']
>;
export type CustomerOrdersPage = NonNullable<
  InferResult<SourceOf<typeof CUSTOMER_ORDERS_QUERY>>['customer']
>['orders'];

async function getServerAccountContext(pathname = '/account') {
  const env = getServerEnv();
  const requestHeaders = await headers();
  const request = new Request(new URL(pathname, env.SITE_ORIGIN), {
    headers: requestHeaders,
  });
  const requestContext = createShopifyRequestContext({
    request,
    i18n,
  });
  const sessionManager = await getReadonlyCustomerSessionManager();
  return {requestContext, sessionManager};
}

/**
 * Read-only check for signed-in status (safe in layouts/headers without refreshing tokens).
 */
export async function isCustomerLoggedIn(): Promise<boolean> {
  if (!getOptionalServerEnv()) return false;
  const {requestContext, sessionManager} = await getServerAccountContext('/');
  return getCustomerSession().isLoggedIn(sessionManager, requestContext);
}

/**
 * Resolves a usable Customer Account access token in Server Components.
 * Redirects once to /account/refresh if a refreshable session has an expired access token.
 */
async function resolveAccessToken(options: {
  returnTo: string;
  refreshAttempted: boolean;
}): Promise<string | null> {
  if (!getOptionalServerEnv()) return null;
  const {requestContext, sessionManager} = await getServerAccountContext(options.returnTo);
  const customerSession = getCustomerSession();
  const accessToken = await customerSession.getAccessToken(sessionManager, requestContext);
  if (accessToken) return accessToken;

  const loggedIn = await customerSession.isLoggedIn(sessionManager, requestContext);
  if (loggedIn && !options.refreshAttempted) {
    const separator = options.returnTo.includes('?') ? '&' : '?';
    redirect(`/account/refresh?return_to=${encodeURIComponent(`${options.returnTo}${separator}refreshed=1`)}`);
  }

  return null;
}

export async function getCustomerProfile(options?: {
  refreshAttempted?: boolean;
  returnTo?: string;
}): Promise<
  | {status: 'signed-out'}
  | {status: 'error'}
  | {status: 'signed-in'; customer: CustomerProfile}
> {
  const returnTo = options?.returnTo ?? '/account';
  const accessToken = await resolveAccessToken({
    returnTo,
    refreshAttempted: options?.refreshAttempted ?? false,
  });
  if (!accessToken) {
    return {status: 'signed-out'};
  }

  const {requestContext} = await getServerAccountContext(returnTo);
  const client = createRequestCustomerAccountClient(requestContext);
  const {data, errors} = await client.graphql(CUSTOMER_PROFILE_QUERY, {accessToken});
  if (errors || !data?.customer) {
    return {status: 'error'};
  }

  return {status: 'signed-in', customer: data.customer};
}

export async function getCustomerOrders(options?: {
  first?: number;
  after?: string;
  refreshAttempted?: boolean;
  returnTo?: string;
}): Promise<
  | {status: 'signed-out'}
  | {status: 'error'}
  | {status: 'signed-in'; orders: CustomerOrdersPage}
> {
  const returnTo = options?.returnTo ?? '/account/orders';
  const accessToken = await resolveAccessToken({
    returnTo,
    refreshAttempted: options?.refreshAttempted ?? false,
  });
  if (!accessToken) {
    return {status: 'signed-out'};
  }

  const first = Math.max(1, Math.min(25, options?.first ?? 10));
  const {requestContext} = await getServerAccountContext(returnTo);
  const client = createRequestCustomerAccountClient(requestContext);
  const {data, errors} = await client.graphql(CUSTOMER_ORDERS_QUERY, {
    accessToken,
    variables: {
      first,
      after: options?.after,
    },
  });

  if (errors || !data?.customer) {
    return {status: 'error'};
  }

  return {status: 'signed-in', orders: data.customer.orders};
}
