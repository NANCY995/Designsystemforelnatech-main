import React from 'react';
import { Logo } from '../Logo';
import { LucideIcon } from 'lucide-react';

export type NavTab = {
  id: string;
  icon: LucideIcon;
  label: string;
  badge?: number;
};

interface SideNavProps {
  tabs: NavTab[];
  activeTab: string;
  onTabChange: (id: string) => void;
}

export default function SideNav({
  tabs,
  activeTab,
  onTabChange,
}: SideNavProps): JSX.Element {
  return (
    <aside className="hidden lg:flex flex-col w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 h-screen sticky top-0 overflow-y-auto" aria-label="Navigation principale">
      <div className="p-6 flex items-center gap-3 border-b border-gray-100 dark:border-gray-700/50 mb-4">
        <Logo className="w-8 h-8 text-[#10B981]" />
        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#10B981] to-[#3B82F6]">Elna Tech</span>
      </div>

      <nav className="flex-1 px-4 space-y-1" aria-label="Menu principal">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl transition-all duration-200 group ${isActive
                  ? 'bg-[#10B981]/10 text-[#10B981]'
                  : 'text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:text-gray-900 dark:hover:text-gray-200'
                }`}
              aria-current={isActive ? 'page' : undefined}
            >
              <div className={`p-1.5 rounded-lg transition-colors ${isActive ? 'bg-[#10B981]/10' : 'group-hover:bg-gray-100 dark:group-hover:bg-gray-600'}`}>
                <Icon className={`w-5 h-5 ${isActive ? 'fill-current' : ''}`} strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className={`text-sm font-medium ${isActive ? 'text-[#10B981]' : 'text-gray-600 dark:text-gray-400'}`}>
                {tab.label}
              </span>
              {typeof tab.badge === 'number' && tab.badge > 0 && (
                <span className="ml-auto inline-flex items-center justify-center h-5 w-5 rounded-full bg-red-500 text-white text-[10px] font-bold ring-2 ring-white dark:ring-gray-800">
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-100 dark:border-gray-700/50">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-4 shadow-sm">
          <p className="text-white text-xs font-medium mb-1 opacity-80">Besoin d'aide ?</p>
          <p className="text-white text-sm font-bold mb-3">Service Client Elna</p>
          <button className="w-full py-2 bg-white text-blue-600 rounded-lg text-xs font-bold hover:bg-white/90 transition-colors">
            Contacter support
          </button>
        </div>
      </div>
    </aside>
  );
}
