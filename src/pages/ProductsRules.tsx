import { useState } from 'react';
import { Package, Edit2, Trash2, Plus, AlertTriangle, Check } from 'lucide-react';
import { Header } from '../components/layout';
import { Card, CardHeader, Badge, Toggle, Button, Modal, Table } from '../components/ui';
import { productsData, rulesData } from '../data/mockData';

interface Product {
  id: number;
  name: string;
  sku: string;
  price: number;
  stock: number;
  margin: number;
  agentEnabled: boolean;
  category: string;
}

interface Rule {
  id: number;
  name: string;
  description: string;
  type: string;
  enabled: boolean;
}

const ruleTypeIcons: Record<string, string> = {
  inventory: '📦',
  pricing: '💰',
  product: '🏷️',
  checkout: '🛒',
};

export function ProductsRules() {
  const [products, setProducts] = useState<Product[]>(productsData);
  const [rules, setRules] = useState<Rule[]>(rulesData);
  const [showRuleModal, setShowRuleModal] = useState(false);

  const toggleProductAgent = (id: number) => {
    setProducts(
      products.map((product) =>
        product.id === id ? { ...product, agentEnabled: !product.agentEnabled } : product
      )
    );
  };

  const toggleRule = (id: number) => {
    setRules(
      rules.map((rule) =>
        rule.id === id ? { ...rule, enabled: !rule.enabled } : rule
      )
    );
  };

  const deleteRule = (id: number) => {
    setRules(rules.filter((rule) => rule.id !== id));
  };

  const productColumns = [
    {
      key: 'name',
      header: 'Product',
      render: (product: Product) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
            <Package className="w-5 h-5 text-slate-400" />
          </div>
          <div>
            <p className="font-medium text-slate-900">{product.name}</p>
            <p className="text-xs text-slate-500">{product.sku}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'price',
      header: 'Price',
      render: (product: Product) => (
        <span className="font-medium">${product.price.toFixed(2)}</span>
      ),
    },
    {
      key: 'stock',
      header: 'Stock',
      render: (product: Product) => (
        <div className="flex items-center gap-2">
          <span className={product.stock < 10 ? 'text-rose-600 font-medium' : ''}>
            {product.stock}
          </span>
          {product.stock < 10 && (
            <AlertTriangle className="w-4 h-4 text-rose-500" />
          )}
        </div>
      ),
    },
    {
      key: 'margin',
      header: 'Margin',
      render: (product: Product) => (
        <div className="flex items-center gap-2">
          <div className="w-16 h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full ${
                product.margin > 45 ? 'bg-emerald-500' : product.margin > 35 ? 'bg-amber-500' : 'bg-rose-500'
              }`}
              style={{ width: `${product.margin}%` }}
            />
          </div>
          <span className="text-sm text-slate-600">{product.margin}%</span>
        </div>
      ),
    },
    {
      key: 'agentEnabled',
      header: 'Agent Enabled',
      render: (product: Product) => (
        <Toggle
          enabled={product.agentEnabled}
          onChange={() => toggleProductAgent(product.id)}
          size="sm"
        />
      ),
    },
  ];

  return (
    <div>
      <Header title="Products & Rules" subtitle="Control what AI agents can sell and how" />

      <div className="p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Products Table */}
          <div className="lg:col-span-2">
            <Card padding="none">
              <div className="p-6 border-b border-slate-200">
                <CardHeader
                  title="Product Catalog"
                  subtitle={`${products.filter((p) => p.agentEnabled).length} of ${products.length} products enabled for agents`}
                />
              </div>
              <Table
                columns={productColumns}
                data={products}
                keyExtractor={(product) => product.id}
              />
            </Card>
          </div>

          {/* Rules Panel */}
          <div className="space-y-6">
            <Card>
              <CardHeader
                title="Agent Rules"
                subtitle="Automated restrictions"
                action={
                  <Button
                    variant="primary"
                    size="sm"
                    leftIcon={<Plus className="w-4 h-4" />}
                    onClick={() => setShowRuleModal(true)}
                  >
                    Add Rule
                  </Button>
                }
              />
              <div className="space-y-3">
                {rules.map((rule) => (
                  <div
                    key={rule.id}
                    className={`p-4 rounded-lg border ${
                      rule.enabled ? 'bg-white border-slate-200' : 'bg-slate-50 border-slate-100'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <span className="text-xl">{ruleTypeIcons[rule.type]}</span>
                        <div>
                          <h4 className="font-medium text-slate-900">{rule.name}</h4>
                          <p className="text-sm text-slate-500 mt-1">{rule.description}</p>
                        </div>
                      </div>
                      <Toggle
                        enabled={rule.enabled}
                        onChange={() => toggleRule(rule.id)}
                        size="sm"
                      />
                    </div>
                    <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-100">
                      <Button variant="ghost" size="sm" leftIcon={<Edit2 className="w-3 h-3" />}>
                        Edit
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        leftIcon={<Trash2 className="w-3 h-3" />}
                        onClick={() => deleteRule(rule.id)}
                        className="text-rose-600 hover:bg-rose-50"
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader title="Rule Summary" />
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Active rules</span>
                  <Badge variant="success">{rules.filter((r) => r.enabled).length}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Products blocked</span>
                  <Badge variant="warning">1</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Orders requiring approval</span>
                  <Badge variant="info">3</Badge>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Add Rule Modal */}
      <Modal
        isOpen={showRuleModal}
        onClose={() => setShowRuleModal(false)}
        title="Create New Rule"
        footer={
          <div className="flex justify-end gap-3">
            <Button variant="secondary" onClick={() => setShowRuleModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" leftIcon={<Check className="w-4 h-4" />}>
              Create Rule
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Rule Type
            </label>
            <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option value="inventory">Inventory Rule</option>
              <option value="pricing">Pricing Rule</option>
              <option value="product">Product Rule</option>
              <option value="checkout">Checkout Rule</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Rule Name
            </label>
            <input
              type="text"
              placeholder="e.g., Minimum Stock Threshold"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Condition
            </label>
            <div className="flex gap-2">
              <select className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <option>Stock level</option>
                <option>Discount percentage</option>
                <option>Order value</option>
                <option>Product category</option>
              </select>
              <select className="w-24 px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <option>&gt;</option>
                <option>&lt;</option>
                <option>=</option>
                <option>≥</option>
                <option>≤</option>
              </select>
              <input
                type="number"
                placeholder="10"
                className="w-24 px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Action
            </label>
            <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option>Block agent sales</option>
              <option>Require approval</option>
              <option>Send notification</option>
              <option>Apply discount limit</option>
            </select>
          </div>
        </div>
      </Modal>
    </div>
  );
}
