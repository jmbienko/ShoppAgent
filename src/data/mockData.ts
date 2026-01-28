// KPI Data
export const kpiData = {
  revenue: { value: 847293, change: 12.4, trend: 'up' as const },
  orders: { value: 2341, change: 8.7, trend: 'up' as const },
  activeAgents: { value: 4, change: 0, trend: 'neutral' as const },
  conversionRate: { value: 3.2, change: -0.4, trend: 'down' as const },
};

// Revenue over time data
export const revenueData = [
  { date: 'Jan 1', revenue: 42000, orders: 156 },
  { date: 'Jan 8', revenue: 55000, orders: 198 },
  { date: 'Jan 15', revenue: 48000, orders: 175 },
  { date: 'Jan 22', revenue: 72000, orders: 267 },
  { date: 'Jan 29', revenue: 68000, orders: 245 },
  { date: 'Feb 5', revenue: 85000, orders: 312 },
  { date: 'Feb 12', revenue: 92000, orders: 340 },
  { date: 'Feb 19', revenue: 78000, orders: 289 },
  { date: 'Feb 26', revenue: 105000, orders: 389 },
  { date: 'Mar 5', revenue: 98000, orders: 362 },
  { date: 'Mar 12', revenue: 112000, orders: 415 },
  { date: 'Mar 19', revenue: 92293, orders: 341 },
];

// Orders by agent data
export const ordersByAgentData = [
  { name: 'Gemini', orders: 856, color: '#4F46E5' },
  { name: 'ChatGPT', orders: 623, color: '#10B981' },
  { name: 'Google UCP', orders: 512, color: '#F59E0B' },
  { name: 'Internal Bot', orders: 350, color: '#6366F1' },
];

// Alerts data
export const alertsData = [
  {
    id: 1,
    title: 'Agent spending spike detected',
    description: 'Gemini agent orders increased 340% in the last hour. Review for anomalies.',
    variant: 'warning' as const,
    timestamp: '2 minutes ago',
  },
  {
    id: 2,
    title: 'Low stock product still enabled for agents',
    description: 'Wireless Earbuds Pro has only 3 units left but agents can still recommend it.',
    variant: 'warning' as const,
    timestamp: '15 minutes ago',
  },
  {
    id: 3,
    title: 'New agent connection request',
    description: 'Amazon Alexa Shopping wants to connect to your catalog.',
    variant: 'info' as const,
    timestamp: '1 hour ago',
  },
];

// Agents data
export const agentsData = [
  {
    id: 1,
    name: 'Gemini Shopping',
    icon: '✨',
    status: 'active' as const,
    actions: ['view', 'recommend', 'checkout'],
    spendLimit: 5000,
    dailySpent: 3420,
    lastActivity: '2 min ago',
    ordersToday: 47,
  },
  {
    id: 2,
    name: 'ChatGPT Commerce',
    icon: '🤖',
    status: 'active' as const,
    actions: ['view', 'recommend', 'checkout'],
    spendLimit: 10000,
    dailySpent: 7850,
    lastActivity: '5 min ago',
    ordersToday: 89,
  },
  {
    id: 3,
    name: 'Google UCP',
    icon: '🔍',
    status: 'active' as const,
    actions: ['view', 'recommend'],
    spendLimit: 3000,
    dailySpent: 1200,
    lastActivity: '12 min ago',
    ordersToday: 23,
  },
  {
    id: 4,
    name: 'Internal Bot',
    icon: '🏢',
    status: 'paused' as const,
    actions: ['view'],
    spendLimit: 1000,
    dailySpent: 0,
    lastActivity: '3 days ago',
    ordersToday: 0,
  },
];

