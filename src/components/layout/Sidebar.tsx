import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Bot,
  Package,
  ShoppingCart,
  Shield,
  BarChart3,
  Plug,
  Settings,
  Zap,
} from 'lucide-react';

const navigation = [
  { name: 'Overview', href: '/', icon: LayoutDashboard },
  { name: 'Agents', href: '/agents', icon: Bot },
  { name: 'Products & Rules', href: '/products', icon: Package },
  { name: 'Orders & Checkout', href: '/orders', icon: ShoppingCart },
  { name: 'Safety & Limits', href: '/safety', icon: Shield },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'Integrations', href: '/integrations', icon: Plug },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 bg-slate-900 text-white flex flex-col">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-700">
        <div className="flex items-center justify-center w-10 h-10 bg-indigo-600 rounded-lg">
          <Zap className="w-6 h-6" />
        </div>
        <div>
          <h1 className="font-bold text-lg leading-tight">Agent Commerce</h1>
          <p className="text-xs text-slate-400">Control Plane</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            end={item.href === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`
            }
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            {item.name}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-slate-700">
        <div className="flex items-center gap-3 px-2">
          <div className="w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center text-sm font-medium">
            AC
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">Acme Commerce</p>
            <p className="text-xs text-slate-400 truncate">Pro Plan</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
