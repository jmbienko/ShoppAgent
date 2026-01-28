import type { ReactNode } from 'react';
import { AlertTriangle, Info, AlertCircle, CheckCircle, X } from 'lucide-react';

interface AlertCardProps {
  title: string;
  description?: string;
  variant?: 'warning' | 'danger' | 'info' | 'success';
  onDismiss?: () => void;
  action?: ReactNode;
}

const variantConfig = {
  warning: {
    bg: 'bg-amber-50 border-amber-200',
    icon: AlertTriangle,
    iconColor: 'text-amber-600',
    titleColor: 'text-amber-800',
    descColor: 'text-amber-700',
  },
  danger: {
    bg: 'bg-rose-50 border-rose-200',
    icon: AlertCircle,
    iconColor: 'text-rose-600',
    titleColor: 'text-rose-800',
    descColor: 'text-rose-700',
  },
  info: {
    bg: 'bg-blue-50 border-blue-200',
    icon: Info,
    iconColor: 'text-blue-600',
    titleColor: 'text-blue-800',
    descColor: 'text-blue-700',
  },
  success: {
    bg: 'bg-emerald-50 border-emerald-200',
    icon: CheckCircle,
    iconColor: 'text-emerald-600',
    titleColor: 'text-emerald-800',
    descColor: 'text-emerald-700',
  },
};

export function AlertCard({ title, description, variant = 'warning', onDismiss, action }: AlertCardProps) {
  const config = variantConfig[variant];
  const Icon = config.icon;

  return (
    <div className={`rounded-lg border p-4 ${config.bg} animate-slide-in`}>
      <div className="flex gap-3">
        <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${config.iconColor}`} />
        <div className="flex-1 min-w-0">
          <h4 className={`text-sm font-medium ${config.titleColor}`}>{title}</h4>
          {description && (
            <p className={`mt-1 text-sm ${config.descColor}`}>{description}</p>
          )}
          {action && <div className="mt-3">{action}</div>}
        </div>
        {onDismiss && (
          <button
            onClick={onDismiss}
            className="flex-shrink-0 p-1 rounded hover:bg-black/5 transition-colors"
          >
            <X className="w-4 h-4 text-slate-500" />
          </button>
        )}
      </div>
    </div>
  );
}
