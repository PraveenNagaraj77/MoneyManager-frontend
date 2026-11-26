
import React from "react";
import { TrendingUp } from "lucide-react";

const formatCurrency = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;

const IncomeTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) {
    return null;
  }

  const data = payload[0].payload;

  return (
    <div className="min-w-[190px] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60">
      {/* Header */}
      <div className="border-b border-slate-100 bg-emerald-50/70 px-4 py-3">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-emerald-600" />
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
            Income Details
          </p>
        </div>
        <p className="mt-1 text-sm font-semibold text-slate-700">
          {label}
        </p>
      </div>

      {/* Total */}
      <div className="px-4 py-3">
        <p className="text-xs text-slate-500">Total Income</p>
        <p className="mt-1 text-lg font-bold text-emerald-600">
          {formatCurrency(data.income)}
        </p>
      </div>

      {/* Category Breakdown */}
      {data.details?.length > 0 && (
        <div className="border-t border-slate-100 px-4 py-3">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
            Category Breakdown
          </p>

          <div className="space-y-2">
            {data.details.map((item, idx) => (
              <div
                key={`${item.category}-${idx}`}
                className="flex items-center justify-between gap-4 text-xs"
              >
                <span className="truncate text-slate-600">
                  {item.category}
                </span>
                <span className="shrink-0 font-semibold text-slate-800">
                  {formatCurrency(item.amount)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default IncomeTooltip;