// Products data
export const productsData = [
  {
    id: 1,
    name: 'Wireless Earbuds Pro',
    sku: 'WEP-001',
    price: 149.99,
    stock: 3,
    margin: 42,
    agentEnabled: true,
    category: 'Electronics',
  },
  {
    id: 2,
    name: 'Smart Watch Series 5',
    sku: 'SWS-005',
    price: 299.99,
    stock: 156,
    margin: 35,
    agentEnabled: true,
    category: 'Electronics',
  },
  {
    id: 3,
    name: 'Organic Coffee Beans 1kg',
    sku: 'OCB-100',
    price: 24.99,
    stock: 890,
    margin: 55,
    agentEnabled: true,
    category: 'Food & Beverage',
  },
  {
    id: 4,
    name: 'Premium Yoga Mat',
    sku: 'PYM-200',
    price: 79.99,
    stock: 234,
    margin: 48,
    agentEnabled: true,
    category: 'Sports',
  },
  {
    id: 5,
    name: 'Leather Messenger Bag',
    sku: 'LMB-300',
    price: 189.99,
    stock: 67,
    margin: 52,
    agentEnabled: false,
    category: 'Fashion',
  },
  {
    id: 6,
    name: 'Bluetooth Speaker Max',
    sku: 'BSM-400',
    price: 119.99,
    stock: 445,
    margin: 38,
    agentEnabled: true,
    category: 'Electronics',
  },
];

// Rules data
export const rulesData = [
  {
    id: 1,
    name: 'Stock Threshold',
    description: 'Allow agents to sell products only if stock > 10',
    type: 'inventory',
    enabled: true,
  },
  {
    id: 2,
    name: 'Discount Limit',
    description: 'Disallow discounts above 25%',
    type: 'pricing',
    enabled: true,
  },
  {
    id: 3,
    name: 'Bundle Restriction',
    description: 'Restrict agents from selling bundles',
    type: 'product',
    enabled: false,
  },
  {
    id: 4,
    name: 'Subscription Block',
    description: 'Prevent agents from selling subscription products',
    type: 'product',
    enabled: true,
  },
  {
    id: 5,
    name: 'High-Value Approval',
    description: 'Require approval for orders above $500',
    type: 'checkout',
    enabled: true,
  },
];

// Orders data
export const ordersData = [
  {
    id: 'ORD-2847',
    agent: 'Gemini Shopping',
    customer: 'Alice Johnson',
    amount: 234.50,
    status: 'completed' as const,
    channel: 'Google UCP',
    items: 3,
    timestamp: '10 min ago',
    decisionPath: [
      { step: 'Query received', detail: 'User asked for wireless earbuds under $200' },
      { step: 'Products matched', detail: 'Found 4 matching products' },
      { step: 'Recommendation made', detail: 'Selected Wireless Earbuds Pro based on rating and margin' },
      { step: 'Checkout initiated', detail: 'User confirmed purchase' },
      { step: 'Order completed', detail: 'Payment processed successfully' },
    ],
  },
  {
    id: 'ORD-2846',
    agent: 'ChatGPT Commerce',
    customer: 'Bob Smith',
    amount: 89.99,
    status: 'processing' as const,
    channel: 'Direct API',
    items: 1,
    timestamp: '25 min ago',
    decisionPath: [
      { step: 'Query received', detail: 'User looking for yoga equipment' },
      { step: 'Products matched', detail: 'Found 8 matching products' },
      { step: 'Recommendation made', detail: 'Selected Premium Yoga Mat' },
      { step: 'Checkout initiated', detail: 'User confirmed purchase' },
      { step: 'Processing', detail: 'Awaiting payment confirmation' },
    ],
  },
  {
    id: 'ORD-2845',
    agent: 'Google UCP',
    customer: 'Carol Davis',
    amount: 549.98,
    status: 'pending_approval' as const,
    channel: 'Google UCP',
    items: 2,
    timestamp: '45 min ago',
    decisionPath: [
      { step: 'Query received', detail: 'User searching for smart watches' },
      { step: 'Products matched', detail: 'Found 3 matching products' },
      { step: 'Recommendation made', detail: 'Selected Smart Watch Series 5' },
      { step: 'High value detected', detail: 'Order exceeds $500 threshold' },
      { step: 'Awaiting approval', detail: 'Requires human review' },
    ],
  },
  {
    id: 'ORD-2844',
    agent: 'Gemini Shopping',
    customer: 'David Wilson',
    amount: 74.97,
    status: 'completed' as const,
    channel: 'Google UCP',
    items: 3,
    timestamp: '1 hour ago',
    decisionPath: [
      { step: 'Query received', detail: 'User asked for coffee recommendations' },
      { step: 'Products matched', detail: 'Found 6 matching products' },
      { step: 'Recommendation made', detail: 'Selected Organic Coffee Beans' },
      { step: 'Upsell offered', detail: 'Suggested quantity bundle' },
      { step: 'Order completed', detail: 'Payment processed successfully' },
    ],
  },
  {
    id: 'ORD-2843',
    agent: 'ChatGPT Commerce',
    customer: 'Eve Martinez',
    amount: 119.99,
    status: 'failed' as const,
    channel: 'Direct API',
    items: 1,
    timestamp: '2 hours ago',
    decisionPath: [
      { step: 'Query received', detail: 'User looking for speakers' },
      { step: 'Products matched', detail: 'Found 2 matching products' },
      { step: 'Recommendation made', detail: 'Selected Bluetooth Speaker Max' },
      { step: 'Checkout initiated', detail: 'User confirmed purchase' },
      { step: 'Payment failed', detail: 'Card declined' },
    ],
  },
];

