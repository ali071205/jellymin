import {gql, type StorefrontApi} from '@shopify/hydrogen';

export const MONEY_FRAGMENT = gql(`
  fragment MoneyFields on MoneyV2 {
    amount
    currencyCode
  }
`);

export const IMAGE_FRAGMENT = gql(`
  fragment ImageFields on Image {
    id
    url
    altText
    width
    height
  }
`);

export const PRODUCT_CARD_FRAGMENT = gql(
  `
    fragment ProductCardFields on Product {
      id
      handle
      title
      vendor
      productType
      availableForSale
      featuredImage {
        ...ImageFields
      }
      priceRange {
        minVariantPrice {
          ...MoneyFields
        }
        maxVariantPrice {
          ...MoneyFields
        }
      }
      compareAtPriceRange {
        minVariantPrice {
          ...MoneyFields
        }
      }
      variants(first: 1) {
        nodes {
          id
          sku
          availableForSale
          price {
            ...MoneyFields
          }
          compareAtPrice {
            ...MoneyFields
          }
        }
      }
    }
  `,
  [IMAGE_FRAGMENT, MONEY_FRAGMENT],
);

export const SHOP_INFO_QUERY = gql(`
  query ShopInfo($country: CountryCode, $language: LanguageCode)
  @inContext(country: $country, language: $language) {
    shop {
      id
      name
      description
      primaryDomain {
        url
        host
      }
      paymentSettings {
        currencyCode
      }
    }
  }
`);

export const MENU_QUERY = gql(`
  query NavigationMenu($handle: String!, $country: CountryCode, $language: LanguageCode)
  @inContext(country: $country, language: $language) {
    menu(handle: $handle) {
      id
      title
      handle
      items {
        id
        title
        type
        url
        items {
          id
          title
          type
          url
          items {
            id
            title
            type
            url
          }
        }
      }
    }
  }
`);

export const COLLECTIONS_QUERY = gql(
  `
    query Collections(
      $first: Int!
      $after: String
      $country: CountryCode
      $language: LanguageCode
    ) @inContext(country: $country, language: $language) {
      collections(first: $first, after: $after) {
        pageInfo {
          hasNextPage
          hasPreviousPage
          startCursor
          endCursor
        }
        nodes {
          id
          handle
          title
          description
          image {
            ...ImageFields
          }
        }
      }
    }
  `,
  [IMAGE_FRAGMENT],
);

export const COLLECTION_BY_HANDLE_QUERY = gql(
  `
    query CollectionByHandle(
      $handle: String!
      $first: Int
      $after: String
      $last: Int
      $before: String
      $sortKey: ProductCollectionSortKeys
      $reverse: Boolean
      $filters: [ProductFilter!]
      $country: CountryCode
      $language: LanguageCode
    ) @inContext(country: $country, language: $language) {
      collection(handle: $handle) {
        id
        handle
        title
        description
        descriptionHtml
        seo {
          title
          description
        }
        image {
          ...ImageFields
        }
        products(
          first: $first
          after: $after
          last: $last
          before: $before
          sortKey: $sortKey
          reverse: $reverse
          filters: $filters
        ) {
          filters {
            id
            label
            type
            presentation
            values {
              id
              label
              count
              input
            }
          }
          pageInfo {
            hasNextPage
            hasPreviousPage
            startCursor
            endCursor
          }
          nodes {
            ...ProductCardFields
          }
        }
      }
    }
  `,
  [IMAGE_FRAGMENT, PRODUCT_CARD_FRAGMENT],
);

