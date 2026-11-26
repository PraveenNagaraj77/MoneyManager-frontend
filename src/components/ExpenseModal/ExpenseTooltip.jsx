
import React from "react";

const formatCurrency = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN")}`;

const ExpenseTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;

  const data = payload[0].payload;

  return (
    <div className="min-w-[180px] rounded-xl border border-slate-100 bg-white p-4 shadow-xl">
      {/* Date */}
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-rose-600">
        {label}
      </p>

      {/* Total */}
      <div className="border-b border-slate-100 pb-3">
        <p className="text-xs text-slate-500">Total Expenses</p>
        <p className="mt-1 text-lg font-bold text-slate-800">
          {formatCurrency(data.expense)}
        </p>
      </div>

      {/* Category Breakdown */}
      {data.details?.length > 0 && (
        <div className="mt-3 space-y-2">
          <p className="text-xs font-semibold text-slate-500">
            Category Breakdown
          </p>

          {data.details.map((item, index) => (
            <div
              key={`${item.category}-${index}`}
              className="flex items-center justify-between gap-4 text-xs"
            >
              <span className="max-w-[120px] truncate text-slate-600">
                {item.category}
              </span>

              <span className="whitespace-nowrap font-semibold text-rose-600">
                {formatCurrency(item.amount)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ExpenseTooltip;
