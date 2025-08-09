// src/components/CustomLineChart.jsx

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
import IncomeTooltip from "./IncomeTooltip";

const CustomLineChart = ({ data }) => {
  return (
    <div className="w-full h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          {/* 🔮 Purple Glow Filter */}
          <defs>
            <filter
              id="purple-glow"
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
            >
              <feDropShadow
                dx="0"
                dy="0"
                stdDeviation="4"
                floodColor="#c800fa"
                floodOpacity="0.8"
              />
            </filter>
          </defs>

          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="date" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `₹${v}`} />
          <Tooltip
            content={<IncomeTooltip />}
            cursor={{ stroke: "#830ef1", strokeWidth: 1 }}
          />
          <Legend verticalAlign="top" height={36} />

          {/* 🖤 Black Line + Purple Glow */}
          <Line
            type="monotone"
            dataKey="income"
            name="Income Stats"
            stroke="#000"
            strokeWidth={3}
            dot={{ r: 4 }}
            activeDot={{ r: 7 }}
            filter="url(#purple-glow)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CustomLineChart;
