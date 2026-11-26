
import React, { useMemo } from "react";
import { TrendingUp } from "lucide-react";
import prepareIncomeLineChartData from "../../util/prepareIncomeLineChartData";
import CustomLineChart from "./CustomLineChart";

const IncomeOverView = ({ transactions }) => {
  const chartData = useMemo(
    () => prepareIncomeLineChartData(transactions),
    [transactions]
  );

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      {/* Chart Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50">
              <TrendingUp className="h-5 w-5 text-emerald-600" />
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
              Income Analytics
            </span>
          </div>

          <h2 className="text-lg font-bold text-slate-800 sm:text-xl">
            Income Overview
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Track your earnings over time and analyze your income trends.
          </p>
        </div>
      </div>

      {/* Chart */}
      <div className="mt-6 h-[280px] w-full sm:h-[320px]">
        <CustomLineChart data={chartData} />
      </div>
    </section>
  );
};

export default IncomeOverView;
