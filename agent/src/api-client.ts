import axios from 'axios';

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:3001';

const client = axios.create({
  baseURL: BACKEND_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface Product {
  id: number;
  title: string;
  price: string;
  currency: string;
  availability: string;
  description?: string;
  image?: string;
  categories?: string[];
}

export interface SearchResponse {
  products: Product[];
  total: number;
  page: number;
  limit: number;
}

export interface CheckoutResponse {
  checkoutUrl: string;
  productId: number;
  quantity: number;
  expiresIn: number;
}

// API functions that the agent will call
export async function searchProducts(query?: string, limit: number = 5): Promise<SearchResponse> {
  const params: Record<string, string | number> = { limit };
  if (query) params.q = query;
  
  const response = await client.get<SearchResponse>('/products/search', { params });
  return response.data;
}

export async function getProduct(productId: number): Promise<{ product: Product }> {
  const response = await client.get<{ product: Product }>(`/products/${productId}`);
  return response.data;
}

export async function initiateCheckout(productId: number, quantity: number = 1): Promise<CheckoutResponse> {
  const response = await client.post<CheckoutResponse>('/checkout', {
    productId,
    quantity,
  });
  return response.data;
}

// Execute tool calls from Gemini
export async function executeTool(name: string, args: Record<string, unknown>): Promise<string> {
  try {
    switch (name) {
      case 'search_products': {
        const result = await searchProducts(
          args.query as string | undefined,
          (args.limit as number) || 5
        );
        return JSON.stringify(result, null, 2);
      }
      
      case 'get_product': {
        const result = await getProduct(args.productId as number);
        return JSON.stringify(result, null, 2);
      }
      
      case 'initiate_checkout': {
        const result = await initiateCheckout(
          args.productId as number,
          (args.quantity as number) || 1
        );
        return JSON.stringify(result, null, 2);
      }
      
      default:
        return JSON.stringify({ error: `Unknown tool: ${name}` });
    }
  } catch (error) {
    if (axios.isAxiosError(error)) {
      return JSON.stringify({
        error: error.response?.data || error.message,
      });
    }
    return JSON.stringify({ error: String(error) });
  }
}
