import express from 'express';
import cors from 'cors';
import { loadConfig } from './config.js';
import { WooCommerceService } from './services/woocommerce.js';
import { createProductRoutes } from './routes/products.js';
import { createCheckoutRoutes } from './routes/checkout.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

// Load configuration
const config = loadConfig();

// Initialize services
const woocommerce = new WooCommerceService(config.woocommerce);

// Create Express app
const app = express();

// Middleware
app.use(cors({
  origin: config.cors.origins,
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type'],
}));
app.use(express.json());

// Health check endpoint
app.get('/health', (_req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    version: '1.0.0',
  });
});

// API info endpoint
app.get('/', (_req, res) => {
  res.json({
    name: 'Agent Commerce Control Plane API',
    version: '1.0.0',
    description: 'API for AI agents to discover products and initiate checkout',
    endpoints: {
      'GET /products/search': 'Search for products (query params: q, limit, page)',
      'GET /products/:id': 'Get a specific product by ID',
      'POST /checkout': 'Initiate checkout (body: { productId, quantity })',
      'GET /health': 'Health check endpoint',
    },
  });
});

// Mount routes
app.use('/products', createProductRoutes(woocommerce));
app.use('/checkout', createCheckoutRoutes(woocommerce));

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

// Start server
const port = config.server.port;
app.listen(port, () => {
  console.log(`
╔═══════════════════════════════════════════════════════════╗
║     Agent Commerce Control Plane API                       ║
╠═══════════════════════════════════════════════════════════╣
║  Server running at: http://localhost:${port}                  ║
║  Environment: ${config.server.nodeEnv.padEnd(42)}║
║  WooCommerce: ${config.woocommerce.url.substring(0, 40).padEnd(42)}║
╚═══════════════════════════════════════════════════════════╝

Available endpoints:
  GET  /                    - API info
  GET  /health              - Health check
  GET  /products/search     - Search products
  GET  /products/:id        - Get product by ID
  POST /checkout            - Initiate checkout
`);
});

export { app };
