// src/components/ExpenseOverView.jsx
import React, { useEffect, useState } from "react";
import prepareExpenseLineChartData from "../../util/prepareExpenseLineChartData";
import CustomLineChart from "./CustomLineChartExpense";

const ExpenseOverView = ({ transactions }) => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const result = prepareExpenseLineChartData(transactions);
    console.log(result);
    setChartData(result);
  }, [transactions]);

  return (
    <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md w-full">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h5 className="text-base sm:text-lg font-medium">
            Expense Overview
          </h5>
          <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
            Monitor your spending habits and analyze your expense trends.
          </p>
        </div>
      </div>

      {/* Chart Section */}
      <div className="mt-4 sm:mt-6 h-[250px] sm:h-[300px] w-full">
        <CustomLineChart data={chartData} />
      </div>
    </div>
  );
};

export default ExpenseOverView;
