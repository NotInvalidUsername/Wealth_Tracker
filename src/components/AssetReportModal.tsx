import React, { useState } from 'react';
import { AssetAccount, LiabilityLoan } from '../types';

interface AssetReportModalProps {
  mode: 'add-asset' | 'reports' | null;
  onClose: () => void;
  onAddAsset: (newAsset: AssetAccount) => void;
  onAddLiability: (newLiability: LiabilityLoan) => void;
  assets: AssetAccount[];
  liabilities: LiabilityLoan[];
  totalNetWorth: number;
}

export const AssetReportModal: React.FC<AssetReportModalProps> = ({
  mode,
  onClose,
  onAddAsset,
  onAddLiability,
  assets,
  liabilities,
  totalNetWorth,
}) => {
  const [tab, setTab] = useState<'asset' | 'liability'>('asset');
  const [name, setName] = useState('');
  const [category, setCategory] = useState<'Brokerage' | 'Real Estate' | 'Cash & EQ' | 'Mortgage' | 'Auto Loan' | 'Credit Cards'>('Brokerage');
  const [amount, setAmount] = useState('');

  if (!mode) return null;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseFloat(amount);
    if (!name || isNaN(num)) return;

    if (tab === 'asset') {
      onAddAsset({
        id: `asset-${Date.now()}`,
        name,
        category: category as 'Brokerage' | 'Real Estate' | 'Cash & EQ',
        amount: num,
      });
    } else {
      onAddLiability({
        id: `liab-${Date.now()}`,
        name,
        category: category as 'Mortgage' | 'Auto Loan' | 'Credit Cards',
        amount: num,
      });
    }
    onClose();
  };

  const totalAssets = assets.reduce((s, a) => s + a.amount, 0);
  const totalLiabilities = liabilities.reduce((s, l) => s + l.amount, 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 md:p-8 border border-[#c6c6cd] animate-in fade-in zoom-in-95 duration-200">
        {mode === 'add-asset' ? (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-headline-md text-2xl font-bold text-black">
                Add Balance Account
              </h3>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-[#eceef0] transition-colors text-[#45464d]"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {/* Tab switch */}
            <div className="flex p-1 bg-[#f2f4f6] rounded-xl mb-6">
              <button
                type="button"
                onClick={() => {
                  setTab('asset');
                  setCategory('Brokerage');
                }}
                className={`flex-1 py-2.5 rounded-lg font-label-md transition-all ${
                  tab === 'asset'
                    ? 'bg-white text-black shadow-sm'
                    : 'text-[#45464d] hover:bg-[#e6e8ea]'
                }`}
              >
                Asset Account
              </button>
              <button
                type="button"
                onClick={() => {
                  setTab('liability');
                  setCategory('Mortgage');
                }}
                className={`flex-1 py-2.5 rounded-lg font-label-md transition-all ${
                  tab === 'liability'
                    ? 'bg-white text-black shadow-sm'
                    : 'text-[#45464d] hover:bg-[#e6e8ea]'
                }`}
              >
                Liability / Loan
              </button>
            </div>

            <form onSubmit={handleAdd} className="space-y-5">
              <div>
                <label className="block font-label-sm text-xs text-[#45464d] uppercase tracking-wider mb-2">
                  Account or Property Name
                </label>
                <input
                  type="text"
                  required
                  placeholder={tab === 'asset' ? 'e.g. Schwab Roth IRA' : 'e.g. Audi Auto Financing'}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white border border-[#c6c6cd] rounded-xl px-4 py-3 text-black font-body-md focus:border-[#006c49]"
                />
              </div>

              <div>
                <label className="block font-label-sm text-xs text-[#45464d] uppercase tracking-wider mb-2">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full bg-white border border-[#c6c6cd] rounded-xl px-4 py-3 text-black font-body-md focus:border-[#006c49]"
                >
                  {tab === 'asset' ? (
                    <>
                      <option value="Brokerage">Brokerage</option>
                      <option value="Real Estate">Real Estate</option>
                      <option value="Cash & EQ">Cash & EQ</option>
                    </>
                  ) : (
                    <>
                      <option value="Mortgage">Mortgage</option>
                      <option value="Auto Loan">Auto Loan</option>
                      <option value="Credit Cards">Credit Cards</option>
                    </>
                  )}
                </select>
              </div>

              <div>
                <label className="block font-label-sm text-xs text-[#45464d] uppercase tracking-wider mb-2">
                  Current Value ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  required
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full bg-white border border-[#c6c6cd] rounded-xl px-4 py-3 text-black font-data-mono text-lg focus:border-[#006c49]"
                />
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-3 rounded-xl border border-[#c6c6cd] text-black font-label-md hover:bg-[#eceef0] transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-[#006c49] text-white font-label-md hover:opacity-90 transition-opacity shadow-md"
                >
                  {tab === 'asset' ? 'Add Asset' : 'Add Liability'}
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-headline-md text-2xl font-bold text-black">
                Wealth Audit & Report
              </h3>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-[#eceef0] transition-colors text-[#45464d]"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="bg-[#f2f4f6] rounded-2xl p-5 mb-6 space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-[#45464d]">Total Consolidated Assets</span>
                <span className="font-data-mono font-bold text-[#006c49]">
                  ${totalAssets.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-[#45464d]">Total Active Liabilities</span>
                <span className="font-data-mono font-bold text-[#ba1a1a]">
                  -${totalLiabilities.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="border-t border-[#c6c6cd] pt-3 flex justify-between items-center">
                <span className="font-bold text-black">Net Worth Value</span>
                <span className="font-data-mono font-bold text-xl text-black">
                  ${totalNetWorth.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            <p className="text-sm text-[#45464d] mb-6 leading-relaxed">
              This summary report is generated from your connected brokerage, banking, and real estate valuation feeds. Export to PDF or CSV for tax advisors or institutional underwriting.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  alert('Generating PDF Report... Download initiated.');
                  onClose();
                }}
                className="flex-1 py-3 rounded-xl bg-black text-white font-label-md hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-sm">download</span>
                Export PDF
              </button>
              <button
                onClick={onClose}
                className="py-3 px-6 rounded-xl border border-[#c6c6cd] text-black font-label-md hover:bg-[#eceef0] transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
