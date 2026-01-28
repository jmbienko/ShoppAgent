import { useState } from 'react';
import { User, FileText, Database, Shield, Users, Save, Plus, Trash2 } from 'lucide-react';
import { Header } from '../components/layout';
import { Card, CardHeader, Badge, Button, Toggle, Table } from '../components/ui';
import { auditLogsData, teamMembersData } from '../data/mockData';

type TabId = 'profile' | 'audit' | 'retention' | 'compliance' | 'team';

const tabs: Array<{ id: TabId; label: string; icon: typeof User }> = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'audit', label: 'Audit Logs', icon: FileText },
  { id: 'retention', label: 'Data Retention', icon: Database },
  { id: 'compliance', label: 'Compliance', icon: Shield },
  { id: 'team', label: 'Team Access', icon: Users },
];

export function Settings() {
  const [activeTab, setActiveTab] = useState<TabId>('profile');
  const [complianceSettings, setComplianceSettings] = useState({
    gdprCompliance: true,
    dataProcessingConsent: true,
    aiDisclosure: true,
    cookieConsent: false,
    marketingConsent: false,
  });

  const auditColumns = [
    {
      key: 'action',
      header: 'Action',
      render: (log: typeof auditLogsData[0]) => (
        <span className="font-medium text-slate-900">{log.action}</span>
      ),
    },
    {
      key: 'user',
      header: 'User',
      render: (log: typeof auditLogsData[0]) => log.user,
    },
    {
      key: 'target',
      header: 'Target',
      render: (log: typeof auditLogsData[0]) => (
        <code className="text-sm bg-slate-100 px-2 py-0.5 rounded">{log.target}</code>
      ),
    },
    {
      key: 'timestamp',
      header: 'Time',
      render: (log: typeof auditLogsData[0]) => (
        <span className="text-slate-500">{log.timestamp}</span>
      ),
    },
  ];

  const teamColumns = [
    {
      key: 'name',
      header: 'Name',
      render: (member: typeof teamMembersData[0]) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-medium text-sm">
            {member.name.split(' ').map((n) => n[0]).join('')}
          </div>
          <div>
            <p className="font-medium text-slate-900">{member.name}</p>
            <p className="text-sm text-slate-500">{member.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'role',
      header: 'Role',
      render: (member: typeof teamMembersData[0]) => (
        <select
          defaultValue={member.role}
          className="px-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="Admin">Admin</option>
          <option value="Manager">Manager</option>
          <option value="Analyst">Analyst</option>
          <option value="Viewer">Viewer</option>
        </select>
      ),
    },
    {
      key: 'lastActive',
      header: 'Last Active',
      render: (member: typeof teamMembersData[0]) => (
        <span className="text-slate-500">{member.lastActive}</span>
      ),
    },
    {
      key: 'actions',
      header: '',
      render: () => (
        <Button variant="ghost" size="sm" className="text-rose-600 hover:bg-rose-50">
          <Trash2 className="w-4 h-4" />
        </Button>
      ),
    },
  ];

  return (
    <div>
      <Header title="Settings" subtitle="Manage your account and preferences" />

      <div className="p-8">
        <div className="flex gap-8">
          {/* Tabs */}
          <div className="w-56 flex-shrink-0">
            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Content */}
          <div className="flex-1">
            {activeTab === 'profile' && (
              <Card>
                <CardHeader title="Merchant Profile" subtitle="Your business information" />
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">
                        Business Name
                      </label>
                      <input
                        type="text"
                        defaultValue="Acme Commerce Inc."
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">
                        Business Email
                      </label>
                      <input
                        type="email"
                        defaultValue="admin@acmecommerce.com"
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">
                        Website
                      </label>
                      <input
                        type="url"
                        defaultValue="https://acmecommerce.com"
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">
                        Industry
                      </label>
                      <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
                        <option>Retail</option>
                        <option>Electronics</option>
                        <option>Fashion</option>
                        <option>Food & Beverage</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Business Address
                    </label>
                    <textarea
                      rows={3}
                      defaultValue="123 Commerce Street, Suite 456&#10;San Francisco, CA 94107&#10;United States"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div className="pt-4 border-t border-slate-200">
                    <Button variant="primary" leftIcon={<Save className="w-4 h-4" />}>
                      Save Changes
                    </Button>
                  </div>
                </div>
              </Card>
            )}

            {activeTab === 'audit' && (
              <Card padding="none">
                <div className="p-6 border-b border-slate-200">
                  <CardHeader
                    title="Audit Logs"
                    subtitle="Track all changes made to your account"
                    action={
                      <Button variant="secondary" size="sm">
                        Export Logs
                      </Button>
                    }
                  />
                </div>
                <Table
                  columns={auditColumns}
                  data={auditLogsData}
                  keyExtractor={(log) => log.id}
                />
              </Card>
            )}

            {activeTab === 'retention' && (
              <Card>
                <CardHeader
                  title="Data Retention"
                  subtitle="Configure how long data is stored"
                />
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Order Data Retention
                    </label>
                    <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
                      <option>1 year</option>
                      <option>2 years</option>
                      <option>5 years</option>
                      <option>7 years</option>
                      <option>Indefinite</option>
                    </select>
                    <p className="text-sm text-slate-500 mt-1">
                      Orders and transaction data will be automatically archived after this period.
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Agent Activity Logs
                    </label>
                    <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
                      <option>30 days</option>
                      <option>90 days</option>
                      <option>1 year</option>
                      <option>2 years</option>
                    </select>
                    <p className="text-sm text-slate-500 mt-1">
                      Detailed agent activity logs will be purged after this period.
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Analytics Data
                    </label>
                    <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
                      <option>1 year</option>
                      <option>2 years</option>
                      <option>5 years</option>
                      <option>Indefinite</option>
                    </select>
                    <p className="text-sm text-slate-500 mt-1">
                      Aggregated analytics data will be retained for this period.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-slate-200">
                    <Button variant="primary" leftIcon={<Save className="w-4 h-4" />}>
                      Save Retention Settings
                    </Button>
                  </div>
                </div>
              </Card>
            )}

            {activeTab === 'compliance' && (
              <Card>
                <CardHeader
                  title="Compliance & Consent"
                  subtitle="Manage regulatory compliance settings"
                />
                <div className="space-y-4">
                  {[
                    {
                      key: 'gdprCompliance',
                      title: 'GDPR Compliance Mode',
                      description: 'Enable stricter data handling to comply with EU regulations',
                    },
                    {
                      key: 'dataProcessingConsent',
                      title: 'Data Processing Consent',
                      description: 'Require explicit consent before processing customer data via agents',
                    },
                    {
                      key: 'aiDisclosure',
                      title: 'AI Agent Disclosure',
                      description: 'Automatically disclose when customers are interacting with AI agents',
                    },
                    {
                      key: 'cookieConsent',
                      title: 'Cookie Consent Integration',
                      description: 'Integrate with your cookie consent manager for agent tracking',
                    },
                    {
                      key: 'marketingConsent',
                      title: 'Marketing Consent Required',
                      description: 'Require marketing consent before agents can send promotional messages',
                    },
                  ].map((setting) => (
                    <div
                      key={setting.key}
                      className="flex items-center justify-between p-4 bg-slate-50 rounded-lg"
                    >
                      <div>
                        <h4 className="font-medium text-slate-900">{setting.title}</h4>
                        <p className="text-sm text-slate-500">{setting.description}</p>
                      </div>
                      <Toggle
                        enabled={complianceSettings[setting.key as keyof typeof complianceSettings]}
                        onChange={(enabled) =>
                          setComplianceSettings({ ...complianceSettings, [setting.key]: enabled })
                        }
                      />
                    </div>
                  ))}
                  <div className="pt-4 border-t border-slate-200">
                    <Button variant="primary" leftIcon={<Save className="w-4 h-4" />}>
                      Save Compliance Settings
                    </Button>
                  </div>
                </div>
              </Card>
            )}

            {activeTab === 'team' && (
              <Card padding="none">
                <div className="p-6 border-b border-slate-200">
                  <CardHeader
                    title="Team Access"
                    subtitle="Manage who can access your dashboard"
                    action={
                      <Button variant="primary" size="sm" leftIcon={<Plus className="w-4 h-4" />}>
                        Invite Member
                      </Button>
                    }
                  />
                </div>
                <Table
                  columns={teamColumns}
                  data={teamMembersData}
                  keyExtractor={(member) => member.id}
                />
                <div className="p-6 border-t border-slate-200 bg-slate-50">
                  <h4 className="font-medium text-slate-900 mb-3">Role Permissions</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <Badge variant="danger" className="mb-1">Admin</Badge>
                      <p className="text-slate-600">Full access to all features and settings</p>
                    </div>
                    <div>
                      <Badge variant="warning" className="mb-1">Manager</Badge>
                      <p className="text-slate-600">Manage agents, products, and orders</p>
                    </div>
                    <div>
                      <Badge variant="info" className="mb-1">Analyst</Badge>
                      <p className="text-slate-600">View analytics and reports only</p>
                    </div>
                    <div>
                      <Badge variant="default" className="mb-1">Viewer</Badge>
                      <p className="text-slate-600">Read-only access to dashboard</p>
                    </div>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
