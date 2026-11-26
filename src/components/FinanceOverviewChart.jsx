
import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#10b981", "#f43f5e"];

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount || 0);

const FinanceChart = ({ chartData }) => {
  const totalIncome =
    chartData?.reduce((sum, item) => sum + item.income, 0) || 0;

  const totalExpense =
    chartData?.reduce((sum, item) => sum + item.expense, 0) || 0;

  const total = totalIncome + totalExpense;

  const pieData = [
    { name: "Income", value: totalIncome },
    { name: "Expenses", value: totalExpense },
  ];

  if (total === 0) {
    return (
      <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl bg-slate-50">
        <div className="mb-3 rounded-full bg-white p-4 shadow-sm">
          <PieChart size={30} className="text-slate-300" />
        </div>
        <p className="text-sm font-semibold text-slate-600">
          No financial data available
        </p>
        <p className="mt-1 text-xs text-slate-400">
          Add income or expenses to see your financial overview.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-2 lg:gap-10">
      {/* Doughnut Chart */}
      <div className="relative mx-auto h-[280px] w-full max-w-[360px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={pieData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={82}
              outerRadius={112}
              paddingAngle={totalIncome > 0 && totalExpense > 0 ? 5 : 0}
              stroke="none"
              cornerRadius={6}
              isAnimationActive={true}
            >
              {pieData.map((entry, index) => (
                <Cell key={entry.name} fill={COLORS[index]} />
              ))}
            </Pie>

            <Tooltip
              formatter={(value, name) => [
                formatCurrency(value),
                name,
              ]}
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
                padding: "10px 14px",
              }}
            />
          </PieChart>
        </ResponsiveContainer>

        {/* Center Total */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Total Activity
          </span>
          <span className="mt-2 max-w-[150px] truncate text-xl font-bold text-slate-800">
            {formatCurrency(total)}
          </span>
          <span className="mt-1 text-xs text-slate-400">
            Income + Expenses
          </span>
        </div>
      </div>

      {/* Financial Breakdown */}
      <div className="space-y-5">
        <div>
          <p className="text-sm font-medium text-slate-500">
            Financial Breakdown
          </p>
          <h3 className="mt-1 text-xl font-bold text-slate-800">
            Income vs Expenses
          </h3>
          <p className="mt-1 text-sm text-slate-400">
            Your recorded financial activity.
          </p>
        </div>

        {pieData.map((item, index) => {
          const percentage = (item.value / total) * 100;
          const isIncome = item.name === "Income";

          return (
            <div key={item.name} className="space-y-2">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: COLORS[index] }}
                  />
                  <span className="text-sm font-medium text-slate-600">
                    {item.name}
                  </span>
                </div>

                <span className="text-sm font-bold text-slate-800">
                  {formatCurrency(item.value)}
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${percentage}%`,
                    backgroundColor: COLORS[index],
                  }}
                />
              </div>

              <p className="text-right text-xs text-slate-400">
                {percentage.toFixed(1)}% of total activity
              </p>
            </div>
          );
        })}

        <div className="rounded-xl border border-violet-100 bg-violet-50/70 p-4">
          <p className="text-xs font-medium text-violet-600">
            Financial Summary
          </p>
          <p className="mt-1 text-sm font-semibold text-slate-700">
            {totalIncome >= totalExpense
              ? "Your recorded income is higher than your expenses."
              : "Your recorded expenses are higher than your income."}
          </p>
        </div>
      </div>
    </div>
  );
};

export default FinanceChart;
