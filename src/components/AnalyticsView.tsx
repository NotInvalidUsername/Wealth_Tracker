import React from 'react';
import { ANALYTICS_TIP_IMAGE_URL } from '../data';

interface AnalyticsViewProps {
  onActionInsights: () => void;
  onDownloadReport: () => void;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({
  onActionInsights,
  onDownloadReport,
}) => {
  return (
    <div className="space-y-6 pb-12">
      {/* Header Section */}
      <section className="mb-8">
        <h2 className="font-headline-lg text-3xl md:text-4xl font-bold text-black tracking-tight">
          Financial Analytics
        </h2>
        <p className="text-[#45464d] font-body-md text-base mt-1">
          Personalized spending insights for June 2024
        </p>
      </section>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Donut Chart: Spending by Category */}
        <div className="md:col-span-7 lg:col-span-8 glass-card rounded-xl p-6 shadow-sm flex flex-col items-center">
          <div className="w-full flex justify-between items-center mb-6">
            <h3 className="font-headline-md text-lg font-semibold text-black">
              Spending by Category
            </h3>
            <button
              onClick={() => alert('Category breakdown details copied to clipboard')}
              className="p-1.5 rounded-full hover:bg-[#f2f4f6] text-[#45464d] transition-colors"
              title="More options"
            >
              <span className="material-symbols-outlined">more_horiz</span>
            </button>
          </div>

          <div className="relative w-64 h-64 flex items-center justify-center my-2">
            {/* SVG Donut */}
            <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
              <circle
                cx="18"
                cy="18"
                r="15.915"
                fill="transparent"
                stroke="#f2f4f6"
                strokeWidth="3"
              />
              {/* Housing 45% */}
              <circle
                className="donut-segment"
                cx="18"
                cy="18"
                r="15.915"
                fill="transparent"
                stroke="#10B981"
                strokeWidth="3"
                strokeDasharray="45 55"
                strokeDashoffset="0"
              />
              {/* Groceries 25% */}
              <circle
                className="donut-segment"
                cx="18"
                cy="18"
                r="15.915"
                fill="transparent"
                stroke="#006c49"
                strokeWidth="3"
                strokeDasharray="25 75"
                strokeDashoffset="-45"
              />
              {/* Entertainment 15% */}
              <circle
                className="donut-segment"
                cx="18"
                cy="18"
                r="15.915"
                fill="transparent"
                stroke="#002113"
                strokeWidth="3"
                strokeDasharray="15 85"
                strokeDashoffset="-70"
              />
              {/* Others 15% */}
              <circle
                className="donut-segment"
                cx="18"
                cy="18"
                r="15.915"
                fill="transparent"
                stroke="#c6c6cd"
                strokeWidth="3"
                strokeDasharray="15 85"
                strokeDashoffset="-85"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-data-mono text-4xl font-bold text-black">$4,280</span>
              <span className="font-label-md text-xs text-[#45464d] uppercase tracking-wider mt-1">
                TOTAL SPENT
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full mt-8 border-t border-[#c6c6cd] pt-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#10B981]"></div>
              <span className="font-label-sm text-xs text-[#45464d] uppercase tracking-wider">
                Housing
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#006c49]"></div>
              <span className="font-label-sm text-xs text-[#45464d] uppercase tracking-wider">
                Groceries
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#002113]"></div>
              <span className="font-label-sm text-xs text-[#45464d] uppercase tracking-wider">
                Entertainment
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#c6c6cd]"></div>
              <span className="font-label-sm text-xs text-[#45464d] uppercase tracking-wider">
                Others
              </span>
            </div>
          </div>
        </div>

        {/* Bar Chart: Payment Mode */}
        <div className="md:col-span-5 lg:col-span-4 glass-card rounded-xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-headline-md text-lg font-semibold text-black mb-6">
              Spending by Payment Mode
            </h3>
            <div className="flex flex-col gap-6 h-[260px] justify-end">
              <div className="flex items-end gap-6 justify-around h-full border-b border-[#c6c6cd] pb-2">
                {/* Credit Card */}
                <div className="flex flex-col items-center gap-2 w-16">
                  <div
                    className="w-full bg-[#6cf8bb] rounded-t-lg bar-grow"
                    style={{ height: '80%' }}
                  ></div>
                  <span className="font-label-sm text-xs text-[#45464d] text-center">
                    Credit Card
                  </span>
                </div>
                {/* Debit Card */}
                <div className="flex flex-col items-center gap-2 w-16">
                  <div
                    className="w-full bg-[#006c49] rounded-t-lg bar-grow"
                    style={{ height: '55%' }}
                  ></div>
                  <span className="font-label-sm text-xs text-[#45464d] text-center">
                    Debit Card
                  </span>
                </div>
                {/* Cash */}
                <div className="flex flex-col items-center gap-2 w-16">
                  <div
                    className="w-full bg-[#c6c6cd] rounded-t-lg bar-grow"
                    style={{ height: '20%' }}
                  ></div>
                  <span className="font-label-sm text-xs text-[#45464d] text-center">
                    Cash
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-3 pt-4 border-t border-[#c6c6cd]">
            <div className="flex justify-between items-center text-sm">
              <span className="text-[#45464d]">Credit Usage</span>
              <span className="font-data-mono font-bold text-black">$2,840.00</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-[#45464d]">Debit Usage</span>
              <span className="font-data-mono font-bold text-black">$1,215.00</span>
            </div>
          </div>
        </div>

        {/* List: Top Spending Categories Depth */}
        <div className="md:col-span-12 glass-card rounded-xl p-6 shadow-sm overflow-hidden relative">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-headline-md text-lg font-semibold text-black">
              Top Categories Depth
            </h3>
            <button
              onClick={onDownloadReport}
              className="font-label-md text-xs font-semibold text-[#006c49] uppercase hover:underline"
            >
              Download Report
            </button>
          </div>

          <div className="space-y-6">
            {/* Category Row 1 */}
            <div className="group">
              <div className="flex justify-between items-end mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#eceef0] flex items-center justify-center">
                    <span className="material-symbols-outlined text-[#006c49]">
                      home
                    </span>
                  </div>
                  <div>
                    <p className="font-label-md text-sm font-semibold text-black">
                      Housing &amp; Utilities
                    </p>
                    <p className="text-xs text-[#45464d]">12 Transactions</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-data-mono font-semibold text-black">$1,926.00</p>
                  <p className="text-xs text-[#006c49] font-bold">45% of total</p>
                </div>
              </div>
              <div className="w-full h-1.5 bg-[#eceef0] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#006c49] rounded-full transition-all duration-700"
                  style={{ width: '45%' }}
                ></div>
              </div>
            </div>

            {/* Category Row 2 */}
            <div className="group">
              <div className="flex justify-between items-end mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#eceef0] flex items-center justify-center">
                    <span className="material-symbols-outlined text-[#006c49]">
                      shopping_cart
                    </span>
                  </div>
                  <div>
                    <p className="font-label-md text-sm font-semibold text-black">
                      Groceries &amp; Dining
                    </p>
                    <p className="text-xs text-[#45464d]">42 Transactions</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-data-mono font-semibold text-black">$1,070.00</p>
                  <p className="text-xs text-[#006c49] font-bold">25% of total</p>
                </div>
              </div>
              <div className="w-full h-1.5 bg-[#eceef0] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#006c49] rounded-full transition-all duration-700"
                  style={{ width: '25%' }}
                ></div>
              </div>
            </div>

            {/* Category Row 3 */}
            <div className="group">
              <div className="flex justify-between items-end mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#eceef0] flex items-center justify-center">
                    <span className="material-symbols-outlined text-[#006c49]">
                      theater_comedy
                    </span>
                  </div>
                  <div>
                    <p className="font-label-md text-sm font-semibold text-black">
                      Entertainment
                    </p>
                    <p className="text-xs text-[#45464d]">8 Transactions</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-data-mono font-semibold text-black">$642.00</p>
                  <p className="text-xs text-[#006c49] font-bold">15% of total</p>
                </div>
              </div>
              <div className="w-full h-1.5 bg-[#eceef0] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#006c49] rounded-full transition-all duration-700"
                  style={{ width: '15%' }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Atmospheric Highlight Card (Financial Tip) */}
        <div className="md:col-span-12 glass-card rounded-xl p-8 shadow-sm flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#6cf8bb]/20 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none"></div>
          <div className="relative z-10 flex-1">
            <h4 className="font-headline-md text-xl font-semibold text-black mb-2">
              Financial Tip
            </h4>
            <p className="text-[#45464d] text-base max-w-lg leading-relaxed">
              Your spending on 'Groceries' is 12% lower than last month. This saved you approximately $145. Consider diverting these funds into your High-Yield Savings Account.
            </p>
            <button
              onClick={onActionInsights}
              className="mt-6 bg-black text-white px-6 py-2.5 rounded-full font-label-md text-sm font-semibold hover:opacity-90 transition-opacity active:scale-95 shadow-sm"
            >
              Action Insights
            </button>
          </div>
          <div className="relative z-10 w-full md:w-auto">
            <img
              src={ANALYTICS_TIP_IMAGE_URL}
              alt="High-end 3D abstract visualization of growth and financial stability"
              className="w-full md:w-64 h-40 object-cover rounded-xl shadow-md border border-[#c6c6cd]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