export const PRODUCT_BY_HANDLE_QUERY = gql(
  `
    query ProductByHandle(
      $handle: String!
      $selectedOptions: [SelectedOptionInput!]!
      $country: CountryCode
      $language: LanguageCode
    ) @inContext(country: $country, language: $language) {
      product(handle: $handle) {
        id
        handle
        title
        vendor
        productType
        tags
        availableForSale
        description
        descriptionHtml
        seo {
          title
          description
        }
        options {
          id
          name
          optionValues {
            id
            name
            swatch {
              color
              image {
                previewImage {
                  ...ImageFields
                }
              }
            }
          }
        }
        selectedOrFirstAvailableVariant(
          selectedOptions: $selectedOptions
          ignoreUnknownOptions: true
          caseInsensitiveMatch: true
        ) {
          id
          title
          sku
          barcode
          availableForSale
          quantityAvailable
          price {
            ...MoneyFields
          }
          compareAtPrice {
            ...MoneyFields
          }
          image {
            ...ImageFields
          }
          selectedOptions {
            name
            value
          }
        }
        variants(first: 100) {
          nodes {
            id
            title
            sku
            barcode
            availableForSale
            quantityAvailable
            price {
              ...MoneyFields
            }
            compareAtPrice {
              ...MoneyFields
            }
            image {
              ...ImageFields
            }
            selectedOptions {
              name
              value
            }
          }
        }
        media(first: 20) {
          nodes {
            __typename
            mediaContentType
            alt
            ... on MediaImage {
              id
              image {
                ...ImageFields
              }
            }
            ... on Video {
              id
              sources {
                url
                mimeType
                format
                height
                width
              }
            }
          }
        }
      }
    }
  `,
  [IMAGE_FRAGMENT, MONEY_FRAGMENT],
);

export const SEARCH_PRODUCTS_QUERY = gql(
  `
    query SearchProducts(
      $query: String!
      $first: Int
      $after: String
      $last: Int
      $before: String
      $sortKey: SearchSortKeys
      $reverse: Boolean
      $productFilters: [ProductFilter!]
      $country: CountryCode
      $language: LanguageCode
    ) @inContext(country: $country, language: $language) {
      search(
        query: $query
        first: $first
        after: $after
        last: $last
        before: $before
        sortKey: $sortKey
        reverse: $reverse
        productFilters: $productFilters
        types: [PRODUCT]
        unavailableProducts: SHOW
      ) {
        totalCount
        productFilters {
          id
          label
          type
          presentation
          values {
            id
            label
            count
            input
          }
        }
        pageInfo {
          hasNextPage
          hasPreviousPage
          startCursor
          endCursor
        }
        nodes {
          __typename
          ... on Product {
            ...ProductCardFields
          }
        }
      }
    }
  `,
  [PRODUCT_CARD_FRAGMENT],
);

export const SITEMAP_PRODUCTS_QUERY = gql(`
  query SitemapProducts($first: Int!, $after: String) {
    products(first: $first, after: $after) {
      pageInfo {
        hasNextPage
        endCursor
      }
      nodes {
        handle
        updatedAt
      }
    }
  }
`);

export const SITEMAP_COLLECTIONS_QUERY = gql(`
  query SitemapCollections($first: Int!, $after: String) {
    collections(first: $first, after: $after) {
      pageInfo {
        hasNextPage
        endCursor
      }
      nodes {
        handle
        updatedAt
      }
    }
  }
`);

export type ShopInfoData = NonNullable<StorefrontApi.ResultOf<typeof SHOP_INFO_QUERY>['shop']>;
export type MenuData = StorefrontApi.ResultOf<typeof MENU_QUERY>['menu'];
export type CollectionsPageData = StorefrontApi.ResultOf<typeof COLLECTIONS_QUERY>['collections'];
export type CollectionDetailData = StorefrontApi.ResultOf<
  typeof COLLECTION_BY_HANDLE_QUERY
>['collection'];
export type ProductCardData = NonNullable<CollectionDetailData>['products']['nodes'][number];
export type ProductDetailData = StorefrontApi.ResultOf<typeof PRODUCT_BY_HANDLE_QUERY>['product'];
export type SearchProductsData = StorefrontApi.ResultOf<typeof SEARCH_PRODUCTS_QUERY>['search'];
