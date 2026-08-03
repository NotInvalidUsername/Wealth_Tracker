import React from 'react';
import { TabType } from '../types';

interface DesktopSidebarProps {
  activeTab: TabType;
  onSelectTab: (tab: TabType) => void;
  onOpenSettings: () => void;
}

export const DesktopSidebar: React.FC<DesktopSidebarProps> = ({
  activeTab,
  onSelectTab,
  onOpenSettings,
}) => {
  const navItems: { id: TabType; label: string; icon: string; filled: boolean }[] = [
    { id: 'home', label: 'Home', icon: 'dashboard', filled: activeTab === 'home' },
    { id: 'transactions', label: 'Transactions', icon: 'receipt_long', filled: activeTab === 'transactions' },
    { id: 'analytics', label: 'Analytics', icon: 'analytics', filled: activeTab === 'analytics' },
    { id: 'profile', label: 'Profile', icon: 'person', filled: activeTab === 'profile' },
  ];

  return (
    <aside className="hidden md:flex fixed left-0 top-16 h-[calc(100vh-64px)] w-20 flex-col items-center py-8 gap-6 bg-white border-r border-[#c6c6cd] z-40">
      {navItems.map((item) => {
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onSelectTab(item.id)}
            title={item.label}
            className={`p-3 rounded-xl transition-all ${
              isActive
                ? 'bg-[#6cf8bb] text-[#00714d] shadow-sm'
                : 'text-[#45464d] hover:bg-[#eceef0] hover:text-black'
            }`}
          >
            <span
              className="material-symbols-outlined text-2xl"
              style={item.filled ? { fontVariationSettings: "'FILL' 1" } : undefined}
            >
              {item.icon}
            </span>
          </button>
        );
      })}

      <button
        onClick={onOpenSettings}
        title="Settings & Reports"
        className="p-3 rounded-xl text-[#45464d] hover:bg-[#eceef0] hover:text-black transition-colors mt-auto mb-4"
      >
        <span className="material-symbols-outlined text-2xl">settings</span>
      </button>
    </aside>
  );
};
