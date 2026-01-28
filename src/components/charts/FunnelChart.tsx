interface FunnelStep {
  name: string;
  value: number;
  percentage: number;
}

interface FunnelChartProps {
  data: FunnelStep[];
}

export function FunnelChart({ data }: FunnelChartProps) {
  const maxValue = Math.max(...data.map((d) => d.value));

  return (
    <div className="space-y-3">
      {data.map((step, index) => {
        const width = (step.value / maxValue) * 100;
        const dropOff = index > 0 ? data[index - 1].value - step.value : 0;
        const dropOffPercent = index > 0 ? ((dropOff / data[index - 1].value) * 100).toFixed(1) : 0;

        return (
          <div key={step.name}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-medium text-slate-700">{step.name}</span>
              <div className="flex items-center gap-3">
                <span className="text-sm text-slate-900 font-semibold">
                  {step.value.toLocaleString()}
                </span>
                {index > 0 && (
                  <span className="text-xs text-rose-600">
                    -{dropOffPercent}%
                  </span>
                )}
              </div>
            </div>
            <div className="h-8 bg-slate-100 rounded-lg overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-lg transition-all duration-500"
                style={{ width: `${width}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
