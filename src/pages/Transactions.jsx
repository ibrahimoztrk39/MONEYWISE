
import { useState } from 'react';
import TransactionForm from '../components/TransactionForm';
import TransactionTable from '../components/TransactionTable';

function Transactions({ transactions, setTransactions }) {
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const filteredTransactions = transactions.filter((transaction) => {
  const matchesSearch = transaction.description
    .toLowerCase()
    .includes(searchTerm.toLowerCase());

  const matchesCategory =
    categoryFilter === 'All' ||
    transaction.category === categoryFilter;

  const matchesType =
    typeFilter === 'All' ||
    transaction.type === typeFilter;

  return matchesSearch && matchesCategory && matchesType;
});

  const handleAddOrUpdate = (transactionData) => {
    if (editingTransaction) {
      setTransactions((prev) =>
        prev.map((transaction) =>
          transaction.id === editingTransaction.id
            ? { ...transaction, ...transactionData }
            : transaction
        )
      );

      setEditingTransaction(null);
    } else {
      const newTransaction = {
        ...transactionData,
        id: Date.now(),
      };

      setTransactions((prev) => [...prev, newTransaction]);
    }
  };

  const handleDelete = (id) => {
    setTransactions((prev) =>
      prev.filter((transaction) => transaction.id !== id)
    );
  };

  return (
    <div className="transactions-page">
      <div className="dashboard-header">
        <h2>Transactions</h2>
        <p>Manage your income and expenses.</p>
      </div>

      <div className="row g-4">
        <div className="col-lg-5">
          <TransactionForm
            onSubmit={handleAddOrUpdate}
            editingTransaction={editingTransaction}
            onCancel={() => setEditingTransaction(null)}
          />
        </div>

        <div className="col-lg-7">
  <div className="mb-3">
    <input
      type="text"
      className="form-control"
      placeholder="Search transactions..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  </div>
  {/* Category dropdown */}
<div className="mb-3">
  <select
    className="form-select"
    value={categoryFilter}
    onChange={(e) => setCategoryFilter(e.target.value)}
  >
    <option value="All">All Categories</option>
    <option value="Food">Food</option>
    <option value="Transport">Transport</option>
    <option value="Shopping">Shopping</option>
    <option value="Entertainment">Entertainment</option>
    <option value="Salary">Salary</option>
    <option value="Other">Other</option>
  </select>
</div>

{/* Type dropdown */}
<div className="mb-3">
  <select
    className="form-select"
    value={typeFilter}
    onChange={(e) => setTypeFilter(e.target.value)}
  >
    <option value="All">All Types</option>
    <option value="income">Income</option>
    <option value="expense">Expense</option>
  </select>
</div>
  <TransactionTable
            transactions={filteredTransactions}
            onEdit={setEditingTransaction}
            onDelete={handleDelete}
          />
        </div>
      </div>
    </div>
  );
}

export default Transactions;
