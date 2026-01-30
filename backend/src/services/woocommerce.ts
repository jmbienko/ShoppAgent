import axios, { AxiosInstance, AxiosError } from 'axios';
import type { Config, Product, WooCommerceProduct } from '../types/index.js';
import { Errors } from '../utils/errors.js';

export class WooCommerceService {
  private client: AxiosInstance;
  private storeUrl: string;

  constructor(config: Config['woocommerce']) {
    this.storeUrl = config.url.replace(/\/$/, ''); // Remove trailing slash
    
    this.client = axios.create({
      baseURL: `${this.storeUrl}/wp-json/wc/v3`,
      auth: {
        username: config.consumerKey,
        password: config.consumerSecret,
      },
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 10000, // 10 second timeout
    });
  }

  /**
   * Normalize WooCommerce product to our clean schema
   */
  private normalizeProduct(wcProduct: WooCommerceProduct): Product {
    return {
      id: wcProduct.id,
      title: wcProduct.name,
      price: wcProduct.price,
      currency: 'USD', // WooCommerce doesn't include currency in product response
      availability: this.mapStockStatus(wcProduct.stock_status),
      description: this.stripHtml(wcProduct.description),
      shortDescription: this.stripHtml(wcProduct.short_description),
      image: wcProduct.images[0]?.src,
      sku: wcProduct.sku || undefined,
      categories: wcProduct.categories.map((c) => c.name),
    };
  }

  /**
   * Map WooCommerce stock status to our availability enum
   */
  private mapStockStatus(status: WooCommerceProduct['stock_status']): Product['availability'] {
    const mapping: Record<WooCommerceProduct['stock_status'], Product['availability']> = {
      instock: 'in_stock',
      outofstock: 'out_of_stock',
      onbackorder: 'on_backorder',
    };
    return mapping[status] || 'out_of_stock';
  }

  /**
   * Strip HTML tags from description
   */
  private stripHtml(html: string): string {
    return html.replace(/<[^>]*>/g, '').trim();
  }

  /**
   * Handle axios errors and convert to ApiError
   */
  private handleError(error: unknown): never {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError;
      
      if (axiosError.response) {
        const status = axiosError.response.status;
        const data = axiosError.response.data;
        
        if (status === 404) {
          throw Errors.productNotFound(0);
        }
        
        throw Errors.wooCommerceError(
          `Request failed with status ${status}`,
          data
        );
      }
      
      if (axiosError.code === 'ECONNREFUSED') {
        throw Errors.wooCommerceError('Unable to connect to WooCommerce store');
      }
      
      if (axiosError.code === 'ETIMEDOUT') {
        throw Errors.wooCommerceError('Request to WooCommerce timed out');
      }
      
      throw Errors.wooCommerceError(axiosError.message);
    }
    
    throw Errors.internalError('Unknown error occurred');
  }

  /**
   * Search products with optional query and filters
   */
  async searchProducts(options: {
    query?: string;
    limit?: number;
    page?: number;
  } = {}): Promise<{ products: Product[]; total: number }> {
    const { query, limit = 10, page = 1 } = options;

    try {
      const response = await this.client.get<WooCommerceProduct[]>('/products', {
        params: {
          status: 'publish',
          stock_status: 'instock',
          per_page: limit,
          page,
          ...(query && { search: query }),
        },
      });

      const total = parseInt(response.headers['x-wp-total'] || '0', 10);
      const products = response.data.map((p) => this.normalizeProduct(p));

      return { products, total };
    } catch (error) {
      this.handleError(error);
    }
  }

  /**
   * Get a single product by ID
   */
  async getProduct(productId: number): Promise<Product> {
    try {
      const response = await this.client.get<WooCommerceProduct>(`/products/${productId}`);
      const product = this.normalizeProduct(response.data);

      // Check if product is available
      if (product.availability === 'out_of_stock') {
        throw Errors.productUnavailable(productId);
      }

      return product;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        throw Errors.productNotFound(productId);
      }
      this.handleError(error);
    }
  }

  /**
   * Verify product availability and generate checkout URL
   */
  async createCheckoutUrl(productId: number, quantity: number): Promise<string> {
    // First verify the product exists and is in stock
    const product = await this.getProduct(productId);

    if (product.availability !== 'in_stock') {
      throw Errors.productUnavailable(productId);
    }

    // Generate WooCommerce add-to-cart checkout URL
    // This URL adds the product to cart and redirects to checkout
    const checkoutUrl = new URL(`${this.storeUrl}/checkout/`);
    checkoutUrl.searchParams.set('add-to-cart', productId.toString());
    checkoutUrl.searchParams.set('quantity', quantity.toString());

    return checkoutUrl.toString();
  }
}
