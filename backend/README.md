# Agent Commerce Backend API

Minimal backend API that connects AI agents to WooCommerce stores.

## Quick Start

### 1. Install dependencies

```bash
cd backend
npm install
```

### 2. Configure environment

Copy the example environment file and fill in your WooCommerce credentials:

```bash
cp .env.example .env
```

Edit `.env` with your WooCommerce store details:

```env
WOOCOMMERCE_URL=https://your-store.com
WOOCOMMERCE_CONSUMER_KEY=ck_your_key
WOOCOMMERCE_CONSUMER_SECRET=cs_your_secret
PORT=3001
```

### 3. Run the server

Development mode (with hot reload):
```bash
npm run dev
```

Production mode:
```bash
npm run build
npm start
```

## API Endpoints

### GET /

API information and available endpoints.

### GET /health

Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "version": "1.0.0"
}
```

### GET /products/search

Search for products available to AI agents.

**Query Parameters:**
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| q | string | - | Search term |
| limit | number | 10 | Max results (1-100) |
| page | number | 1 | Page number |

**Example:**
```bash
curl "http://localhost:3001/products/search?q=shirt&limit=5"
```

**Response:**
```json
{
  "products": [
    {
      "id": 123,
      "title": "Blue T-Shirt",
      "price": "29.99",
      "currency": "USD",
      "availability": "in_stock",
      "image": "https://store.com/image.jpg"
    }
  ],
  "total": 42,
  "page": 1,
  "limit": 5
}
```

### GET /products/:id

Get a specific product by ID for verification before checkout.

**Example:**
```bash
curl "http://localhost:3001/products/123"
```

**Response:**
```json
{
  "product": {
    "id": 123,
    "title": "Blue T-Shirt",
    "price": "29.99",
    "currency": "USD",
    "availability": "in_stock",
    "description": "A comfortable blue t-shirt...",
    "image": "https://store.com/image.jpg",
    "sku": "BTS-001",
    "categories": ["Clothing", "T-Shirts"]
  }
}
```

### POST /checkout

Initiate checkout and get a checkout URL.

**Request Body:**
```json
{
  "productId": 123,
  "quantity": 1
}
```

**Example:**
```bash
curl -X POST "http://localhost:3001/checkout" \
  -H "Content-Type: application/json" \
  -d '{"productId": 123, "quantity": 1}'
```

**Response:**
```json
{
  "checkoutUrl": "https://store.com/checkout/?add-to-cart=123&quantity=1",
  "productId": 123,
  "quantity": 1,
  "expiresIn": 3600
}
```

## Error Responses

All errors return consistent JSON:

```json
{
  "error": {
    "code": "PRODUCT_NOT_FOUND",
    "message": "Product with ID 999 not found"
  }
}
```

**Error Codes:**
| Code | HTTP Status | Description |
|------|-------------|-------------|
| PRODUCT_NOT_FOUND | 404 | Product doesn't exist |
| PRODUCT_UNAVAILABLE | 400 | Product is out of stock |
| INVALID_REQUEST | 400 | Invalid request parameters |
| WOOCOMMERCE_ERROR | 502 | WooCommerce API error |
| INTERNAL_ERROR | 500 | Unexpected server error |

## WooCommerce Setup

1. Go to WooCommerce > Settings > Advanced > REST API
2. Click "Add key"
3. Set permissions to "Read" (Read/Write not needed for MVP)
4. Copy the Consumer Key and Consumer Secret
5. Add them to your `.env` file

**Requirements:**
- WooCommerce 3.5+ with REST API enabled
- HTTPS required for production
- Products must have `status: publish` and `stock_status: instock` to appear

## AI Agent Integration

This API is designed for AI agents (like Gemini) to use via tool calls.

**Agent Tool Schema Example:**

```json
{
  "name": "search_products",
  "description": "Search for products available to purchase",
  "parameters": {
    "type": "object",
    "properties": {
      "query": {
        "type": "string",
        "description": "Search term for products"
      },
      "limit": {
        "type": "integer",
        "description": "Maximum number of results"
      }
    }
  }
}
```

**Key Principles:**
- Agents should ALWAYS use these APIs instead of browsing
- Agents should NEVER infer prices - always verify via API
- Checkout should ALWAYS be initiated via POST /checkout

## Development

```bash
# Type checking
npm run typecheck

# Watch mode
npm run dev
```

## Project Structure

```
backend/
├── src/
│   ├── index.ts           # Express app entry point
│   ├── config.ts          # Environment configuration
│   ├── routes/
│   │   ├── products.ts    # Product endpoints
│   │   └── checkout.ts    # Checkout endpoint
│   ├── services/
│   │   └── woocommerce.ts # WooCommerce API client
│   ├── middleware/
│   │   └── errorHandler.ts # Error handling
│   ├── types/
│   │   └── index.ts       # TypeScript interfaces
│   └── utils/
│       └── errors.ts      # Error utilities
├── .env.example
├── package.json
├── tsconfig.json
└── README.md
```
