import { useState } from 'react';
import { Filter, ChevronRight, CheckCircle, Clock, AlertCircle, XCircle, Ban } from 'lucide-react';
import { Header } from '../components/layout';
import { Card, CardHeader, Badge, Button, Table } from '../components/ui';
import { ordersData } from '../data/mockData';

interface Order {
  id: string;
  agent: string;
  customer: string;
  amount: number;
  status: 'completed' | 'processing' | 'pending_approval' | 'failed';
  channel: string;
  items: number;
  timestamp: string;
  decisionPath: Array<{ step: string; detail: string }>;
}

const statusConfig = {
  completed: { label: 'Completed', variant: 'success' as const, icon: CheckCircle },
  processing: { label: 'Processing', variant: 'info' as const, icon: Clock },
  pending_approval: { label: 'Pending Approval', variant: 'warning' as const, icon: AlertCircle },
  failed: { label: 'Failed', variant: 'danger' as const, icon: XCircle },
};

export function OrdersCheckout() {
  const [orders] = useState<Order[]>(ordersData);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [filters, setFilters] = useState({
    agent: 'all',
    status: 'all',
    channel: 'all',
  });

  const filteredOrders = orders.filter((order) => {
    if (filters.agent !== 'all' && order.agent !== filters.agent) return false;
    if (filters.status !== 'all' && order.status !== filters.status) return false;
    if (filters.channel !== 'all' && order.channel !== filters.channel) return false;
    return true;
  });

  const uniqueAgents = [...new Set(orders.map((o) => o.agent))];
  const uniqueChannels = [...new Set(orders.map((o) => o.channel))];

  const columns = [
    {
      key: 'id',
      header: 'Order ID',
      render: (order: Order) => (
        <span className="font-mono text-sm font-medium text-indigo-600">{order.id}</span>
      ),
    },
    {
      key: 'agent',
      header: 'Agent',
      render: (order: Order) => <span className="font-medium">{order.agent}</span>,
    },
    {
      key: 'customer',
      header: 'Customer',
      render: (order: Order) => order.customer,
    },
    {
      key: 'amount',
      header: 'Amount',
      render: (order: Order) => (
        <span className="font-medium">${order.amount.toFixed(2)}</span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (order: Order) => {
        const config = statusConfig[order.status];
        return (
          <Badge variant={config.variant} dot>
            {config.label}
          </Badge>
        );
      },
    },
    {
      key: 'channel',
      header: 'Channel',
      render: (order: Order) => (
        <span className="text-sm text-slate-600">{order.channel}</span>
      ),
    },
    {
      key: 'timestamp',
      header: 'Time',
      render: (order: Order) => (
        <span className="text-sm text-slate-500">{order.timestamp}</span>
      ),
    },
    {
      key: 'actions',
      header: '',
      render: (order: Order) => (
        <Button
          variant="ghost"
          size="sm"
          rightIcon={<ChevronRight className="w-4 h-4" />}
          onClick={() => setSelectedOrder(order)}
        >
          Details
        </Button>
      ),
    },
  ];

  return (
    <div>
      <Header title="Orders & Checkout" subtitle="Track and manage agent-processed orders" />

      <div className="p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Orders Table */}
          <div className={selectedOrder ? 'lg:col-span-2' : 'lg:col-span-3'}>
            <Card padding="none">
              <div className="p-6 border-b border-slate-200">
                <CardHeader
                  title="Recent Orders"
                  subtitle={`${filteredOrders.length} orders`}
                />
                
                {/* Filters */}
                <div className="flex items-center gap-4 mt-4">
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Filter className="w-4 h-4" />
                    <span>Filters:</span>
                  </div>
                  
                  <select
                    value={filters.agent}
                    onChange={(e) => setFilters({ ...filters, agent: e.target.value })}
                    className="px-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="all">All Agents</option>
                    {uniqueAgents.map((agent) => (
                      <option key={agent} value={agent}>{agent}</option>
                    ))}
                  </select>

                  <select
                    value={filters.status}
                    onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                    className="px-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="all">All Statuses</option>
                    <option value="completed">Completed</option>
                    <option value="processing">Processing</option>
                    <option value="pending_approval">Pending Approval</option>
                    <option value="failed">Failed</option>
                  </select>

                  <select
                    value={filters.channel}
                    onChange={(e) => setFilters({ ...filters, channel: e.target.value })}
                    className="px-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="all">All Channels</option>
                    {uniqueChannels.map((channel) => (
                      <option key={channel} value={channel}>{channel}</option>
                    ))}
                  </select>

                  {(filters.agent !== 'all' || filters.status !== 'all' || filters.channel !== 'all') && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setFilters({ agent: 'all', status: 'all', channel: 'all' })}
                    >
                      Clear filters
                    </Button>
                  )}
                </div>
              </div>
              
              <Table
                columns={columns}
                data={filteredOrders}
                keyExtractor={(order) => order.id}
              />
            </Card>
          </div>

          {/* Order Detail Panel */}
          {selectedOrder && (
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-slate-900">{selectedOrder.id}</h3>
                    <p className="text-sm text-slate-500">{selectedOrder.timestamp}</p>
                  </div>
                  <button
                    onClick={() => setSelectedOrder(null)}
                    className="p-1 hover:bg-slate-100 rounded"
                  >
                    <XCircle className="w-5 h-5 text-slate-400" />
                  </button>
                </div>

                <div className="space-y-4">
                  {/* Order Info */}
                  <div className="grid grid-cols-2 gap-4 p-4 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-xs text-slate-500">Agent</p>
                      <p className="font-medium text-slate-900">{selectedOrder.agent}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Amount</p>
                      <p className="font-medium text-slate-900">${selectedOrder.amount.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Customer</p>
                      <p className="font-medium text-slate-900">{selectedOrder.customer}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Channel</p>
                      <p className="font-medium text-slate-900">{selectedOrder.channel}</p>
                    </div>
                  </div>

                  {/* Decision Path */}
                  <div>
                    <h4 className="font-medium text-slate-900 mb-3">Agent Decision Path</h4>
                    <div className="space-y-0">
                      {selectedOrder.decisionPath.map((step, index) => {
                        const isLast = index === selectedOrder.decisionPath.length - 1;
                        const StatusIcon = statusConfig[selectedOrder.status]?.icon || CheckCircle;
                        
                        return (
                          <div key={index} className="flex gap-3">
                            <div className="flex flex-col items-center">
                              <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                                isLast
                                  ? selectedOrder.status === 'completed'
                                    ? 'bg-emerald-100 text-emerald-600'
                                    : selectedOrder.status === 'failed'
                                    ? 'bg-rose-100 text-rose-600'
                                    : 'bg-amber-100 text-amber-600'
                                  : 'bg-indigo-100 text-indigo-600'
                              }`}>
                                {isLast ? (
                                  <StatusIcon className="w-3 h-3" />
                                ) : (
                                  <span className="text-xs font-medium">{index + 1}</span>
                                )}
                              </div>
                              {!isLast && (
                                <div className="w-0.5 h-8 bg-slate-200" />
                              )}
                            </div>
                            <div className="pb-4">
                              <p className="text-sm font-medium text-slate-900">{step.step}</p>
                              <p className="text-xs text-slate-500 mt-0.5">{step.detail}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-slate-200">
                    <Button
                      variant="danger"
                      size="sm"
                      leftIcon={<Ban className="w-4 h-4" />}
                      className="w-full"
                    >
                      Disable Agent for This Product
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
