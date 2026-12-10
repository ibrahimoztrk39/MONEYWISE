
import { useState, useEffect } from 'react';

function Budgets({ transactions }) {
  const [budgets, setBudgets] = useState(() => {
    const savedBudgets = localStorage.getItem('budgets');

    return savedBudgets
      ? JSON.parse(savedBudgets)
      : [
          { id: 1, category: 'Food', limit: 5000 },
          { id: 2, category: 'Transport', limit: 2000 },
          { id: 3, category: 'Entertainment', limit: 1500 },
        ];
  });

  const [category, setCategory] = useState('Food');
  const [limit, setLimit] = useState('');

  // Save budgets whenever they change
  useEffect(() => {
    localStorage.setItem('budgets', JSON.stringify(budgets));
  }, [budgets]);

  const handleAddBudget = (e) => {
    e.preventDefault();

    if (!limit || Number(limit) <= 0) return;

    const newBudget = {
      id: Date.now(),
      category,
      limit: Number(limit),
    };

    setBudgets((prev) => [...prev, newBudget]);
    setLimit('');
  };

  const handleDeleteBudget = (id) => {
    setBudgets((prev) => prev.filter((budget) => budget.id !== id));
  };

  return (
    <div className="budgets-page">
      <div className="dashboard-header">
        <h2>Budgets</h2>
        <p>Set spending limits and manage your monthly budgets.</p>
      </div>

      <form onSubmit={handleAddBudget} className="transaction-form mb-4">
        <h3>Create a Budget</h3>

        <div className="mb-3">
          <label className="form-label">Category</label>
          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Food</option>
            <option>Transport</option>
            <option>Shopping</option>
            <option>Entertainment</option>
            <option>Other</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Monthly Limit (₺)</label>
          <input
            type="number"
            min="1"
            className="form-control"
            value={limit}
            onChange={(e) => setLimit(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Add Budget
        </button>
      </form>

      <div className="row g-3">
        {budgets.map((budget) => {
          const currentMonth = new Date().toISOString().slice(0, 7);

          const spent = transactions
            .filter(
              (transaction) =>
                transaction.type === 'expense' &&
                transaction.category === budget.category &&
                transaction.date.startsWith(currentMonth)
            )
            .reduce(
              (sum, transaction) => sum + Number(transaction.amount),
              0
            );

          const percentage = Math.min(
            (spent / budget.limit) * 100,
            100
          );

          const status =
            percentage >= 100
              ? 'Budget exceeded'
              : percentage >= 80
              ? 'Approaching limit'
              : 'Within budget';

          return (
            <div className="col-md-6" key={budget.id}>
              <div className="summary-card">
                <div className="d-flex justify-content-between">
                  <h5>{budget.category}</h5>

                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDeleteBudget(budget.id)}
                  >
                    Delete
                  </button>
                </div>

                <p>
                  ₺{spent.toLocaleString('tr-TR')} spent of ₺
                  {budget.limit.toLocaleString('tr-TR')}
                </p>

                <div className="progress">
                  <div
                    className="progress-bar"
                    style={{ width: `${percentage}%` }}
                  />
                </div>

                <small>{percentage.toFixed(1)}% used</small>

                <p className="mt-2 mb-0">
                  <span
                    className={`badge ${
                      percentage >= 100
                        ? 'bg-danger'
                        : percentage >= 80
                        ? 'bg-warning text-dark'
                        : 'bg-success'
                    }`}
                  >
                    {status}
                  </span>
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Budgets;
