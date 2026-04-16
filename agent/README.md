# Gemini Shopping Agent

An AI-powered shopping assistant that uses Google's Gemini to help customers find and purchase products through the Agent Commerce API.

## Setup

### 1. Install dependencies

```bash
cd agent
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Edit `.env` and add your Gemini API key:

```env
GEMINI_API_KEY=your_key_here
BACKEND_URL=http://localhost:3001
```

Get a Gemini API key from: https://aistudio.google.com/app/apikey

### 3. Make sure the backend is running

```bash
cd ../backend
npm run dev
```

### 4. Start the agent

```bash
cd ../agent
npm start
```

## How It Works

The agent uses Gemini's function calling capability to interact with your e-commerce backend:

```
User: "I'm looking for coffee"
      ↓
Gemini decides to call search_products("coffee")
      ↓
Agent executes: GET /products/search?q=coffee
      ↓
Results returned to Gemini
      ↓
Gemini: "I found 3 coffee products..."
```

## Available Tools

| Tool | Description | Backend Endpoint |
|------|-------------|------------------|
| `search_products` | Find products by search term | GET /products/search |
| `get_product` | Get product details by ID | GET /products/:id |
| `initiate_checkout` | Generate checkout URL | POST /checkout |

## Example Conversation

```
👤 You: What products do you have?

🔧 Calling tool: search_products
   Args: {"limit":5}

🤖 Assistant: Here are some products available:

1. **Zestaw świąteczny z herbatą** - 109.76 USD
   A holiday gift set with tea, honey, chocolate, and gingerbread.

2. **Zestaw świąteczny z kawą** - 78.86 USD
   A coffee lover's holiday set with fresh roasted coffee and treats.

Would you like more details about any of these?

👤 You: I'll take the tea set

🔧 Calling tool: get_product
   Args: {"productId":17222}

🔧 Calling tool: initiate_checkout
   Args: {"productId":17222,"quantity":1}

🤖 Assistant: Great choice! I've prepared your checkout:

**Zestaw świąteczny z herbatą** - 109.76 USD

Here's your checkout link:
https://halisek.pl/checkout/?add-to-cart=17222&quantity=1

Click the link to complete your purchase!
```

## Architecture

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   User      │────▶│   Gemini    │────▶│  Backend    │
│  (Terminal) │◀────│   Agent     │◀────│    API      │
└─────────────┘     └─────────────┘     └─────────────┘
                          │                    │
                    Function Calls       WooCommerce
                    (Tools)              REST API
```
