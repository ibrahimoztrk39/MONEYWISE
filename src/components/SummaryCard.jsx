
function SummaryCard({ title, amount, type }) {
  return (
    <div className={`summary-card ${type}`}>
      <p className="summary-title">{title}</p>
      <h3>₺{amount.toLocaleString('tr-TR')}</h3>
    </div>
  );
}

export default SummaryCard;
