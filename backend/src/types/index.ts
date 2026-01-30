// Product types for the API response (normalized from WooCommerce)
export interface Product {
  id: number;
  title: string;
  price: string;
  currency: string;
  availability: 'in_stock' | 'out_of_stock' | 'on_backorder';
  description?: string;
  shortDescription?: string;
  image?: string;
  sku?: string;
  categories?: string[];
}

// Search response
export interface ProductSearchResponse {
  products: Product[];
  total: number;
  page: number;
  limit: number;
}

// Single product response
export interface ProductResponse {
  product: Product;
}

// Checkout request
export interface CheckoutRequest {
  productId: number;
  quantity: number;
}

// Checkout response
export interface CheckoutResponse {
  checkoutUrl: string;
  productId: number;
  quantity: number;
  expiresIn: number; // seconds
}

// Error response
export interface ErrorResponse {
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}

// Error codes
export const ErrorCodes = {
  PRODUCT_NOT_FOUND: 'PRODUCT_NOT_FOUND',
  PRODUCT_UNAVAILABLE: 'PRODUCT_UNAVAILABLE',
  INVALID_REQUEST: 'INVALID_REQUEST',
  WOOCOMMERCE_ERROR: 'WOOCOMMERCE_ERROR',
  INTERNAL_ERROR: 'INTERNAL_ERROR',
} as const;

export type ErrorCode = (typeof ErrorCodes)[keyof typeof ErrorCodes];

// WooCommerce API types (raw response from WC REST API)
export interface WooCommerceProduct {
  id: number;
  name: string;
  slug: string;
  status: string;
  description: string;
  short_description: string;
  sku: string;
  price: string;
  regular_price: string;
  sale_price: string;
  stock_status: 'instock' | 'outofstock' | 'onbackorder';
  stock_quantity: number | null;
  manage_stock: boolean;
  categories: Array<{ id: number; name: string; slug: string }>;
  images: Array<{ id: number; src: string; alt: string }>;
  permalink: string;
}

// Environment config type
export interface Config {
  woocommerce: {
    url: string;
    consumerKey: string;
    consumerSecret: string;
  };
  server: {
    port: number;
    nodeEnv: string;
  };
  cors: {
    origins: string[];
  };
}
