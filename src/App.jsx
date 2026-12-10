import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';

import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Budgets from './pages/Budgets';
import Settings from './pages/Settings';

import './App.css';

function App() {
const [transactions, setTransactions] = useState(() => {
  const savedTransactions = localStorage.getItem('transactions');

  return savedTransactions ? JSON.parse(savedTransactions) : [];
});  useEffect(() => {
  localStorage.setItem('transactions', JSON.stringify(transactions));
}, [transactions]);

  return (
    <BrowserRouter>
      <div className="app-container">
        <Sidebar />

        <div className="main-content">
          <Navbar />

          <div className="page-content">
            <Routes>
              <Route
  path="/"
  element={<Dashboard transactions={transactions} />}
/>
              <Route
  path="/transactions"
  element={
    <Transactions
      transactions={transactions}
      setTransactions={setTransactions}
    />
  }
/>
              <Route
  path="/budgets"
  element={<Budgets transactions={transactions} />}
/>
              <Route
  path="/settings"
  element={<Settings setTransactions={setTransactions} />}
/>
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}


export default App;
