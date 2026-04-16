import type { FunctionDeclaration } from '@google/generative-ai';

// Tool definitions for Gemini function calling
export const shoppingTools: FunctionDeclaration[] = [
  {
    name: 'search_products',
    description: 'Search for products available in the store. Use this to find products based on what the user is looking for.',
    parameters: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Search term to find products (e.g., "coffee", "gift set", "chocolate")',
        },
        limit: {
          type: 'number',
          description: 'Maximum number of products to return (default: 5)',
        },
      },
      required: [],
    },
  },
  {
    name: 'get_product',
    description: 'Get detailed information about a specific product by its ID. Use this to verify product details before checkout.',
    parameters: {
      type: 'object',
      properties: {
        productId: {
          type: 'number',
          description: 'The unique ID of the product to retrieve',
        },
      },
      required: ['productId'],
    },
  },
  {
    name: 'initiate_checkout',
    description: 'Start the checkout process for a product. This generates a checkout URL that the user can use to complete their purchase.',
    parameters: {
      type: 'object',
      properties: {
        productId: {
          type: 'number',
          description: 'The ID of the product to purchase',
        },
        quantity: {
          type: 'number',
          description: 'Number of items to purchase (default: 1)',
        },
      },
      required: ['productId'],
    },
  },
];
