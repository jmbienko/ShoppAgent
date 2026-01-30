import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import type { WooCommerceService } from '../services/woocommerce.js';
import type { CheckoutRequest, CheckoutResponse } from '../types/index.js';
import { Errors } from '../utils/errors.js';

// Validation schema for checkout request
const checkoutRequestSchema = z.object({
  productId: z.number().int().positive(),
  quantity: z.number().int().min(1).max(99).default(1),
});

export function createCheckoutRoutes(woocommerce: WooCommerceService): Router {
  const router = Router();

  /**
   * POST /checkout
   * Initiate checkout and return a checkout URL
   * 
   * This endpoint:
   * 1. Verifies the product exists and is in stock
   * 2. Generates a WooCommerce checkout URL
   * 3. Returns the URL for the user to complete checkout
   * 
   * No payment processing happens here - the user completes
   * payment directly on the WooCommerce store.
   */
  router.post(
    '/',
    async (
      req: Request<object, CheckoutResponse, CheckoutRequest>,
      res: Response<CheckoutResponse>,
      next: NextFunction
    ) => {
      try {
        // Validate request body
        const parseResult = checkoutRequestSchema.safeParse(req.body);
        if (!parseResult.success) {
          throw Errors.invalidRequest('Invalid checkout request', parseResult.error.format());
        }

        const { productId, quantity } = parseResult.data;

        // Generate checkout URL (this also verifies the product)
        const checkoutUrl = await woocommerce.createCheckoutUrl(productId, quantity);

        res.json({
          checkoutUrl,
          productId,
          quantity,
          expiresIn: 3600, // URL is valid for 1 hour (cart session)
        });
      } catch (error) {
        next(error);
      }
    }
  );

  return router;
}
