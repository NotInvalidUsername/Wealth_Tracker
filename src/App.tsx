/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  TabType,
  Transaction,
  AssetAccount,
  LiabilityLoan,
  MarketInsight,
} from './types';
import {
  INITIAL_TRANSACTIONS,
  ASSET_ACCOUNTS,
  LIABILITY_LOANS,
  MARKET_INSIGHTS,
} from './data';
import { Header } from './components/Header';
import { BottomNavBar } from './components/BottomNavBar';
import { DesktopSidebar } from './components/DesktopSidebar';
import { HomeDashboard } from './components/HomeDashboard';
import { AnalyticsView } from './components/AnalyticsView';
import { TransactionsView } from './components/TransactionsView';
import { NewTransactionView } from './components/NewTransactionView';
import { ProfileView } from './components/ProfileView';
import { AssetReportModal } from './components/AssetReportModal';
import { InsightModal } from './components/InsightModal';
import { NotificationModal } from './components/NotificationModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [assets, setAssets] = useState<AssetAccount[]>(ASSET_ACCOUNTS);
  const [liabilities, setLiabilities] = useState<LiabilityLoan[]>(LIABILITY_LOANS);

  // Modal states
  const [assetReportModalMode, setAssetReportModalMode] = useState<
    'add-asset' | 'reports' | null
  >(null);
  const [selectedInsight, setSelectedInsight] = useState<MarketInsight | null>(null);
  const [showNotifications, setShowNotifications] = useState(false);

  const totalAssets = assets.reduce((sum, a) => sum + a.amount, 0);
  const totalLiabilities = liabilities.reduce((sum, l) => sum + l.amount, 0);
  const totalNetWorth = totalAssets - totalLiabilities;

  const handleSaveTransaction = (newTx: Transaction) => {
    setTransactions((prev) => [newTx, ...prev]);
    // After logging a new transaction, navigate back to transactions view
    setActiveTab('transactions');
  };

  const handleAddAsset = (newAsset: AssetAccount) => {
    setAssets((prev) => [...prev, newAsset]);
  };

  const handleAddLiability = (newLiability: LiabilityLoan) => {
    setLiabilities((prev) => [...prev, newLiability]);
  };

  const handleSignOut = () => {
    alert('Session closed securely. Returning to Clarity Auth view.');
    setActiveTab('home');
  };

  return (
    <div className="min-h-screen bg-[#f7f9fb] text-[#191c1e] font-body-md flex flex-col">
      {/* Top Header App Bar */}
      <Header
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onToggleNotifications={() => setShowNotifications(true)}
        notificationCount={2}
      />

      {/* Desktop Navigation Side Rail */}
      <DesktopSidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenSettings={() => setActiveTab('profile')}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 md:px-12 py-6 md:py-8 md:pl-28">
        {activeTab === 'home' && (
          <HomeDashboard
            assets={assets}
            liabilities={liabilities}
            insights={MARKET_INSIGHTS}
            onOpenAddAssetModal={() => setAssetReportModalMode('add-asset')}
            onOpenReportsModal={() => setAssetReportModalMode('reports')}
            onSelectInsight={(insight) => setSelectedInsight(insight)}
          />
        )}

        {activeTab === 'analytics' && (
          <AnalyticsView
            onActionInsights={() => setSelectedInsight(MARKET_INSIGHTS[1])}
            onDownloadReport={() => setAssetReportModalMode('reports')}
          />
        )}

        {activeTab === 'transactions' && (
          <TransactionsView
            transactions={transactions}
            onOpenNewTransaction={() => setActiveTab('new-transaction')}
          />
        )}

        {activeTab === 'new-transaction' && (
          <NewTransactionView
            onSaveTransaction={handleSaveTransaction}
            onCancel={() => setActiveTab('transactions')}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileView
            onSignOut={handleSignOut}
            onSelectTab={setActiveTab}
            totalNetWorth={totalNetWorth}
            accountsCount={assets.length + 5}
          />
        )}
      </main>

      {/* Mobile Bottom Navigation Bar */}
      <BottomNavBar activeTab={activeTab} onSelectTab={setActiveTab} />

      {/* Modals & Popovers */}
      <AssetReportModal
        mode={assetReportModalMode}
        onClose={() => setAssetReportModalMode(null)}
        onAddAsset={handleAddAsset}
        onAddLiability={handleAddLiability}
        assets={assets}
        liabilities={liabilities}
        totalNetWorth={totalNetWorth}
      />

      <InsightModal
        insight={selectedInsight}
        onClose={() => setSelectedInsight(null)}
      />

      <NotificationModal
        isOpen={showNotifications}
        onClose={() => setShowNotifications(false)}
      />
    </div>
  );
}
