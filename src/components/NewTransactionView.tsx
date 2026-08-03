import React, { useState } from 'react';
import { Transaction } from '../types';

interface NewTransactionViewProps {
  onSaveTransaction: (newTx: Transaction) => void;
  onCancel: () => void;
}

export const NewTransactionView: React.FC<NewTransactionViewProps> = ({
  onSaveTransaction,
  onCancel,
}) => {
  const [type, setType] = useState<'expense' | 'income'>('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<Transaction['category']>('Dining');
  const [paymentMode, setPaymentMode] = useState<Transaction['paymentMode']>('Credit/Debit Card');
  const [date, setDate] = useState('2024-06-25');
  const [note, setNote] = useState('');
  const [attachedReceipt, setAttachedReceipt] = useState<string | null>(null);
  const [labels, setLabels] = useState<string[]>([]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseFloat(amount);
    if (isNaN(num) || num <= 0) {
      alert('Please enter a valid amount greater than $0.00');
      return;
    }

    const categoryIconMap: Record<string, string> = {
      Housing: 'home',
      Groceries: 'shopping_bag',
      Entertainment: 'theater_comedy',
      Coffee: 'coffee',
      Salary: 'account_balance',
      Dividend: 'payments',
      Utilities: 'electric_bolt',
      Dining: 'restaurant',
      Shopping: 'shopping_cart',
      Healthcare: 'medical_services',
      Other: 'receipt',
    };

    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      title: note ? note.trim() : `${category} • ${paymentMode}`,
      amount: num,
      type,
      category,
      paymentMode,
      dateGroup: 'Today',
      rawDate: date,
      institution:
        paymentMode === 'Credit/Debit Card'
          ? 'Visa •••• 8812'
          : paymentMode === 'Bank Transfer'
          ? 'ACH Transfer'
          : 'Cash',
      time: timeStr,
      note,
      icon: categoryIconMap[category] || 'receipt',
      isCustom: true,
    };

    onSaveTransaction(newTx);
  };

  const handleAttachReceipt = () => {
    const filename = `receipt_${Math.floor(Math.random() * 8999 + 1000)}.pdf`;
    setAttachedReceipt(filename);
  };

  const handleAddLabel = () => {
    const label = prompt('Enter a custom tag or label (e.g., #tax-deductible, #travel):');
    if (label && label.trim() && !labels.includes(label.trim())) {
      setLabels([...labels, label.trim()]);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-4 pb-24">
      {/* Transaction Form Canvas */}
      <form onSubmit={handleSave}>
        <div className="bg-white rounded-xl p-6 custom-shadow border border-[#c6c6cd]/40">
          {/* Type Toggle */}
          <div className="flex items-center justify-center p-1 bg-[#f2f4f6] rounded-lg mb-8">
            <button
              type="button"
              id="expenseToggle"
              onClick={() => {
                setType('expense');
                setCategory('Dining');
              }}
              className={`flex-1 py-3 text-center rounded-md font-label-md transition-all ${
                type === 'expense'
                  ? 'bg-white text-black shadow-sm font-bold'
                  : 'text-[#45464d] hover:bg-[#e6e8ea]'
              }`}
            >
              Expense
            </button>
            <button
              type="button"
              id="incomeToggle"
              onClick={() => {
                setType('income');
                setCategory('Salary');
              }}
              className={`flex-1 py-3 text-center rounded-md font-label-md transition-all ${
                type === 'income'
                  ? 'bg-white text-black shadow-sm font-bold'
                  : 'text-[#45464d] hover:bg-[#e6e8ea]'
              }`}
            >
              Income
            </button>
          </div>

          {/* Amount Input */}
          <div className="mb-8 text-center">
            <label className="block font-label-sm text-xs text-[#45464d] mb-2 uppercase tracking-wider font-semibold">
              Amount
            </label>
            <div className="relative flex items-center justify-center">
              <span className="absolute left-1/4 -ml-6 md:left-24 font-display-lg text-4xl md:text-5xl text-[#76777d]">
                $
              </span>
              <input
                type="number"
                step="0.01"
                required
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                autoFocus
                className="w-full bg-transparent border-none text-center font-display-lg text-4xl md:text-5xl p-0 focus:ring-0 placeholder:text-[#c6c6cd] text-black"
              />
            </div>
            <div className="w-1/2 mx-auto h-[1px] bg-[#c6c6cd] mt-2"></div>
          </div>

          <div className="space-y-6">
            {/* Category */}
            <div>
              <label className="block font-label-sm text-xs text-[#45464d] uppercase tracking-wider font-semibold mb-2">
                Category
              </label>
              <div className="relative">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full appearance-none bg-white border border-[#c6c6cd] rounded-lg px-4 py-3 text-black font-body-md focus:border-[#006c49] pr-10"
                >
                  <option value="Housing">Housing</option>
                  <option value="Groceries">Groceries &amp; Dining</option>
                  <option value="Dining">Dining Out</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Shopping">Shopping</option>
                  <option value="Coffee">Coffee</option>
                  <option value="Utilities">Utilities</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Salary">Salary / Payroll</option>
                  <option value="Dividend">Dividend &amp; Yields</option>
                  <option value="Other">Other</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
                  <span className="material-symbols-outlined text-[#45464d]">
                    expand_more
                  </span>
                </div>
              </div>
            </div>

            {/* Payment Mode */}
            <div>
              <label className="block font-label-sm text-xs text-[#45464d] uppercase tracking-wider font-semibold mb-2">
                Payment Mode
              </label>
              <div className="relative">
                <select
                  value={paymentMode}
                  onChange={(e) => setPaymentMode(e.target.value as any)}
                  className="w-full appearance-none bg-white border border-[#c6c6cd] rounded-lg px-4 py-3 text-black font-body-md focus:border-[#006c49] pr-10"
                >
                  <option value="Bank Transfer">Bank Transfer</option>
                  <option value="Credit/Debit Card">Credit/Debit Card</option>
                  <option value="Cash">Cash</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
                  <span className="material-symbols-outlined text-[#45464d]">
                    account_balance_wallet
                  </span>
                </div>
              </div>
            </div>

            {/* Date Picker */}
            <div>
              <label className="block font-label-sm text-xs text-[#45464d] uppercase tracking-wider font-semibold mb-2">
                Date
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-white border border-[#c6c6cd] rounded-lg px-4 py-3 text-black font-body-md focus:border-[#006c49]"
                />
              </div>
            </div>

            {/* Note (Optional) */}
            <div>
              <label className="block font-label-sm text-xs text-[#45464d] uppercase tracking-wider font-semibold mb-2">
                Note (Optional)
              </label>
              <textarea
                rows={3}
                placeholder="What was this for?"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full bg-white border border-[#c6c6cd] rounded-lg px-4 py-3 text-black font-body-md focus:border-[#006c49] resize-none placeholder:text-[#76777d]"
              ></textarea>
            </div>
          </div>
        </div>

        {/* Attachment/Extra Section (Bento Style) */}
        <div className="grid grid-cols-2 gap-4 mt-6">
          <div
            onClick={handleAttachReceipt}
            className={`p-4 rounded-xl flex flex-col items-center justify-center border border-dashed border-[#c6c6cd] hover:bg-[#e6e8ea] transition-colors cursor-pointer group ${
              attachedReceipt ? 'bg-[#6cf8bb]/20 border-[#006c49]' : 'bg-[#f2f4f6]'
            }`}
          >
            <span className="material-symbols-outlined text-[#45464d] group-hover:text-[#006c49] mb-1">
              {attachedReceipt ? 'check_circle' : 'add_a_photo'}
            </span>
            <span className="font-label-sm text-xs text-black font-semibold truncate max-w-[160px]">
              {attachedReceipt ? `Attached: ${attachedReceipt}` : 'Attach Receipt'}
            </span>
          </div>

          <div
            onClick={handleAddLabel}
            className={`p-4 rounded-xl flex flex-col items-center justify-center border border-dashed border-[#c6c6cd] hover:bg-[#e6e8ea] transition-colors cursor-pointer group ${
              labels.length > 0 ? 'bg-[#6cf8bb]/20 border-[#006c49]' : 'bg-[#f2f4f6]'
            }`}
          >
            <span className="material-symbols-outlined text-[#45464d] group-hover:text-[#006c49] mb-1">
              {labels.length > 0 ? 'label' : 'sell'}
            </span>
            <span className="font-label-sm text-xs text-black font-semibold truncate max-w-[160px]">
              {labels.length > 0 ? labels.join(', ') : 'Add Labels'}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-10 space-y-3">
          <button
            type="submit"
            className="w-full bg-[#006c49] text-white font-label-md py-5 rounded-xl shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-base font-semibold"
          >
            <span className="material-symbols-outlined">check_circle</span>
            Save Transaction
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="w-full bg-transparent text-[#45464d] hover:text-black font-label-md py-3 rounded-xl transition-colors text-sm"
          >
            Cancel and return
          </button>
          <p className="text-center mt-3 font-label-sm text-xs text-[#76777d]">
            Auto-syncing with Clarity Cloud
          </p>
        </div>
      </form>
    </div>
  );
};
