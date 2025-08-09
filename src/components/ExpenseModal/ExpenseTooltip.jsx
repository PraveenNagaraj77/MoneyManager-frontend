// src/components/ExpenseTooltip.jsx

import React from 'react';

const ExpenseTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null;

  const data = payload[0].payload;

  return (
    <div className="bg-white shadow-lg rounded-lg p-3 text-sm border border-gray-200">
      <p className="font-semibold text-red-600">{label}</p>
      <p className="text-gray-800 font-medium">Total: ₹{data.expense}</p>
      <div className="mt-1 text-gray-600">
        {data.details?.map((item, idx) => (
          <p key={idx}>
            {item.category}: ₹{item.amount}
          </p>
        ))}
      </div>
    </div>
  );
};

export default ExpenseTooltip;
