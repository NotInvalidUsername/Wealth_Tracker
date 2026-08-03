import React from 'react';
import { PROFILE_HEADSHOT_URL } from '../data';

interface ProfileViewProps {
  onSignOut: () => void;
  onSelectTab: (tab: any) => void;
  totalNetWorth: number;
  accountsCount: number;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  onSignOut,
  onSelectTab,
  totalNetWorth,
  accountsCount,
}) => {
  const settingsList = [
    {
      icon: 'security',
      title: 'Biometric Security & 2FA',
      subtitle: 'Enabled (FaceID & Hardware token)',
    },
    {
      icon: 'account_balance',
      title: 'Connected Financial Institutions',
      subtitle: `${accountsCount} active institutional feeds linked (Schwab, Chase, Vanguard)`,
    },
    {
      icon: 'picture_as_pdf',
      title: 'Institutional Tax & Underwriting Reports',
      subtitle: 'Download Q2 2024 Form 1099 consolidated audit pack',
    },
    {
      icon: 'sync_alt',
      title: 'Clarity Cloud Sync',
      subtitle: 'Last synchronized: Today at 09:42 AM',
    },
  ];

  return (
    <div className="space-y-6 pb-20 max-w-3xl mx-auto">
      {/* Profile Header */}
      <div className="glass-card rounded-2xl p-6 md:p-8 shadow-sm flex flex-col md:flex-row items-center gap-6 border border-[#c6c6cd]">
        <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#006c49] shadow-md shrink-0">
          <img
            src={PROFILE_HEADSHOT_URL}
            alt="Clarity Executive"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="text-center md:text-left flex-1">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
            <div>
              <h2 className="font-headline-md text-2xl font-bold text-black">
                Ryan H.
              </h2>
              <p className="text-sm text-[#45464d]">Clarity Private Client • ryannjh@gmail.com</p>
            </div>
            <span className="inline-flex items-center self-center md:self-auto px-3 py-1 rounded-full bg-[#6cf8bb] text-[#005236] text-xs font-semibold">
              Tier 1 • Wealth Management
            </span>
          </div>
          <div className="flex flex-wrap gap-6 mt-4 pt-4 border-t border-[#c6c6cd] text-sm">
            <div>
              <p className="text-xs text-[#76777d] uppercase">Consolidated Net Worth</p>
              <p className="font-data-mono font-bold text-black text-lg">
                ${totalNetWorth.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#76777d] uppercase">Security Level</p>
              <p className="font-semibold text-[#006c49] text-base">Institutional Shield</p>
            </div>
          </div>
        </div>
      </div>

      {/* Settings Options */}
      <div className="glass-card rounded-xl shadow-sm border border-[#c6c6cd] divide-y divide-[#eceef0] overflow-hidden">
        {settingsList.map((item, idx) => (
          <div
            key={idx}
            onClick={() => {
              if (item.title.includes('Tax')) {
                alert('Downloading Q2 2024 Consolidated Tax & Underwriting Pack (PDF)...');
              } else {
                alert(`${item.title}: Option selected`);
              }
            }}
            className="flex items-center justify-between p-4 md:p-5 hover:bg-[#f2f4f6] transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#eceef0] flex items-center justify-center text-[#45464d] group-hover:bg-[#6cf8bb]/30 group-hover:text-[#006c49] transition-colors">
                <span className="material-symbols-outlined">{item.icon}</span>
              </div>
              <div>
                <h4 className="font-label-md text-base font-semibold text-black">
                  {item.title}
                </h4>
                <p className="text-xs text-[#45464d]">{item.subtitle}</p>
              </div>
            </div>
            <span className="material-symbols-outlined text-[#76777d]">
              chevron_right
            </span>
          </div>
        ))}
      </div>

      {/* Quick Nav & Sign Out */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={() => onSelectTab('home')}
          className="flex-1 py-3 rounded-xl border border-[#c6c6cd] text-black font-label-md hover:bg-[#eceef0] transition-colors text-center"
        >
          Return to Dashboard
        </button>
        <button
          onClick={onSignOut}
          className="flex-1 py-3 rounded-xl bg-[#ffdad6] text-[#93000a] font-label-md hover:bg-[#ffdad6]/80 transition-colors text-center font-semibold"
        >
          Sign Out of Active Session
        </button>
      </div>
    </div>
  );
};
