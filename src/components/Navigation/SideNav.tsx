import React from 'react';
import { Home, Search, TrendingUp, ShoppingCart, User, CreditCard } from 'lucide-react';

export type NavTab = {
  id: string;
  icon: React.ElementType;
  label: string;
  badge?: number;
};

export default function SideNav({
  tabs,
  activeTab,
  onTabChange,
}: {
  tabs: NavTab[];
  activeTab: string;
  onTabChange: (id: string) => void;
}): JSX.Element {
  return (
    <aside className="hidden md:flex md:flex-col md:col-span-3 md:w-60 bg-white border-r border-gray-200 p-4 h-full sticky top-0" aria-label="Navigation principale">
      <nav className="space-y-2" aria-label="Menu principal">
        {tabs.map((tab) => {
          const Icon = tab.icon; // Icon component
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex items-center gap-3 w-full px-3 py-2 rounded-lg ${isActive ? 'bg-gray-100' : ''}`}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-green-600' : 'text-gray-600'}`} strokeWidth={isActive ? 2.5 : 2} />
              <span className={`text-sm ${isActive ? 'font-semibold text-green-700' : 'text-gray-600'}`}>
                {tab.label}
              </span>
              {typeof tab.badge === 'number' && tab.badge > 0 && (
                <span className="ml-auto inline-flex items-center justify-center h-5 w-5 rounded-full bg-red-600 text-white text-xs">{tab.badge}</span>
              )}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
