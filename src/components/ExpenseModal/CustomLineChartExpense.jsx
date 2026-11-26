
import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import ExpenseTooltip from "./ExpenseTooltip";

const formatCurrency = (value) =>
  `₹${Number(value).toLocaleString("en-IN")}`;

const CustomLineChartExpense = ({ data }) => {
  return (
    <div className="h-full min-h-[250px] w-full">
      {data?.length > 0 ? (
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 10, right: 12, left: 5, bottom: 0 }}
          >
            <defs>
              <linearGradient
                id="expenseLineGradient"
                x1="0"
                y1="0"
                x2="1"
                y2="0"
              >
                <stop offset="0%" stopColor="#fb7185" />
                <stop offset="100%" stopColor="#e11d48" />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="4 4"
              stroke="#f1f5f9"
              vertical={false}
            />

            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94a3b8", fontSize: 11 }}
              dy={10}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94a3b8", fontSize: 11 }}
              tickFormatter={formatCurrency}
              width={65}
            />

            <Tooltip
              content={<ExpenseTooltip />}
              cursor={{
                stroke: "#fda4af",
                strokeDasharray: "4 4",
              }}
            />

            <Line
              type="monotone"
              dataKey="expense"
              name="Expenses"
              stroke="url(#expenseLineGradient)"
              strokeWidth={3}
              dot={{
                r: 3,
                fill: "#e11d48",
                stroke: "#ffffff",
                strokeWidth: 2,
              }}
              activeDot={{
                r: 6,
                fill: "#e11d48",
                stroke: "#ffffff",
                strokeWidth: 3,
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      ) : (
        <div className="flex h-full min-h-[250px] flex-col items-center justify-center text-center">
          <p className="text-sm font-medium text-slate-600">
            No expense data available
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Add expenses to view your spending trends.
          </p>
        </div>
      )}
    </div>
  );
};

export default CustomLineChartExpense;
