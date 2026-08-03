import React, { useState } from 'react';
import { AssetAccount, LiabilityLoan, MarketInsight } from '../types';

interface HomeDashboardProps {
  assets: AssetAccount[];
  liabilities: LiabilityLoan[];
  insights: MarketInsight[];
  onOpenAddAssetModal: () => void;
  onOpenReportsModal: () => void;
  onSelectInsight: (insight: MarketInsight) => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  assets,
  liabilities,
  insights,
  onOpenAddAssetModal,
  onOpenReportsModal,
  onSelectInsight,
}) => {
  const [chartRange, setChartRange] = useState<'1Y' | '5Y' | 'Max'>('1Y');

  const totalAssets = assets.reduce((s, a) => s + a.amount, 0);
  const totalLiabilities = liabilities.reduce((s, l) => s + l.amount, 0);
  const totalNetWorth = totalAssets - totalLiabilities;

  const formatCurrency = (val: number) => {
    return val.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  return (
    <div className="space-y-6">
      {/* Net Worth Hero Section */}
      <section className="mb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="font-label-md text-[#45464d] uppercase tracking-wider mb-1">
              Total Net Worth
            </p>
            <h2 className="font-display-lg text-4xl md:text-5xl font-bold text-black tracking-tight">
              ${formatCurrency(totalNetWorth)}
            </h2>
            <div className="flex items-center gap-2 mt-2">
              <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#6cf8bb] text-[#00714d] font-data-mono text-sm font-semibold">
                <span
                  className="material-symbols-outlined text-sm mr-1"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  trending_up
                </span>
                +4.2%
              </span>
              <span className="text-[#45464d] font-body-md text-sm">vs last month</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={onOpenAddAssetModal}
              className="px-4 py-2.5 rounded-xl bg-black text-white font-label-md hover:opacity-90 transition-opacity shadow-sm active:scale-95"
            >
              Add Asset
            </button>
            <button
              onClick={onOpenReportsModal}
              className="px-4 py-2.5 rounded-xl border border-[#c6c6cd] text-black font-label-md hover:bg-[#eceef0] transition-colors active:scale-95"
            >
              Reports
            </button>
          </div>
        </div>

        {/* Main Wealth Trend Chart */}
        <div className="glass-card rounded-xl p-6 shadow-sm overflow-hidden relative">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-headline-md text-xl font-semibold text-black">
              Wealth Progression
            </h3>
            <div className="flex bg-[#f2f4f6] p-1 rounded-lg">
              {(['1Y', '5Y', 'Max'] as const).map((range) => (
                <button
                  key={range}
                  onClick={() => setChartRange(range)}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                    chartRange === range
                      ? 'bg-white shadow-sm text-black'
                      : 'text-[#45464d] hover:text-black'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>

          <div className="h-64 w-full relative flex items-end justify-between px-2 group">
            {/* SVG Chart */}
            <svg
              className="absolute inset-0 w-full h-full"
              preserveAspectRatio="none"
              viewBox="0 0 1000 200"
            >
              <defs>
                <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#10B981" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d={
                  chartRange === '1Y'
                    ? 'M0,180 Q100,160 200,170 T400,140 T600,100 T800,80 T1000,50 L1000,200 L0,200 Z'
                    : chartRange === '5Y'
                    ? 'M0,190 Q150,175 300,160 T600,110 T850,60 T1000,30 L1000,200 L0,200 Z'
                    : 'M0,195 Q200,180 400,140 T750,70 T1000,20 L1000,200 L0,200 Z'
                }
                fill="url(#chartFill)"
              />
              <path
                d={
                  chartRange === '1Y'
                    ? 'M0,180 Q100,160 200,170 T400,140 T600,100 T800,80 T1000,50'
                    : chartRange === '5Y'
                    ? 'M0,190 Q150,175 300,160 T600,110 T850,60 T1000,30'
                    : 'M0,195 Q200,180 400,140 T750,70 T1000,20'
                }
                fill="none"
                stroke="#10B981"
                strokeLinecap="round"
                strokeWidth="3.5"
              />
            </svg>

            {/* Horizontal Grid Lines */}
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20 py-2">
              <div className="border-b border-[#76777d]"></div>
              <div className="border-b border-[#76777d]"></div>
              <div className="border-b border-[#76777d]"></div>
              <div className="border-b border-[#76777d]"></div>
            </div>

            {/* Chart Labels */}
            <div className="flex w-full justify-between items-end relative h-full pt-8 pb-2 text-xs text-[#45464d] font-data-mono">
              <span>JAN</span>
              <span>MAR</span>
              <span>MAY</span>
              <span>JUL</span>
              <span>SEP</span>
              <span>NOV</span>
              <span>DEC</span>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid for Stats */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Total Assets Card */}
        <div className="md:col-span-4 glass-card rounded-xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#6cf8bb] flex items-center justify-center text-[#00714d]">
                <span className="material-symbols-outlined">account_balance</span>
              </div>
              <h4 className="font-headline-md text-sm font-semibold text-black">
                Total Assets
              </h4>
            </div>
            <p className="font-data-mono text-2xl font-bold text-black">
              ${formatCurrency(totalAssets)}
            </p>
            <p className="text-xs text-[#45464d] mt-1">
              {assets.length + 5} Accounts Connected
            </p>
          </div>
          <div className="mt-6 pt-6 border-t border-[#c6c6cd]">
            <ul className="space-y-3">
              {assets.map((asset) => (
                <li key={asset.id} className="flex justify-between text-base">
                  <span className="text-[#45464d]">{asset.name}</span>
                  <span className="font-data-mono font-medium text-black">
                    ${formatCurrency(asset.amount)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Total Liabilities Card */}
        <div className="md:col-span-4 glass-card rounded-xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#ffdad6] flex items-center justify-center text-[#93000a]">
                <span className="material-symbols-outlined">credit_card</span>
              </div>
              <h4 className="font-headline-md text-sm font-semibold text-black">
                Total Liabilities
              </h4>
            </div>
            <p className="font-data-mono text-2xl font-bold text-black">
              ${formatCurrency(totalLiabilities)}
            </p>
            <p className="text-xs text-[#45464d] mt-1">
              {liabilities.length} Active Loans
            </p>
          </div>
          <div className="mt-6 pt-6 border-t border-[#c6c6cd]">
            <ul className="space-y-3">
              {liabilities.map((loan) => (
                <li key={loan.id} className="flex justify-between text-base">
                  <span className="text-[#45464d]">{loan.name}</span>
                  <span className="font-data-mono font-medium text-black">
                    ${formatCurrency(loan.amount)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Monthly Summary / Progress Card */}
        <div className="md:col-span-4 glass-card rounded-xl p-6 shadow-sm">
          <h4 className="font-headline-md text-lg font-semibold mb-6 text-black">
            Monthly Summary
          </h4>
          <div className="space-y-8">
            {/* Income Progress */}
            <div>
              <div className="flex justify-between items-end mb-2">
                <div>
                  <p className="text-xs text-[#45464d] uppercase tracking-wider">
                    Monthly Income
                  </p>
                  <p className="font-data-mono text-lg font-bold text-black">
                    $24,500.00
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#006c49]">92% of target</span>
              </div>
              <div className="h-2 w-full bg-[#e0e3e5] rounded-full overflow-hidden">
                <div className="h-full bg-[#006c49] w-[92%] rounded-full transition-all duration-1000"></div>
              </div>
            </div>

            {/* Expenses Progress */}
            <div>
              <div className="flex justify-between items-end mb-2">
                <div>
                  <p className="text-xs text-[#45464d] uppercase tracking-wider">
                    Monthly Expenses
                  </p>
                  <p className="font-data-mono text-lg font-bold text-black">
                    $8,420.00
                  </p>
                </div>
                <span className="text-xs font-medium text-[#45464d]">64% of budget</span>
              </div>
              <div className="h-2 w-full bg-[#e0e3e5] rounded-full overflow-hidden">
                <div className="h-full bg-black w-[64%] rounded-full transition-all duration-1000"></div>
              </div>
            </div>

            {/* Estimated Savings Banner */}
            <div className="p-4 bg-[#f2f4f6] rounded-xl">
              <p className="text-xs text-[#45464d] mb-1">Estimated Savings</p>
              <div className="flex items-center justify-between">
                <span className="font-data-mono text-xl font-bold text-[#006c49]">
                  +$16,080.00
                </span>
                <span
                  className="material-symbols-outlined text-[#006c49]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  trending_up
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Market Insights Section */}
      <section className="mt-8">
        <h3 className="font-headline-md text-xl font-semibold mb-6 text-black">
          Market Insights
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {insights.map((insight) => (
            <div
              key={insight.id}
              onClick={() => onSelectInsight(insight)}
              className="flex gap-4 p-4 glass-card rounded-xl hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="w-24 h-24 shrink-0 rounded-lg overflow-hidden border border-[#c6c6cd]">
                <img
                  src={insight.imageUrl}
                  alt={insight.imageAlt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="flex flex-col justify-between">
                <div>
                  <h5 className="font-headline-md text-base font-semibold text-black mb-1">
                    {insight.title}
                  </h5>
                  <p className="text-sm text-[#45464d] line-clamp-2">
                    {insight.description}
                  </p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectInsight(insight);
                  }}
                  className="inline-block mt-2 text-[#006c49] font-label-md text-sm hover:underline text-left font-semibold"
                >
                  {insight.actionText}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
