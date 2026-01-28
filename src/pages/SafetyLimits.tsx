import { useState } from 'react';
import { Power, AlertTriangle, TrendingUp, ShieldAlert, Users } from 'lucide-react';
import { Header } from '../components/layout';
import { Card, CardHeader, Badge, Toggle, Button } from '../components/ui';
import { safetyLimitsData, anomaliesData, agentsData } from '../data/mockData';

export function SafetyLimits() {
  const [killSwitch, setKillSwitch] = useState(safetyLimitsData.globalKillSwitch);
  const [hitlEnabled, setHitlEnabled] = useState(safetyLimitsData.hitlEnabled);
  const [hitlThreshold, setHitlThreshold] = useState(safetyLimitsData.hitlThreshold);
  const [agentLimits, setAgentLimits] = useState(safetyLimitsData.perAgentLimits);

  const updateAgentLimit = (agentId: number, field: string, value: number) => {
    setAgentLimits(
      agentLimits.map((limit) =>
        limit.agentId === agentId ? { ...limit, [field]: value } : limit
      )
    );
  };

  const severityConfig = {
    high: { bg: 'bg-rose-50 border-rose-200', icon: 'text-rose-600' },
    medium: { bg: 'bg-amber-50 border-amber-200', icon: 'text-amber-600' },
    low: { bg: 'bg-blue-50 border-blue-200', icon: 'text-blue-600' },
  };

  return (
    <div>
      <Header title="Safety & Limits" subtitle="Critical controls for AI agent commerce" />

      <div className="p-8 space-y-6">
        {/* Global Kill Switch */}
        <Card className={`border-2 ${killSwitch ? 'border-rose-500 bg-rose-50' : 'border-slate-200'}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={`p-4 rounded-xl ${killSwitch ? 'bg-rose-500 pulse-danger' : 'bg-slate-100'}`}>
                <Power className={`w-8 h-8 ${killSwitch ? 'text-white' : 'text-slate-400'}`} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900">Global Kill Switch</h2>
                <p className="text-slate-500">
                  {killSwitch
                    ? 'All agent commerce is currently DISABLED'
                    : 'Instantly disable all AI agent commerce activity'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className={`text-sm font-medium ${killSwitch ? 'text-rose-600' : 'text-slate-500'}`}>
                {killSwitch ? 'ENGAGED' : 'DISENGAGED'}
              </span>
              <Toggle
                enabled={killSwitch}
                onChange={setKillSwitch}
                size="lg"
              />
            </div>
          </div>
          {killSwitch && (
            <div className="mt-4 p-4 bg-rose-100 rounded-lg">
              <p className="text-sm text-rose-800">
                <strong>Warning:</strong> All AI agents are currently blocked from processing orders. 
                Human checkout remains available.
              </p>
            </div>
          )}
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Per-Agent Limits */}
          <Card>
            <CardHeader
              title="Per-Agent Limits"
              subtitle="Configure spending and rate limits for each agent"
            />
            <div className="space-y-4">
              {agentLimits.map((limit) => {
                const agent = agentsData.find((a) => a.id === limit.agentId);
                return (
                  <div key={limit.agentId} className="p-4 bg-slate-50 rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{agent?.icon}</span>
                        <span className="font-medium text-slate-900">{limit.name}</span>
                      </div>
                      <Badge variant={agent?.status === 'active' ? 'success' : 'default'} dot>
                        {agent?.status === 'active' ? 'Active' : 'Paused'}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs text-slate-500 mb-1">Max Order Value</label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                          <input
                            type="number"
                            value={limit.maxOrderValue}
                            onChange={(e) => updateAgentLimit(limit.agentId, 'maxOrderValue', Number(e.target.value))}
                            className="w-full pl-7 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs text-slate-500 mb-1">Daily Spend Cap</label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                          <input
                            type="number"
                            value={limit.dailySpendCap}
                            onChange={(e) => updateAgentLimit(limit.agentId, 'dailySpendCap', Number(e.target.value))}
                            className="w-full pl-7 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs text-slate-500 mb-1">Rate Limit (orders/hr)</label>
                        <input
                          type="number"
                          value={limit.rateLimit}
                          onChange={(e) => updateAgentLimit(limit.agentId, 'rateLimit', Number(e.target.value))}
                          className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-4">
              <Button variant="primary" className="w-full">
                Save All Limits
              </Button>
            </div>
          </Card>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Human in the Loop */}
            <Card>
              <CardHeader
                title="Human-in-the-Loop Approval"
                subtitle="Require human review for high-value orders"
              />
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-indigo-600" />
                    <div>
                      <p className="font-medium text-slate-900">Enable HITL</p>
                      <p className="text-sm text-slate-500">Review orders above threshold</p>
                    </div>
                  </div>
                  <Toggle
                    enabled={hitlEnabled}
                    onChange={setHitlEnabled}
                  />
                </div>
                
                {hitlEnabled && (
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Order Value Threshold
                    </label>
                    <div className="flex items-center gap-4">
                      <div className="relative flex-1">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                        <input
                          type="number"
                          value={hitlThreshold}
                          onChange={(e) => setHitlThreshold(Number(e.target.value))}
                          className="w-full pl-7 pr-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>
                      <Button variant="secondary">Apply</Button>
                    </div>
                    <p className="mt-2 text-sm text-slate-500">
                      Orders above ${hitlThreshold} will require manual approval
                    </p>
                  </div>
                )}
              </div>
            </Card>

            {/* Anomaly Detection */}
            <Card>
              <CardHeader
                title="Anomaly Detection"
                subtitle="Recent suspicious activity alerts"
                action={<Badge variant="danger">{anomaliesData.length}</Badge>}
              />
              <div className="space-y-3">
                {anomaliesData.map((anomaly) => {
                  const config = severityConfig[anomaly.severity];
                  return (
                    <div
                      key={anomaly.id}
                      className={`p-4 rounded-lg border ${config.bg}`}
                    >
                      <div className="flex items-start gap-3">
                        {anomaly.severity === 'high' ? (
                          <ShieldAlert className={`w-5 h-5 flex-shrink-0 ${config.icon}`} />
                        ) : anomaly.severity === 'medium' ? (
                          <AlertTriangle className={`w-5 h-5 flex-shrink-0 ${config.icon}`} />
                        ) : (
                          <TrendingUp className={`w-5 h-5 flex-shrink-0 ${config.icon}`} />
                        )}
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium text-slate-900">{anomaly.title}</h4>
                            <Badge
                              variant={
                                anomaly.severity === 'high'
                                  ? 'danger'
                                  : anomaly.severity === 'medium'
                                  ? 'warning'
                                  : 'info'
                              }
                            >
                              {anomaly.severity}
                            </Badge>
                          </div>
                          <p className="text-sm text-slate-600 mt-1">{anomaly.description}</p>
                          <p className="text-xs text-slate-400 mt-2">{anomaly.timestamp}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="mt-4">
                <Button variant="secondary" className="w-full">
                  View All Anomalies
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
