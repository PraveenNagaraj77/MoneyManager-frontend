import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#10b981", "#ef4444"]; // income, expense

const FinanceChart = ({ chartData }) => {
  if (!chartData || chartData.length === 0) {
    return (
      <div className="w-full h-[300px] flex items-center justify-center bg-white rounded-2xl shadow-md">
        <p className="text-gray-500 text-sm">No chart data available.</p>
      </div>
    );
  }

  // Calculate total income and expense
  const totalIncome = chartData.reduce((sum, item) => sum + item.income, 0);
  const totalExpense = chartData.reduce((sum, item) => sum + item.expense, 0);

  const pieData = [
    { name: "Income", value: totalIncome },
    { name: "Expense", value: totalExpense },
  ];

  return (
    <div className="w-full max-w-3xl mx-auto h-[400px] p-6 bg-gradient-to-br from-white via-gray-50 to-gray-100 rounded-3xl shadow-lg border border-gray-200">
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-semibold text-gray-700">Finance Overview</h2>
        <p className="text-sm text-gray-500">Income vs Expenses (Total)</p>
      </div>

      <ResponsiveContainer width="100%" height="85%">
        <PieChart>
          <Pie
            data={pieData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={120}
            innerRadius={60} // For Doughnut effect, remove for full Pie
            fill="#8884d8"
            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
          >
            {pieData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value) => `₹${value.toLocaleString()}`}
            contentStyle={{ backgroundColor: "#ffffff", borderColor: "#e5e7eb" }}
            labelStyle={{ color: "#4b5563", fontWeight: "bold" }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default FinanceChart;
