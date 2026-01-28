import { useState } from 'react';
import { Eye, MessageSquare, CreditCard, Clock, Activity } from 'lucide-react';
import { Header } from '../components/layout';
import { Card, CardHeader, Badge, Toggle, Button, Modal, Table } from '../components/ui';
import { agentsData } from '../data/mockData';

interface Agent {
  id: number;
  name: string;
  icon: string;
  status: 'active' | 'paused';
  actions: string[];
  spendLimit: number;
  dailySpent: number;
  lastActivity: string;
  ordersToday: number;
}

const actionIcons: Record<string, typeof Eye> = {
  view: Eye,
  recommend: MessageSquare,
  checkout: CreditCard,
};

export function Agents() {
  const [agents, setAgents] = useState<Agent[]>(agentsData);
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [showLogModal, setShowLogModal] = useState(false);

  const toggleAgentStatus = (id: number) => {
    setAgents(
      agents.map((agent) =>
        agent.id === id
          ? { ...agent, status: agent.status === 'active' ? 'paused' : 'active' }
          : agent
      )
    );
  };

  const columns = [
    {
      key: 'name',
      header: 'Agent',
      render: (agent: Agent) => (
        <div className="flex items-center gap-3">
          <span className="text-2xl">{agent.icon}</span>
          <div>
            <p className="font-medium text-slate-900">{agent.name}</p>
            <p className="text-xs text-slate-500">{agent.ordersToday} orders today</p>
          </div>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (agent: Agent) => (
        <Badge
          variant={agent.status === 'active' ? 'success' : 'default'}
          dot
        >
          {agent.status === 'active' ? 'Active' : 'Paused'}
        </Badge>
      ),
    },
    {
      key: 'actions',
      header: 'Allowed Actions',
      render: (agent: Agent) => (
        <div className="flex gap-2">
          {agent.actions.map((action) => {
            const Icon = actionIcons[action];
            return (
              <div
                key={action}
                className="flex items-center gap-1 px-2 py-1 bg-slate-100 rounded text-xs text-slate-600"
              >
                <Icon className="w-3 h-3" />
                {action}
              </div>
            );
          })}
        </div>
      ),
    },
    {
      key: 'spendLimit',
      header: 'Spend Limit',
      render: (agent: Agent) => (
        <div>
          <p className="font-medium text-slate-900">
            ${agent.dailySpent.toLocaleString()} / ${agent.spendLimit.toLocaleString()}
          </p>
          <div className="mt-1 w-24 h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full ${
                agent.dailySpent / agent.spendLimit > 0.8 ? 'bg-amber-500' : 'bg-indigo-500'
              }`}
              style={{ width: `${Math.min((agent.dailySpent / agent.spendLimit) * 100, 100)}%` }}
            />
          </div>
        </div>
      ),
    },
    {
      key: 'lastActivity',
      header: 'Last Activity',
      render: (agent: Agent) => (
        <div className="flex items-center gap-2 text-slate-500">
          <Clock className="w-4 h-4" />
          {agent.lastActivity}
        </div>
      ),
    },
    {
      key: 'controls',
      header: 'Controls',
      render: (agent: Agent) => (
        <div className="flex items-center gap-3">
          <Toggle
            enabled={agent.status === 'active'}
            onChange={() => toggleAgentStatus(agent.id)}
            size="sm"
          />
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<Activity className="w-4 h-4" />}
            onClick={() => {
              setSelectedAgent(agent);
              setShowLogModal(true);
            }}
          >
            View Log
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <Header title="Agents" subtitle="Manage connected AI agents and their permissions" />

      <div className="p-8">
        <Card padding="none">
          <div className="p-6 border-b border-slate-200">
            <CardHeader
              title="Connected Agents"
              subtitle={`${agents.filter((a) => a.status === 'active').length} of ${agents.length} agents active`}
              action={
                <Button variant="primary" size="sm">
                  Connect New Agent
                </Button>
              }
            />
          </div>
          <Table
            columns={columns}
            data={agents}
            keyExtractor={(agent) => agent.id}
          />
        </Card>
      </div>

      {/* Activity Log Modal */}
      <Modal
        isOpen={showLogModal}
        onClose={() => setShowLogModal(false)}
        title={`Activity Log - ${selectedAgent?.name}`}
        size="lg"
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
            <div>
              <p className="text-sm text-slate-500">Total Orders Today</p>
              <p className="text-2xl font-bold text-slate-900">{selectedAgent?.ordersToday}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Daily Spend</p>
              <p className="text-2xl font-bold text-slate-900">
                ${selectedAgent?.dailySpent.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Status</p>
              <Badge variant={selectedAgent?.status === 'active' ? 'success' : 'default'} dot>
                {selectedAgent?.status === 'active' ? 'Active' : 'Paused'}
              </Badge>
            </div>
          </div>

          <div className="border border-slate-200 rounded-lg divide-y divide-slate-200">
            {[
              { time: '2 min ago', action: 'Order completed', details: 'ORD-2847 - $234.50' },
              { time: '15 min ago', action: 'Product recommended', details: 'Wireless Earbuds Pro' },
              { time: '23 min ago', action: 'Search query', details: '"wireless earbuds under $200"' },
              { time: '45 min ago', action: 'Order completed', details: 'ORD-2845 - $89.99' },
              { time: '1 hour ago', action: 'Checkout abandoned', details: 'Cart value: $156.00' },
            ].map((log, index) => (
              <div key={index} className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-400 w-20">{log.time}</span>
                  <span className="text-sm font-medium text-slate-700">{log.action}</span>
                </div>
                <span className="text-sm text-slate-500">{log.details}</span>
              </div>
            ))}
          </div>
        </div>
      </Modal>
    </div>
  );
}
