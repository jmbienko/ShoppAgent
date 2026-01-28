import { useState } from 'react';
import { DollarSign, ShoppingCart, Bot, TrendingUp } from 'lucide-react';
import { Header } from '../components/layout';
import { Card, CardHeader, KPICard, AlertCard, Button } from '../components/ui';
import { RevenueChart, OrdersByAgentChart } from '../components/charts';
import { kpiData, revenueData, ordersByAgentData, alertsData } from '../data/mockData';

export function Overview() {
  const [alerts, setAlerts] = useState(alertsData);

  const dismissAlert = (id: number) => {
    setAlerts(alerts.filter((alert) => alert.id !== id));
  };

  return (
    <div>
      <Header title="Overview" subtitle="Monitor your AI agent commerce performance" />

      <div className="p-8 space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <KPICard
            title="Agent-Driven Revenue"
            value={kpiData.revenue.value}
            change={kpiData.revenue.change}
            trend={kpiData.revenue.trend}
            format="currency"
            icon={<DollarSign className="w-6 h-6" />}
          />
          <KPICard
            title="Orders by Agents"
            value={kpiData.orders.value}
            change={kpiData.orders.change}
            trend={kpiData.orders.trend}
            format="number"
            icon={<ShoppingCart className="w-6 h-6" />}
          />
          <KPICard
            title="Active AI Agents"
            value={kpiData.activeAgents.value}
            change={kpiData.activeAgents.change}
            trend={kpiData.activeAgents.trend}
            format="number"
            icon={<Bot className="w-6 h-6" />}
          />
          <KPICard
            title="Conversion Rate"
            value={kpiData.conversionRate.value}
            change={kpiData.conversionRate.change}
            trend={kpiData.conversionRate.trend}
            format="percent"
            changeLabel="vs human (2.8%)"
            icon={<TrendingUp className="w-6 h-6" />}
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader
              title="Agent Revenue Over Time"
              subtitle="Last 12 weeks"
              action={
                <select className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                  <option>Last 12 weeks</option>
                  <option>Last 30 days</option>
                  <option>Last 7 days</option>
                </select>
              }
            />
            <RevenueChart data={revenueData} />
          </Card>

          <Card>
            <CardHeader
              title="Orders by Agent"
              subtitle="Total orders this period"
            />
            <OrdersByAgentChart data={ordersByAgentData} />
          </Card>
        </div>

        {/* Alerts Panel */}
        <Card>
          <CardHeader
            title="Active Alerts"
            subtitle={`${alerts.length} alert${alerts.length !== 1 ? 's' : ''} require attention`}
            action={
              alerts.length > 0 && (
                <Button variant="ghost" size="sm" onClick={() => setAlerts([])}>
                  Dismiss all
                </Button>
              )
            }
          />
          {alerts.length === 0 ? (
            <div className="text-center py-8 text-slate-500">
              <p>No active alerts. All systems operating normally.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {alerts.map((alert) => (
                <AlertCard
                  key={alert.id}
                  title={alert.title}
                  description={alert.description}
                  variant={alert.variant}
                  onDismiss={() => dismissAlert(alert.id)}
                  action={
                    <Button variant="secondary" size="sm">
                      View details
                    </Button>
                  }
                />
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
