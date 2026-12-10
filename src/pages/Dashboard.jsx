
import SummaryCard from '../components/SummaryCard';
import TransactionTable from '../components/TransactionTable';
import ExpenseChart from '../components/ExpenseChart';

function Dashboard({ transactions }) {  
  
  const currentMonth = new Date().toISOString().slice(0, 7);

const monthlyTransactions = transactions.filter(
  (t) => t.date.startsWith(currentMonth)
);
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpenses;

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>
  Dashboard - {new Date().toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  })}
</h2>
        <p>Here's what's happening with your money.</p>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <SummaryCard
            title="Total Balance"
            amount={balance}
            type="balance"
          />
        </div>

        <div className="col-md-4">
          <SummaryCard
            title="Total Income"
            amount={totalIncome}
            type="income"
          />
        </div>

        <div className="col-md-4">
          <SummaryCard
            title="Total Expenses"
            amount={totalExpenses}
            type="expense"
          />
        </div>
      </div>

      <div className="row g-3">
        <div className="col-lg-7">
          <TransactionTable
  transactions={monthlyTransactions}
            onEdit={() => {}}
            onDelete={() => {}}
          />
        </div>

        <div className="col-lg-5">
          <ExpenseChart transactions={monthlyTransactions} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
