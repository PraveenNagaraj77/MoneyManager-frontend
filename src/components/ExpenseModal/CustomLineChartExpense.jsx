import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import ExpenseTooltip from "./ExpenseTooltip"; // Make sure this component exists

const CustomLineChartExpense = ({ data }) => {
  return (
    <div className="w-full h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          {/* 🔴 Red Glow Filter */}
          <defs>
            <filter
              id="red-glow"
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
            >
              <feDropShadow
                dx="0"
                dy="0"
                stdDeviation="4"
                floodColor="#dc2626" // Tailwind red-600
                floodOpacity="0.8"
              />
            </filter>
          </defs>

          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="date" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `₹${v}`} />
          <Tooltip
            content={<ExpenseTooltip />}
            cursor={{ stroke: "#dc2626", strokeWidth: 1 }}
          />
          <Legend verticalAlign="top" height={36} />

          {/* 🔴 Red Line + Glow */}
          <Line
            type="monotone"
            dataKey="expense"
            name="Expense Stats"
            stroke="#dc2626"
            strokeWidth={3}
            dot={{ r: 4 }}
            activeDot={{ r: 7 }}
            filter="url(#red-glow)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CustomLineChartExpense;
