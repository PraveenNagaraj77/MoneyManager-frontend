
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
import IncomeTooltip from "./IncomeTooltip";

const formatCurrency = (value) => {
  return `₹${Number(value).toLocaleString("en-IN", {
    notation: "compact",
    maximumFractionDigits: 1,
  })}`;
};

const CustomLineChart = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="flex h-full min-h-[250px] items-center justify-center rounded-xl bg-slate-50">
        <p className="text-sm text-slate-500">
          No income data available to display.
        </p>
      </div>
    );
  }

  return (
    <div className="h-full min-h-[250px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 12, right: 12, left: 8, bottom: 4 }}
        >
          <defs>
            <linearGradient id="incomeLineGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#059669" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
          </defs>

          <CartesianGrid
            stroke="#e2e8f0"
            strokeDasharray="4 4"
            vertical={false}
          />

          <XAxis
            dataKey="date"
            tick={{ fill: "#64748b", fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            tickMargin={12}
            minTickGap={25}
          />

          <YAxis
            tick={{ fill: "#64748b", fontSize: 11 }}
            tickFormatter={formatCurrency}
            tickLine={false}
            axisLine={false}
            width={65}
          />

          <Tooltip
            content={<IncomeTooltip />}
            cursor={{
              stroke: "#10b981",
              strokeWidth: 1,
              strokeDasharray: "4 4",
            }}
          />

          <Line
            type="monotone"
            dataKey="income"
            name="Income"
            stroke="url(#incomeLineGradient)"
            strokeWidth={3}
            dot={{
              r: 3,
              fill: "#059669",
              stroke: "#ffffff",
              strokeWidth: 2,
            }}
            activeDot={{
              r: 6,
              fill: "#059669",
              stroke: "#d1fae5",
              strokeWidth: 4,
            }}
            connectNulls
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CustomLineChart;
