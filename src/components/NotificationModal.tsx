import React from 'react';

interface NotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationModal: React.FC<NotificationModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const notifications = [
    {
      id: 'notif-1',
      title: 'Monthly Dividend Distribution',
      subtitle: 'VTI ETF paid out +$46.00 to your Clarity Brokerage account.',
      time: 'Today, 07:00 AM',
      read: false,
    },
    {
      id: 'notif-2',
      title: 'Q2 2024 Real Estate Valuation Update',
      subtitle: 'Your North Hills property appreciated +5.2% based on new municipal sales data.',
      time: 'Yesterday, 02:14 PM',
      read: false,
    },
    {
      id: 'notif-3',
      title: 'Portfolio Optimization Suggestion',
      subtitle: 'Rebalance Tech Holdings to reduce portfolio volatility by 12%.',
      time: '3 days ago',
      read: true,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-end p-4 pt-16 bg-black/30 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-5 border border-[#c6c6cd]">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#eceef0]">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#006c49]">
              notifications
            </span>
            <h3 className="font-headline-md text-lg font-bold text-black">
              Notifications
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-[#eceef0] transition-colors text-[#45464d]"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        <div className="space-y-3 max-h-96 overflow-y-auto">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`p-3 rounded-xl transition-colors ${
                !n.read ? 'bg-[#6cf8bb]/10 border border-[#6cf8bb]/50' : 'bg-[#f2f4f6]'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-label-md text-xs text-black font-semibold">
                  {n.title}
                </span>
                {!n.read && (
                  <span className="w-2 h-2 rounded-full bg-[#006c49] shrink-0"></span>
                )}
              </div>
              <p className="text-xs text-[#45464d] leading-relaxed mb-1">
                {n.subtitle}
              </p>
              <p className="text-[10px] text-[#76777d] uppercase">{n.time}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-3 border-t border-[#eceef0]">
          <button
            onClick={onClose}
            className="w-full py-2 rounded-xl bg-black text-white text-xs font-semibold hover:opacity-90 transition-opacity"
          >
            Mark all as read & close
          </button>
        </div>
      </div>
    </div>
  );
};
