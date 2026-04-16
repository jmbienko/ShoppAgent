# Agent Commerce Control Plane (MVP)

## What is this?

This repository contains an MVP prototype that explores how AI shopping agents (e.g. Gemini) can interact with a real e-commerce store via structured APIs instead of crawling web pages.

The goal is to validate a simple but critical idea:

> **Can an AI agent reliably discover products and initiate real checkout using an API layer, not HTML?**

If the answer is yes, this unlocks a new category of agent-native commerce infrastructure.

---

## Project Structure

```
ShoppAgent/
├── src/                    # Frontend - React merchant dashboard (mockup)
│   ├── components/         # UI components, charts, layout
│   ├── pages/              # Dashboard pages (Overview, Agents, Safety, etc.)
│   └── data/               # Mock data for UI
│
├── backend/                # Backend API - Express + TypeScript
│   ├── src/
│   │   ├── routes/         # API endpoints (products, checkout)
│   │   ├── services/       # WooCommerce integration
│   │   └── types/          # TypeScript interfaces
│   └── .env                # WooCommerce credentials
│
└── agent/                  # AI Agent - Gemini-powered shopping assistant
    ├── src/
    │   ├── index.ts        # Interactive CLI agent
    │   ├── tools.ts        # Gemini function definitions
    │   └── api-client.ts   # Backend API client
    └── .env                # Gemini API key
```

| Component | Purpose | Tech Stack |
|-----------|---------|------------|
| **Frontend** | Merchant dashboard to monitor/control AI agents | React, Tailwind, Recharts |
| **Backend** | API layer between agents and WooCommerce | Express, TypeScript, Axios |
| **Agent** | AI shopping assistant that uses the API | Gemini API, Function Calling |

---

## Quick Start

### 1. Backend (required)
```bash
cd backend
cp .env.example .env          # Add your WooCommerce credentials
npm install && npm run dev    # Runs on http://localhost:3001
```

### 2. Frontend (optional - for dashboard UI)
```bash
cd ..                         # Back to root
npm install && npm run dev    # Runs on http://localhost:5173
```

### 3. AI Agent (optional - for Gemini integration)
```bash
cd agent
cp .env.example .env          # Add your Gemini API key
npm install && npm start      # Interactive shopping assistant
```

---

## Business Idea (High Level)

As AI agents become capable of shopping, merchants face a new problem:

- They don't control how agents browse their sites
- They can't enforce rules, limits, or safety
- Crawling HTML is fragile, slow, and unsafe for transactions

### The idea

Create a control layer between AI agents and e-commerce systems that:

- exposes clean, structured product data
- enables safe checkout initiation
- gives merchants visibility and control

**This MVP is the smallest possible version of that idea.**

---

## What this MVP is (and is not)

### This MVP proves

- AI agents can shop without crawling
- WooCommerce can support agent-driven checkout
- A backend "control plane" is technically viable

### This MVP does NOT try to solve

- payments
- fraud
- authentication
- multi-tenant SaaS
- analytics or optimization
- Google UCP full compliance

Those come later only if this works.

---

## Architecture Overview

```
AI Agent (Gemini)
   │
   │ tool calls (structured)
   ▼
Backend API (this repo)
   │
   │ WooCommerce REST API
   ▼
WooCommerce Store
```

The backend acts as a trusted intermediary:

- agents never crawl the shop
- agents never see raw WooCommerce APIs
- all commerce actions go through this layer

---

## Frontend (UI Concept)

The frontend (not implemented here) represents a merchant dashboard that would eventually allow:

- enabling/disabling agent checkout
- controlling which products agents can sell
- monitoring agent-driven orders
- setting limits and safety rules

For this MVP:

- the frontend is mocked only
- no UI logic is required to test the core idea

The backend is intentionally frontend-agnostic.

---

## Backend MVP Logic

The backend is a minimal Node.js + TypeScript API designed to be:

- easy for AI agents to use
- easy for developers to reason about
- safe by default

### Core responsibilities

#### 1. Product discovery

- Fetch products from WooCommerce via REST API
- Filter:
  - published products only
  - in-stock only
- Normalize product data into a clean schema:
  - id
  - title
  - price
  - currency
  - availability

Agents never parse HTML or guess prices.

#### 2. Product verification

- Retrieve a single product by ID
- Confirm availability before checkout
- Fail fast if product is invalid or unavailable

This prevents agents from acting on stale data.

#### 3. Checkout initiation

- Generate a real WooCommerce checkout URL
- Uses WooCommerce's add-to-cart checkout flow
- No payment handling in the backend
- User completes checkout directly in WooCommerce

This keeps the system simple and safe.

---

## API Endpoints (MVP)

| Endpoint | Purpose |
|----------|---------|
| `GET /products/search` | Agent product discovery |
| `GET /products/:id` | Product verification |
| `POST /checkout` | Checkout URL generation |

All responses are JSON only.
No HTML. No redirects. No scraping.

---

## AI Agent Integration

AI agents (e.g. Gemini) interact with this backend via tool calls.

Key principles:

- agents must prefer tools over browsing
- agents must not infer prices or availability
- checkout must always be initiated via the API

This repo is designed to plug directly into an agent tool schema.

---

## How to Test the MVP

1. Run the backend locally
2. Connect it to a real WooCommerce store
3. Define Gemini tools that map 1:1 to API endpoints
4. Ask the agent to:
   - find a product
   - verify it
   - initiate checkout
5. Complete checkout as a human user

**If a real order appears in WooCommerce → MVP success.**

---

## Why WooCommerce?

WooCommerce is used because:

- it's widely available
- it has a REST API
- it supports real checkout links
- it represents real merchant complexity

If this works with WooCommerce, it will work elsewhere.

---

## What this could become (if validated)

If this MVP succeeds, future iterations could include:

- merchant policies and limits
- agent-specific permissions
- analytics and monitoring
- UCP / agent protocol compliance
- multi-shop SaaS offering

None of that is built until the core loop is proven.

---

## Mental Model

> "This project turns a traditional e-commerce store into an API-native shop that AI agents can safely use."

---

## Status

**Experimental / MVP / Research prototype**

This repo exists to answer one question:

> **Is agent-native commerce technically and practically viable today?**
