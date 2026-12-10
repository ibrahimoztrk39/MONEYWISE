
function Settings({ setTransactions }) {
  const handleClearData = () => {
    const confirmed = window.confirm(
      'Are you sure you want to delete all transactions and budgets? This action cannot be undone.'
    );

    if (confirmed) {
      setTransactions([]);
      localStorage.setItem('transactions', JSON.stringify([]));
      localStorage.setItem('budgets', JSON.stringify([]));

      alert('All data has been successfully deleted.');
    }
  };

  return (
    <div className="settings-page">
      <div className="dashboard-header">
        <h2>Settings</h2>
        <p>Manage your application data.</p>
      </div>

      <div className="summary-card">
        <h5>Data Management</h5>
        <p>
          Delete all your transactions and budgets stored in this browser.
        </p>

        <button
          className="btn btn-danger"
          onClick={handleClearData}
        >
          Clear All Data
        </button>
      </div>
    </div>
  );
}

export default Settings;
