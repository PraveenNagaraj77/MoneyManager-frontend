// src/util/prepareExpenseLineChartData.js

const formatDate = (date) => {
  const d = new Date(date);
  const day = d.getDate().toString().padStart(2, '0');
  const month = d.toLocaleString('default', { month: 'short' }); // e.g., Aug
  return `${day} ${month}`;
};

const prepareExpenseLineChartData = (transactions) => {
  const dailyMap = new Map();

  transactions.forEach((txn) => {
    const dateKey = formatDate(txn.date);

    if (!dailyMap.has(dateKey)) {
      dailyMap.set(dateKey, { expense: 0, details: [] });
    }

    const existing = dailyMap.get(dateKey);
    existing.expense += txn.amount;
    existing.details.push({
      category: txn.category?.name || txn.name || 'Unknown',
      amount: txn.amount,
    });
  });

  const sortedData = Array.from(dailyMap.entries())
    .map(([date, { expense, details }]) => ({
      date,
      expense,
      details,
    }))
    .sort((a, b) => {
      const parse = (str) => new Date(`${str} ${new Date().getFullYear()}`);
      return parse(a.date) - parse(b.date);
    });

  return sortedData;
};

export default prepareExpenseLineChartData;
