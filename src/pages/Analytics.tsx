import { Header } from '../components/layout';
import { Card, CardHeader, Badge, Table } from '../components/ui';
import { ComparisonChart, FunnelChart } from '../components/charts';
import {
  analyticsComparisonData,
  topAgentProductsData,
  checkoutFunnelData,
  marginImpactData,
} from '../data/mockData';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  LineChart,
  Line,
} from 'recharts';

export function Analytics() {
  const cannibalizationData = [
    { month: 'Jan', agentSales: 45, directSales: 120 },
    { month: 'Feb', agentSales: 78, directSales: 115 },
    { month: 'Mar', agentSales: 112, directSales: 108 },
    { month: 'Apr', agentSales: 156, directSales: 95 },
    { month: 'May', agentSales: 189, directSales: 88 },
    { month: 'Jun', agentSales: 234, directSales: 82 },
  ];

  const productColumns = [
    {
      key: 'rank',
      header: '#',
      render: (item: typeof topAgentProductsData[0]) => (
        <span className="font-medium text-slate-400">{item.rank}</span>
      ),
    },
    {
      key: 'name',
      header: 'Product',
      render: (item: typeof topAgentProductsData[0]) => (
        <span className="font-medium text-slate-900">{item.name}</span>
      ),
    },
    {
      key: 'agent',
      header: 'Top Agent',
      render: (item: typeof topAgentProductsData[0]) => (
        <Badge variant="info">{item.agent}</Badge>
      ),
    },
    {
      key: 'sales',
      header: 'Units Sold',
      render: (item: typeof topAgentProductsData[0]) => item.sales.toLocaleString(),
    },
    {
      key: 'revenue',
      header: 'Revenue',
      render: (item: typeof topAgentProductsData[0]) => (
        <span className="font-medium">${item.revenue.toLocaleString()}</span>
      ),
    },
  ];

  return (
    <div>
      <Header title="Analytics" subtitle="Deep insights into AI agent commerce performance" />

      <div className="p-8 space-y-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { label: 'Agent Contribution', value: '34%', change: '+12%', positive: true },
            { label: 'Avg Order Value (Agent)', value: '$156', change: '+$14', positive: true },
            { label: 'Return Rate (Agent)', value: '4.2%', change: '-2.6%', positive: true },
            { label: 'Margin Impact', value: '+2.8%', change: 'vs direct', positive: true },
          ].map((stat, index) => (
            <Card key={index}>
              <p className="text-sm text-slate-500">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
              <p className={`text-sm mt-1 ${stat.positive ? 'text-emerald-600' : 'text-rose-600'}`}>
                {stat.change}
              </p>
            </Card>
          ))}
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Agent vs Human Comparison */}
          <Card>
            <CardHeader
              title="Agent vs Human Performance"
              subtitle="Key metrics comparison"
            />
            <ComparisonChart data={analyticsComparisonData} />
          </Card>

          {/* Checkout Funnel */}
          <Card>
            <CardHeader
              title="Agent Checkout Funnel"
              subtitle="Conversion at each step"
            />
            <FunnelChart data={checkoutFunnelData} />
          </Card>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Margin Impact */}
          <Card>
            <CardHeader
              title="Margin Impact by Category"
              subtitle="Agent vs direct sales margin comparison"
            />
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={marginImpactData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis
                  dataKey="category"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#64748B', fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#64748B', fontSize: 12 }}
                  tickFormatter={(value) => `${value}%`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px',
                  }}
                  formatter={(value) => [`${value}%`, '']}
                />
                <Legend />
                <Bar dataKey="agentMargin" name="Agent Margin" fill="#4F46E5" radius={[4, 4, 0, 0]} />
                <Bar dataKey="directMargin" name="Direct Margin" fill="#94A3B8" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Cannibalization */}
          <Card>
            <CardHeader
              title="Cannibalization Analysis"
              subtitle="Agent sales growth vs direct sales trend"
            />
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={cannibalizationData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#64748B', fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#64748B', fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="agentSales"
                  name="Agent Sales"
                  stroke="#4F46E5"
                  strokeWidth={2}
                  dot={{ fill: '#4F46E5' }}
                />
                <Line
                  type="monotone"
                  dataKey="directSales"
                  name="Direct Sales"
                  stroke="#94A3B8"
                  strokeWidth={2}
                  dot={{ fill: '#94A3B8' }}
                />
              </LineChart>
            </ResponsiveContainer>
            <div className="mt-4 p-3 bg-amber-50 rounded-lg">
              <p className="text-sm text-amber-800">
                <strong>Insight:</strong> Agent sales are growing but appear to be partially cannibalizing 
                direct sales. Consider adjusting agent recommendations to target new customer segments.
              </p>
            </div>
          </Card>
        </div>

        {/* Top Products Table */}
        <Card padding="none">
          <div className="p-6 border-b border-slate-200">
            <CardHeader
              title="Top Products Sold by Agents"
              subtitle="Best performing products in agent commerce"
            />
          </div>
          <Table
            columns={productColumns}
            data={topAgentProductsData}
            keyExtractor={(item) => item.rank}
          />
        </Card>
      </div>
    </div>
  );
}