// Safety limits data
export const safetyLimitsData = {
  globalKillSwitch: false,
  perAgentLimits: [
    { agentId: 1, name: 'Gemini Shopping', maxOrderValue: 500, dailySpendCap: 5000, rateLimit: 100 },
    { agentId: 2, name: 'ChatGPT Commerce', maxOrderValue: 750, dailySpendCap: 10000, rateLimit: 150 },
    { agentId: 3, name: 'Google UCP', maxOrderValue: 300, dailySpendCap: 3000, rateLimit: 50 },
    { agentId: 4, name: 'Internal Bot', maxOrderValue: 200, dailySpendCap: 1000, rateLimit: 25 },
  ],
  hitlThreshold: 500,
  hitlEnabled: true,
};

// Anomalies data
export const anomaliesData = [
  {
    id: 1,
    type: 'spike',
    title: 'Sudden order spike',
    description: 'Gemini placed 47 orders in the last hour (avg: 12/hr)',
    severity: 'high' as const,
    timestamp: '5 min ago',
  },
  {
    id: 2,
    type: 'unusual',
    title: 'Unusual product selection',
    description: 'ChatGPT recommending low-margin products 3x more than usual',
    severity: 'medium' as const,
    timestamp: '30 min ago',
  },
  {
    id: 3,
    type: 'pattern',
    title: 'Repetitive checkout pattern',
    description: 'Same product ordered 15 times by different users via Google UCP',
    severity: 'low' as const,
    timestamp: '2 hours ago',
  },
];

// Analytics comparison data
export const analyticsComparisonData = [
  { metric: 'Conversion Rate', agent: 3.2, human: 2.8 },
  { metric: 'Avg Order Value', agent: 156, human: 142 },
  { metric: 'Return Rate', agent: 4.2, human: 6.8 },
  { metric: 'Cart Abandon', agent: 18, human: 32 },
];

// Top products by agents
export const topAgentProductsData = [
  { rank: 1, name: 'Wireless Earbuds Pro', agent: 'Gemini', sales: 234, revenue: 35066 },
  { rank: 2, name: 'Smart Watch Series 5', agent: 'ChatGPT', sales: 189, revenue: 56698 },
  { rank: 3, name: 'Organic Coffee Beans', agent: 'Google UCP', sales: 456, revenue: 11395 },
  { rank: 4, name: 'Premium Yoga Mat', agent: 'Gemini', sales: 178, revenue: 14238 },
  { rank: 5, name: 'Bluetooth Speaker Max', agent: 'ChatGPT', sales: 145, revenue: 17399 },
];

