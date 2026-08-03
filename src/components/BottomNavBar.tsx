import React from 'react';
import { TabType } from '../types';

interface BottomNavBarProps {
  activeTab: TabType;
  onSelectTab: (tab: TabType) => void;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({
  activeTab,
  onSelectTab,
}) => {
  // Suppress bottom nav on task-focused screen ('new-transaction') per design specs
  if (activeTab === 'new-transaction') {
    return null;
  }

  const items: { id: TabType; label: string; icon: string; filledIcon: boolean }[] = [
    { id: 'home', label: 'Home', icon: 'dashboard', filledIcon: activeTab === 'home' },
    { id: 'transactions', label: 'Transactions', icon: 'receipt_long', filledIcon: activeTab === 'transactions' },
    { id: 'analytics', label: 'Analytics', icon: 'analytics', filledIcon: activeTab === 'analytics' },
    { id: 'profile', label: 'Profile', icon: 'person', filledIcon: activeTab === 'profile' },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 w-full z-50 bg-white shadow-lg border-t border-[#c6c6cd]">
      <div className="flex justify-around items-center h-16 w-full max-w-md mx-auto">
        {items.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`flex flex-col items-center justify-center px-3 py-1 active:scale-95 transition-all duration-150 ${
                isActive
                  ? 'text-[#006c49] bg-[#6cf8bb] rounded-xl'
                  : 'text-[#45464d] hover:text-black'
              }`}
            >
              <span
                className="material-symbols-outlined"
                style={item.filledIcon ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                {item.icon}
              </span>
              <span className="font-label-sm text-xs">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
