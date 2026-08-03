import React from 'react';
import { TabType } from '../types';
import { PROFILE_HEADSHOT_URL } from '../data';

interface HeaderProps {
  activeTab: TabType;
  onSelectTab: (tab: TabType) => void;
  onToggleNotifications: () => void;
  notificationCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  onToggleNotifications,
  notificationCount,
}) => {
  if (activeTab === 'new-transaction') {
    return (
      <header className="w-full top-0 sticky z-50 bg-[#f7f9fb] shadow-sm transition-opacity">
        <div className="flex items-center justify-between px-4 md:px-12 py-4 max-w-[1200px] mx-auto">
          <div className="flex items-center gap-4">
            <button
              onClick={() => onSelectTab('transactions')}
              className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-[#eceef0] transition-colors"
              aria-label="Back to transactions"
            >
              <span className="material-symbols-outlined text-black">arrow_back</span>
            </button>
            <h1 className="font-headline-md text-2xl font-bold text-black">New Transaction</h1>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={onToggleNotifications}
              className="relative p-2 rounded-full hover:bg-[#eceef0] transition-colors text-black"
              aria-label="Notifications"
            >
              <span className="material-symbols-outlined">notifications</span>
              {notificationCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#10B981]"></span>
              )}
            </button>
            <button
              onClick={() => onSelectTab('profile')}
              className="w-8 h-8 rounded-full bg-[#e6e8ea] overflow-hidden border border-[#c6c6cd] hover:ring-2 hover:ring-[#006c49] transition-all"
            >
              <img
                src={PROFILE_HEADSHOT_URL}
                alt="Profile headshot"
                className="w-full h-full object-cover"
              />
            </button>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="w-full top-0 sticky bg-[#f7f9fb] shadow-sm z-50">
      <div className="flex items-center justify-between px-4 md:px-12 py-4 max-w-[1200px] mx-auto">
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => onSelectTab('home')}
        >
          <div className="w-10 h-10 rounded-full overflow-hidden border border-[#c6c6cd] group-hover:ring-2 group-hover:ring-[#006c49] transition-all">
            <img
              src={PROFILE_HEADSHOT_URL}
              alt="Clarity Wealth Executive headshot"
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="font-headline-md text-2xl font-bold text-black">Clarity Wealth</h1>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleNotifications}
            className="relative p-2 rounded-full hover:bg-[#eceef0] transition-colors text-black flex items-center justify-center"
            aria-label="Notifications"
          >
            <span className="material-symbols-outlined">notifications</span>
            {notificationCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#10B981]"></span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
