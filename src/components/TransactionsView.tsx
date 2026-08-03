import React, { useState, useMemo } from 'react';
import { Transaction } from '../types';

interface TransactionsViewProps {
  transactions: Transaction[];
  onOpenNewTransaction: () => void;
}

export const TransactionsView: React.FC<TransactionsViewProps> = ({
  transactions,
  onOpenNewTransaction,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'income' | 'expense' | 'date-range'>('all');
  const [showDateModal, setShowDateModal] = useState(false);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((tx) => {
      const matchesSearch =
        tx.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tx.institution.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tx.category.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;

      if (filterType === 'income') return tx.type === 'income';
      if (filterType === 'expense') return tx.type === 'expense';
      return true;
    });
  }, [transactions, searchQuery, filterType]);

  // Group transactions by dateGroup
  const grouped = useMemo(() => {
    const groups: { [key: string]: Transaction[] } = {};
    const order = ['Today', 'Yesterday', 'Oct 24, 2023', 'Older'];

    filteredTransactions.forEach((tx) => {
      const key = tx.dateGroup || 'Older';
      if (!groups[key]) groups[key] = [];
      groups[key].push(tx);
    });

    return order
      .filter((k) => groups[k] && groups[k].length > 0)
      .map((k) => ({
        label: k,
        items: groups[k],
        total: groups[k].reduce(
          (sum, tx) => (tx.type === 'income' ? sum + tx.amount : sum - tx.amount),
          0
        ),
      }));
  }, [filteredTransactions]);

  const formatCurrencySigned = (amount: number, type: 'income' | 'expense') => {
    const sign = type === 'income' ? '+' : '-';
    return `${sign}$${amount.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  const formatGroupTotal = (total: number) => {
    const sign = total >= 0 ? '+' : '-';
    const val = Math.abs(total);
    return `${sign}$${val.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  return (
    <div className="space-y-6 pb-20 relative">
      {/* Search and Filter Section */}
      <section className="mb-6 space-y-5">
        <div className="relative w-full max-w-2xl">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#45464d]">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search transactions, merchants, or categories"
            className="w-full pl-12 pr-4 py-3.5 bg-white border border-[#c6c6cd] rounded-xl focus:outline-none focus:border-[#006c49] focus:ring-1 focus:ring-[#006c49] transition-all font-body-md shadow-sm text-black placeholder:text-[#76777d]"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#45464d] hover:text-black"
            >
              <span className="material-symbols-outlined text-lg">close</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-3 overflow-x-auto hide-scrollbar pb-1">
          <button
            onClick={() => setFilterType('all')}
            className={`px-5 py-2.5 rounded-full font-label-md text-sm flex items-center gap-2 whitespace-nowrap transition-all ${
              filterType === 'all'
                ? 'bg-[#006c49] text-white shadow-sm'
                : 'bg-[#e6e8ea] text-black hover:bg-[#e0e3e5]'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">filter_list</span>
            All
          </button>
          <button
            onClick={() => setFilterType('income')}
            className={`px-5 py-2.5 rounded-full font-label-md text-sm transition-all whitespace-nowrap ${
              filterType === 'income'
                ? 'bg-[#006c49] text-white shadow-sm'
                : 'bg-[#e6e8ea] text-black hover:bg-[#e0e3e5]'
            }`}
          >
            Income
          </button>
          <button
            onClick={() => setFilterType('expense')}
            className={`px-5 py-2.5 rounded-full font-label-md text-sm transition-all whitespace-nowrap ${
              filterType === 'expense'
                ? 'bg-[#006c49] text-white shadow-sm'
                : 'bg-[#e6e8ea] text-black hover:bg-[#e0e3e5]'
            }`}
          >
            Expense
          </button>
          <button
            onClick={() => {
              setFilterType('date-range');
              setShowDateModal(true);
            }}
            className={`px-5 py-2.5 rounded-full font-label-md text-sm flex items-center gap-2 transition-all whitespace-nowrap ${
              filterType === 'date-range'
                ? 'bg-[#006c49] text-white shadow-sm'
                : 'bg-[#e6e8ea] text-black hover:bg-[#e0e3e5]'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">calendar_today</span>
            Date Range
          </button>
        </div>
      </section>

      {/* Transaction Group List */}
      {grouped.length === 0 ? (
        <div className="bg-white rounded-xl p-12 text-center border border-[#c6c6cd] shadow-sm">
          <span className="material-symbols-outlined text-4xl text-[#76777d] mb-2">
            receipt_long
          </span>
          <p className="font-headline-md text-lg text-black font-semibold">
            No transactions found
          </p>
          <p className="text-sm text-[#45464d] mt-1">
            Try adjusting your search query or filter options.
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {grouped.map((group) => (
            <section key={group.label}>
              <div className="flex items-center justify-between mb-3 px-1">
                <h2 className="font-label-md text-xs text-[#45464d] uppercase tracking-wider font-bold">
                  {group.label}
                </h2>
                <span
                  className={`font-data-mono text-xs font-semibold ${
                    group.total >= 0 ? 'text-[#006c49]' : 'text-[#ba1a1a]'
                  }`}
                >
                  {formatGroupTotal(group.total)}
                </span>
              </div>
              <div className="bg-white rounded-xl shadow-sm border border-[#c6c6cd] divide-y divide-[#eceef0] overflow-hidden">
                {group.items.map((tx) => (
                  <div
                    key={tx.id}
                    className="flex items-center p-4 hover:bg-[#f2f4f6] transition-colors cursor-pointer group"
                  >
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center mr-4 transition-colors ${
                        tx.type === 'income'
                          ? 'bg-[#6cf8bb]/30 text-[#006c49] group-hover:bg-[#6cf8bb]/50'
                          : 'bg-[#e0e3e5] text-[#45464d] group-hover:bg-[#d8dadc]'
                      }`}
                    >
                      <span
                        className="material-symbols-outlined"
                        style={tx.type === 'income' ? { fontVariationSettings: "'FILL' 1" } : undefined}
                      >
                        {tx.icon || 'receipt'}
                      </span>
                    </div>

                    <div className="flex-grow min-w-0">
                      <h3 className="font-label-md text-base font-semibold text-black truncate">
                        {tx.title}
                      </h3>
                      <p className="text-xs text-[#45464d] truncate mt-0.5">
                        {tx.institution}
                      </p>
                    </div>

                    <div className="text-right ml-4 shrink-0">
                      <p
                        className={`font-data-mono font-semibold text-base ${
                          tx.type === 'income' ? 'text-[#006c49]' : 'text-[#ba1a1a]'
                        }`}
                      >
                        {formatCurrencySigned(tx.amount, tx.type)}
                      </p>
                      <p className="text-[11px] text-[#76777d] uppercase tracking-wider mt-0.5">
                        {tx.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* Floating Action Button (+) */}
      <button
        onClick={onOpenNewTransaction}
        aria-label="Add new transaction"
        className="fixed bottom-24 right-4 md:right-12 w-14 h-14 bg-black text-white rounded-full shadow-xl flex items-center justify-center active:scale-95 transition-transform z-40 hover:bg-black/90 group"
      >
        <span className="material-symbols-outlined text-[30px] group-hover:rotate-90 transition-transform duration-200">
          add
        </span>
      </button>

      {/* Date Range info modal */}
      {showDateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 border border-[#c6c6cd]">
            <h3 className="font-headline-md text-xl font-bold text-black mb-3">
              Date Range Filter
            </h3>
            <p className="text-sm text-[#45464d] mb-6">
              You are viewing consolidated transactions for the Q2 2024 billing cycle (June 1 - June 30, 2024).
            </p>
            <button
              onClick={() => {
                setShowDateModal(false);
                setFilterType('all');
              }}
              className="w-full py-3 rounded-xl bg-black text-white font-label-md hover:opacity-90 transition-opacity"
            >
              Reset to All
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
