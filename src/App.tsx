import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { Dashboard } from './pages/Dashboard';
import { TransactionsPage } from './pages/Transactions';
import { BudgetPage } from './pages/Budget';
import { AnalyticsPage } from './pages/Analytics';
import { SettingsPage } from './pages/Settings';
import { TransactionForm } from './components/TransactionForm';
import { Transaction } from './types';

// Sub-component layout to access context hooks
const MainLayout: React.FC = () => {
  const { state, dispatch } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  const handleOpenAddForm = () => {
    setEditingTransaction(null);
    setFormOpen(true);
  };

  const handleOpenEditForm = (tx: Transaction) => {
    setEditingTransaction(tx);
    setFormOpen(true);
  };

  const handleSaveTransaction = (data: {
    id?: string;
    description: string;
    amount: number;
    category: string;
    type: 'income' | 'expense';
    date: string;
    notes?: string;
  }) => {
    if (data.id) {
      // Editing Mode
      const existing = state.transactions.find((t) => t.id === data.id);
      if (existing) {
        const updated: Transaction = {
          ...existing,
          ...data,
          id: data.id,
          amount: Number(data.amount),
        };
        dispatch({ type: 'EDIT_TRANSACTION', payload: updated });
      }
    } else {
      // Adding Mode
      const newTx: Transaction = {
        id: `t-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
        description: data.description,
        amount: Number(data.amount),
        category: data.category,
        type: data.type,
        date: data.date,
        notes: data.notes,
        createdAt: new Date().toISOString(),
      };
      dispatch({ type: 'ADD_TRANSACTION', payload: newTx });
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-gray-50/50">
      {/* Responsive Left Navigation */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Primary Contents Area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Navigation Top Header */}
        <Navbar 
          onMenuClick={() => setSidebarOpen(true)} 
          onQuickAddClick={handleOpenAddForm} 
        />

        {/* Dynamic Page Router Switch */}
        <main className="flex-1 overflow-y-auto px-6 py-8">
          <div className="mx-auto max-w-7xl">
            <Routes>
              <Route 
                path="/" 
                element={
                  <Dashboard 
                    onEditTransaction={handleOpenEditForm} 
                    onAddTransactionClick={handleOpenAddForm} 
                  />
                } 
              />
              <Route 
                path="/transactions" 
                element={
                  <TransactionsPage 
                    onEditTransaction={handleOpenEditForm} 
                    onAddTransactionClick={handleOpenAddForm} 
                  />
                } 
              />
              <Route path="/budget" element={ <BudgetPage /> } />
              <Route path="/analytics" element={ <AnalyticsPage /> } />
              <Route path="/settings" element={ <SettingsPage /> } />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </main>
      </div>

      {/* Global Transaction Creator Form */}
      <TransactionForm
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        onSave={handleSaveTransaction}
        editingTransaction={editingTransaction}
        categories={state.categories}
      />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <MainLayout />
      </HashRouter>
    </AppProvider>
  );
}
