
import React, { useState } from "react";
import Dashboard from "../components/Dashboard";
import {
  Search,
  XCircle,
  Filter as FilterIcon,
  CalendarDays,
  ArrowDownUp,
  ReceiptText,
  TrendingUp,
  TrendingDown,
  Loader,
} from "lucide-react";
import axiosConfig from "../util/axiosConfig";
import { API_ENDPONTS } from "../util/apiEndpoints";
import { toast } from "react-hot-toast";

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount || 0);

const Filter = () => {
  const [type, setType] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [keyword, setKeyword] = useState("");
  const [sortField, setSortField] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  const validateDates = () => {
    if ((startDate && !endDate) || (!startDate && endDate)) {
      toast.error("Please select both start and end dates.");
      return false;
    }

    if (startDate > endDate) {
      toast.error("Start date cannot be after end date.");
      return false;
    }

    if (startDate > today || endDate > today) {
      toast.error("Dates cannot be in the future.");
      return false;
    }

    return true;
  };

  const handleSearch = async () => {
    if (!validateDates()) return;

    const payload = {
      type,
      startDate,
      endDate,
      keyword,
      sortField,
      sortOrder,
    };

    setLoading(true);

    try {
      const res = await axiosConfig.post(
        API_ENDPONTS.APPLY_FILTERS,
        payload
      );

      setTransactions(res.data);
      toast.success("Transactions filtered successfully.");
    } catch (error) {
      console.error("Error fetching filtered data:", error);
      toast.error("Failed to fetch data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const clearFilters = () => {
    setType("");
    setStartDate("");
    setEndDate("");
    setKeyword("");
    setSortField("");
    setSortOrder("");
    setTransactions([]);
    toast.success("Filters cleared.");
  };

  const inputStyles =
    "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10";

  const labelStyles =
    "mb-2 block text-sm font-semibold text-slate-700";

  return (
    <Dashboard activeMenu="Filters">
      <div className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-7">

          {/* Page Heading */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600">
              Transaction Management
            </p>

            <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-800 sm:text-3xl">
              Filter Transactions
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Find and organize your income and expenses.
            </p>
          </div>

          {/* Filter Panel */}
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-5 sm:px-6">
              <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600">
                <FilterIcon size={21} />
              </div>

              <div>
                <h2 className="font-bold text-slate-800">
                  Filter Options
                </h2>
                <p className="mt-0.5 text-xs text-slate-400">
                  Customize your transaction search
                </p>
              </div>
            </div>

            <div className="space-y-6 p-5 sm:p-6">

              {/* Transaction Filters */}
              <div>
                <h3 className="mb-4 text-sm font-bold text-slate-700">
                  Transaction Details
                </h3>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                  {/* Type */}
                  <div>
                    <label className={labelStyles}>
                      Transaction Type
                    </label>

                    <select
                      value={type}
                      onChange={(e) => setType(e.target.value)}
                      className={inputStyles}
                    >
                      <option value="">All Transactions</option>
                      <option value="income">Income</option>
                      <option value="expense">Expense</option>
                    </select>
                  </div>

                  {/* Start Date */}
                  <div>
                    <label className={labelStyles}>
                      Start Date
                    </label>

                    <div className="relative">
                      <CalendarDays
                        size={17}
                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        max={today}
                        className={`${inputStyles} pl-10`}
                      />
                    </div>
                  </div>

                  {/* End Date */}
                  <div>
                    <label className={labelStyles}>
                      End Date
                    </label>

                    <div className="relative">
                      <CalendarDays
                        size={17}
                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        max={today}
                        className={`${inputStyles} pl-10`}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100" />

              {/* Search and Sorting */}
              <div>
                <h3 className="mb-4 text-sm font-bold text-slate-700">
                  Search and Sorting
                </h3>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                  {/* Keyword */}
                  <div className="sm:col-span-2 lg:col-span-1">
                    <label className={labelStyles}>
                      Search Keyword
                    </label>

                    <div className="relative">
                      <Search
                        size={17}
                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        type="text"
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                        placeholder="Search name or category..."
                        className={`${inputStyles} pl-10`}
                      />
                    </div>
                  </div>

                  {/* Sort Field */}
                  <div>
                    <label className={labelStyles}>
                      Sort By
                    </label>

                    <select
                      value={sortField}
                      onChange={(e) => setSortField(e.target.value)}
                      className={inputStyles}
                    >
                      <option value="">Default Order</option>
                      <option value="amount">Amount</option>
                      <option value="date">Date</option>
                      <option value="description">Description</option>
                    </select>
                  </div>

                  {/* Sort Order */}
                  <div>
                    <label className={labelStyles}>
                      Sort Order
                    </label>

                    <select
                      value={sortOrder}
                      onChange={(e) => setSortOrder(e.target.value)}
                      className={inputStyles}
                    >
                      <option value="">Default</option>
                      <option value="asc">Ascending</option>
                      <option value="desc">Descending</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row">
                <button
                  type="button"
                  onClick={handleSearch}
                  disabled={loading}
                  className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-emerald-700 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <Loader size={18} className="animate-spin" />
                  ) : (
                    <Search size={18} />
                  )}

                  {loading ? "Searching..." : "Apply Filters"}
                </button>

                <button
                  type="button"
                  onClick={clearFilters}
                  disabled={loading}
                  className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <XCircle size={18} />
                  Clear Filters
                </button>
              </div>
            </div>
          </section>

          {/* Results */}
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col gap-2 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-violet-50 p-2.5 text-violet-600">
                  <ReceiptText size={21} />
                </div>

                <div>
                  <h2 className="font-bold text-slate-800">
                    Search Results
                  </h2>

                  <p className="mt-0.5 text-xs text-slate-400">
                    {transactions.length} transaction
                    {transactions.length !== 1 ? "s" : ""} found
                  </p>
                </div>
              </div>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center px-5 py-14">
                <Loader
                  size={30}
                  className="animate-spin text-emerald-600"
                />
                <p className="mt-3 text-sm font-medium text-slate-500">
                  Fetching transactions...
                </p>
              </div>
            ) : transactions.length > 0 ? (
              <div className="divide-y divide-slate-100">
                {transactions.map((item) => {
                  const isIncome = item.type === "income";

                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-4 px-5 py-4 transition hover:bg-slate-50 sm:px-6"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl ${
                            isIncome
                              ? "bg-emerald-50"
                              : "bg-rose-50"
                          }`}
                        >
                          {item.icon || "💰"}
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-slate-800">
                            {item.name}
                          </p>

                          <p className="mt-1 truncate text-xs text-slate-400">
                            {item.categoryName || "Uncategorized"} · {item.date}
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0 text-right">
                        <p
                          className={`text-sm font-bold ${
                            isIncome
                              ? "text-emerald-600"
                              : "text-rose-600"
                          }`}
                        >
                          {isIncome ? "+" : "-"}
                          {formatCurrency(item.amount)}
                        </p>

                        <div
                          className={`mt-1 inline-flex items-center gap-1 text-xs font-medium ${
                            isIncome
                              ? "text-emerald-600"
                              : "text-rose-600"
                          }`}
                        >
                          {isIncome ? (
                            <TrendingUp size={12} />
                          ) : (
                            <TrendingDown size={12} />
                          )}

                          <span className="capitalize">
                            {item.type || "Transaction"}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="px-5 py-14 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                  <ReceiptText size={27} />
                </div>

                <h3 className="mt-4 text-sm font-bold text-slate-700">
                  No transactions found
                </h3>

                <p className="mt-1 text-xs text-slate-400">
                  Try adjusting your filters or search keyword.
                </p>
              </div>
            )}
          </section>
        </div>
      </div>
    </Dashboard>
  );
};

export default Filter;
