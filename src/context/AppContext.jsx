import React, { createContext, useContext, useState, useMemo } from 'react';
import { initialMockData } from '../data/mockData';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [role, setRole] = useState('user'); // 'user' or 'admin'
  const [transactions, setTransactions] = useState(initialMockData);
  
  // Filters for Transactions page
  const [filters, setFilters] = useState({
    search: '',
    category: 'All',
    type: 'All',
    dateRange: 'All', // 'All', 'Last 7 Days', 'Last 30 Days', 'This Year'
  });

  const addTransaction = (transaction) => {
    setTransactions((prev) => [transaction, ...prev].sort((a, b) => new Date(b.date) - new Date(a.date)));
  };

  const editTransaction = (updatedTransaction) => {
    setTransactions((prev) => 
      prev.map((t) => (t.id === updatedTransaction.id ? updatedTransaction : t))
    );
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const value = {
    role,
    setRole,
    transactions,
    addTransaction,
    editTransaction,
    deleteTransaction,
    filters,
    setFilters
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
