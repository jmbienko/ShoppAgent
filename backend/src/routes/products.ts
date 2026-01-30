import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import type { WooCommerceService } from '../services/woocommerce.js';
import type { ProductSearchResponse, ProductResponse } from '../types/index.js';
import { Errors } from '../utils/errors.js';

// Validation schemas
const searchQuerySchema = z.object({
  q: z.string().optional(),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  page: z.coerce.number().int().min(1).default(1),
});

const productIdSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export function createProductRoutes(woocommerce: WooCommerceService): Router {
  const router = Router();

  /**
   * GET /products/search
   * Search for products available to AI agents
   */
  router.get(
    '/search',
    async (req: Request, res: Response<ProductSearchResponse>, next: NextFunction) => {
      try {
        // Validate query parameters
        const parseResult = searchQuerySchema.safeParse(req.query);
        if (!parseResult.success) {
          throw Errors.invalidRequest('Invalid query parameters', parseResult.error.format());
        }

        const { q, limit, page } = parseResult.data;

        // Fetch products from WooCommerce
        const { products, total } = await woocommerce.searchProducts({
          query: q,
          limit,
          page,
        });

        res.json({
          products,
          total,
          page,
          limit,
        });
      } catch (error) {
        next(error);
      }
    }
  );

  /**
   * GET /products/:id
   * Get a specific product by ID for verification before checkout
   */
  router.get(
    '/:id',
    async (req: Request, res: Response<ProductResponse>, next: NextFunction) => {
      try {
        // Validate product ID
        const parseResult = productIdSchema.safeParse(req.params);
        if (!parseResult.success) {
          throw Errors.invalidRequest('Invalid product ID', parseResult.error.format());
        }

        const { id } = parseResult.data;

        // Fetch product from WooCommerce
        const product = await woocommerce.getProduct(id);

        res.json({ product });
      } catch (error) {
        next(error);
      }
    }
  );

  return router;
}
