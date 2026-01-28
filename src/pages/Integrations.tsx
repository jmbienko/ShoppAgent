import { useState } from 'react';
import { CheckCircle, XCircle, RefreshCw, Settings, Play, Key, Webhook } from 'lucide-react';
import { Header } from '../components/layout';
import { Card, CardHeader, Badge, Button } from '../components/ui';
import { integrationsData, webhooksData } from '../data/mockData';

interface Integration {
  id: number;
  name: string;
  description: string;
  status: 'connected' | 'disconnected';
  lastSync: string;
  icon: string;
}

export function Integrations() {
  const [integrations, setIntegrations] = useState<Integration[]>(integrationsData);
  const [testingId, setTestingId] = useState<number | null>(null);

  const handleTest = async (id: number) => {
    setTestingId(id);
    // Simulate test
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setTestingId(null);
  };

  const toggleConnection = (id: number) => {
    setIntegrations(
      integrations.map((integration) =>
        integration.id === id
          ? {
              ...integration,
              status: integration.status === 'connected' ? 'disconnected' : 'connected',
              lastSync: integration.status === 'connected' ? 'Never' : 'Just now',
            }
          : integration
      )
    );
  };

  return (
    <div>
      <Header title="Integrations" subtitle="Connect and manage external platforms" />

      <div className="p-8 space-y-6">
        {/* Integration Cards */}
        <div>
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Connected Platforms</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {integrations.map((integration) => (
              <Card key={integration.id} className="relative">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{integration.icon}</span>
                    <div>
                      <h3 className="font-semibold text-slate-900">{integration.name}</h3>
                      <p className="text-sm text-slate-500">{integration.description}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {integration.status === 'connected' ? (
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <XCircle className="w-4 h-4 text-slate-400" />
                    )}
                    <span
                      className={`text-sm font-medium ${
                        integration.status === 'connected' ? 'text-emerald-600' : 'text-slate-500'
                      }`}
                    >
                      {integration.status === 'connected' ? 'Connected' : 'Disconnected'}
                    </span>
                  </div>
                  <span className="text-xs text-slate-400">
                    Last sync: {integration.lastSync}
                  </span>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-100 flex gap-2">
                  {integration.status === 'connected' ? (
                    <>
                      <Button
                        variant="secondary"
                        size="sm"
                        leftIcon={<Settings className="w-4 h-4" />}
                      >
                        Configure
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        leftIcon={
                          testingId === integration.id ? (
                            <RefreshCw className="w-4 h-4 animate-spin" />
                          ) : (
                            <Play className="w-4 h-4" />
                          )
                        }
                        onClick={() => handleTest(integration.id)}
                        disabled={testingId === integration.id}
                      >
                        {testingId === integration.id ? 'Testing...' : 'Test'}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleConnection(integration.id)}
                        className="text-rose-600 hover:bg-rose-50"
                      >
                        Disconnect
                      </Button>
                    </>
                  ) : (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => toggleConnection(integration.id)}
                      className="w-full"
                    >
                      Connect
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* API & Webhooks */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* API Keys */}
          <Card>
            <CardHeader
              title="API Credentials"
              subtitle="Manage your API keys for agent integrations"
              action={
                <Button variant="primary" size="sm" leftIcon={<Key className="w-4 h-4" />}>
                  Generate New Key
                </Button>
              }
            />
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-700">Production API Key</span>
                  <Badge variant="success">Active</Badge>
                </div>
                <div className="flex items-center gap-2">
                  <code className="flex-1 text-sm bg-white px-3 py-2 rounded border border-slate-200 font-mono">
                    sk_live_••••••••••••••••••••••••
                  </code>
                  <Button variant="secondary" size="sm">Copy</Button>
                </div>
                <p className="text-xs text-slate-500 mt-2">Created 30 days ago • Last used 2 min ago</p>
              </div>

              <div className="p-4 bg-slate-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-700">Test API Key</span>
                  <Badge variant="info">Test Mode</Badge>
                </div>
                <div className="flex items-center gap-2">
                  <code className="flex-1 text-sm bg-white px-3 py-2 rounded border border-slate-200 font-mono">
                    sk_test_••••••••••••••••••••••••
                  </code>
                  <Button variant="secondary" size="sm">Copy</Button>
                </div>
                <p className="text-xs text-slate-500 mt-2">Created 45 days ago • Last used 1 hour ago</p>
              </div>
            </div>
          </Card>

          {/* Webhook Status */}
          <Card>
            <CardHeader
              title="Webhook Endpoints"
              subtitle="Real-time event notifications"
              action={
                <Button variant="secondary" size="sm" leftIcon={<Webhook className="w-4 h-4" />}>
                  Add Webhook
                </Button>
              }
            />
            <div className="space-y-3">
              {webhooksData.map((webhook, index) => (
                <div key={index} className="p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <code className="text-sm font-medium text-indigo-600">{webhook.event}</code>
                    <Badge variant={webhook.status === 'active' ? 'success' : 'default'} size="sm">
                      {webhook.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-500 font-mono mt-1 truncate">{webhook.url}</p>
                  <p className="text-xs text-slate-400 mt-1">Last triggered: {webhook.lastTriggered}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Test Agent Checkout */}
        <Card className="border-2 border-dashed border-indigo-200 bg-indigo-50/50">
          <div className="text-center py-4">
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Test Agent Checkout Flow</h3>
            <p className="text-slate-600 mb-4 max-w-lg mx-auto">
              Simulate an end-to-end agent checkout to verify your integrations are working correctly.
              This will not process real payments.
            </p>
            <Button variant="primary" leftIcon={<Play className="w-4 h-4" />}>
              Run Test Checkout
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