// Checkout funnel data
export const checkoutFunnelData = [
  { name: 'Product Views', value: 45230, percentage: 100 },
  { name: 'Added to Cart', value: 12450, percentage: 27.5 },
  { name: 'Checkout Started', value: 8920, percentage: 71.6 },
  { name: 'Payment Entered', value: 6340, percentage: 71.1 },
  { name: 'Order Completed', value: 5890, percentage: 92.9 },
];

// Margin impact data
export const marginImpactData = [
  { category: 'Electronics', agentMargin: 38, directMargin: 35 },
  { category: 'Fashion', agentMargin: 45, directMargin: 48 },
  { category: 'Food', agentMargin: 52, directMargin: 50 },
  { category: 'Sports', agentMargin: 44, directMargin: 42 },
  { category: 'Home', agentMargin: 41, directMargin: 39 },
];

// Integrations data
export const integrationsData = [
  {
    id: 1,
    name: 'Google Merchant Center',
    description: 'Universal Commerce Protocol (UCP)',
    status: 'connected' as const,
    lastSync: '2 min ago',
    icon: '🔍',
  },
  {
    id: 2,
    name: 'Shopify',
    description: 'E-commerce platform',
    status: 'connected' as const,
    lastSync: '5 min ago',
    icon: '🛒',
  },
  {
    id: 3,
    name: 'Stripe',
    description: 'Payment processing',
    status: 'connected' as const,
    lastSync: '1 min ago',
    icon: '💳',
  },
  {
    id: 4,
    name: 'WooCommerce',
    description: 'WordPress e-commerce',
    status: 'disconnected' as const,
    lastSync: 'Never',
    icon: '🔌',
  },
  {
    id: 5,
    name: 'PayPal',
    description: 'Payment processing',
    status: 'connected' as const,
    lastSync: '3 min ago',
    icon: '💰',
  },
];

// Webhook data
export const webhooksData = [
  { event: 'order.created', url: 'https://api.example.com/webhooks/orders', status: 'active', lastTriggered: '2 min ago' },
  { event: 'order.completed', url: 'https://api.example.com/webhooks/orders', status: 'active', lastTriggered: '5 min ago' },
  { event: 'agent.connected', url: 'https://api.example.com/webhooks/agents', status: 'active', lastTriggered: '3 days ago' },
  { event: 'limit.exceeded', url: 'https://api.example.com/webhooks/alerts', status: 'inactive', lastTriggered: 'Never' },
];

// Audit logs data
export const auditLogsData = [
  { id: 1, action: 'Agent limit updated', user: 'John Doe', target: 'Gemini Shopping', timestamp: '10 min ago' },
  { id: 2, action: 'Rule created', user: 'Jane Smith', target: 'Stock Threshold', timestamp: '1 hour ago' },
  { id: 3, action: 'Product disabled', user: 'John Doe', target: 'Leather Messenger Bag', timestamp: '2 hours ago' },
  { id: 4, action: 'Kill switch toggled', user: 'Admin', target: 'Global', timestamp: '1 day ago' },
  { id: 5, action: 'Integration connected', user: 'Jane Smith', target: 'Shopify', timestamp: '3 days ago' },
];

// Team members data
export const teamMembersData = [
  { id: 1, name: 'John Doe', email: 'john@acmecommerce.com', role: 'Admin', lastActive: '2 min ago' },
  { id: 2, name: 'Jane Smith', email: 'jane@acmecommerce.com', role: 'Manager', lastActive: '1 hour ago' },
  { id: 3, name: 'Bob Johnson', email: 'bob@acmecommerce.com', role: 'Analyst', lastActive: '3 hours ago' },
  { id: 4, name: 'Alice Brown', email: 'alice@acmecommerce.com', role: 'Viewer', lastActive: '1 day ago' },
];
