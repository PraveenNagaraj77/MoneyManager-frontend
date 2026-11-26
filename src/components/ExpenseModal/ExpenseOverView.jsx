
import React, { useMemo } from "react";
import { TrendingDown } from "lucide-react";
import prepareExpenseLineChartData from "../../util/prepareExpenseLineChartData";
import CustomLineChart from "./CustomLineChartExpense";

const ExpenseOverView = ({ transactions }) => {
  const chartData = useMemo(
    () => prepareExpenseLineChartData(transactions),
    [transactions]
  );

  return (
    <div className="w-full rounded-2xl bg-white p-5 shadow-sm sm:p-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50">
              <TrendingDown className="h-5 w-5 text-rose-600" />
            </div>

            <span className="text-xs font-semibold uppercase tracking-wider text-rose-600">
              Spending Analysis
            </span>
          </div>

          <h2 className="text-lg font-bold text-slate-800 sm:text-xl">
            Expense Overview
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Monitor your spending habits and analyze your expense trends.
          </p>
        </div>
      </div>

      {/* Chart */}
      <div className="mt-5 h-[260px] w-full sm:mt-6 sm:h-[300px]">
        <CustomLineChart data={chartData} />
      </div>
    </div>
  );
};

export default ExpenseOverView;
