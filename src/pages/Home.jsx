
import React, { useEffect, useState } from "react";
import Dashboard from "../components/Dashboard";
import axiosConfig from "../util/axiosConfig";
import { API_ENDPONTS } from "../util/apiEndpoints";
import {
  ArrowUpCircle,
  ArrowDownCircle,
  TrendingUp,
  TrendingDown,
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
  ReceiptText,
} from "lucide-react";
import FinanceChart from "../components/FinanceOverviewChart";
import { format, parseISO } from "date-fns";

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount || 0);

const Home = () => {
  const [dashboardData, setDashboardData] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await axiosConfig.get(API_ENDPONTS.DASHBOARD_DATA);
        const data = response.data;

        const groupedData = {};

        data.recentTransactions.forEach((tx) => {
          const date = parseISO(tx.date);
          const month = format(date, "MMM yyyy");

          if (!groupedData[month]) {
            groupedData[month] = { month, income: 0, expense: 0 };
          }

          if (tx.type === "income") {
            groupedData[month].income += tx.amount;
          } else if (tx.type === "expense") {
            groupedData[month].expense += tx.amount;
          }
        });

        const chartData = Object.values(groupedData).sort(
          (a, b) =>
            new Date(`01 ${a.month}`) - new Date(`01 ${b.month}`)
        );

        setDashboardData({ ...data, chartData });
      } catch (error) {
        console.error("Error fetching dashboard data", error);
      }
    };

    fetchDashboardData();
  }, []);

  if (!dashboardData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4 rounded-2xl bg-white px-10 py-8 shadow-sm border border-slate-100">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-violet-100 border-t-violet-600" />
          <p className="text-sm font-medium text-slate-600">
            Loading your dashboard...
          </p>
        </div>
      </div>
    );
  }

  const {
    totalIncome,
    totalExpense,
    totalBalance,
    recent5Incomes,
    recent5Expenses,
    recentTransactions,
    chartData,
  } = dashboardData;

  return (
    <Dashboard activeMenu="Dashboard">
      <div className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-8">

          {/* Dashboard Heading */}
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-violet-600">
                OVERVIEW
              </p>
              <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
                Dashboard
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Here's an overview of your financial activity.
              </p>
            </div>

            <div className="flex items-center gap-2 self-start rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 shadow-sm">
              <Wallet size={17} className="text-violet-600" />
              My Finances
            </div>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            <SummaryCard
              title="Total Income"
              value={totalIncome}
              icon={<ArrowUpCircle size={23} />}
              theme="income"
              description="Your total earnings"
            />

            <SummaryCard
              title="Total Expenses"
              value={totalExpense}
              icon={<ArrowDownCircle size={23} />}
              theme="expense"
              description="Your total spending"
            />

            <SummaryCard
              title="Total Balance"
              value={totalBalance}
              icon={
                totalBalance >= 0 ? (
                  <TrendingUp size={23} />
                ) : (
                  <TrendingDown size={23} />
                )
              }
              theme="balance"
              description="Your available balance"
            />
          </div>

          {/* Finance Overview */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
            <div className="mb-5">
              <h2 className="text-lg font-bold text-slate-800">
                Financial Overview
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                A breakdown of your income and expenses.
              </p>
            </div>

            <FinanceChart chartData={chartData} />
          </section>

          {/* Income and Expense Lists */}
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            <TransactionList
              title="Recent Income"
              data={recent5Incomes}
              theme="income"
            />

            <TransactionList
              title="Recent Expenses"
              data={recent5Expenses}
              theme="expense"
            />
          </div>

          {/* Recent Transactions */}
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-5 sm:px-6">
              <div className="rounded-xl bg-violet-50 p-2.5 text-violet-600">
                <ReceiptText size={21} />
              </div>
              <div>
                <h2 className="font-bold text-slate-800">
                  Recent Transactions
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  Your latest financial activities
                </p>
              </div>
            </div>

            {recentTransactions.length === 0 ? (
              <div className="px-5 py-12 text-center">
                <ReceiptText
                  size={32}
                  className="mx-auto mb-3 text-slate-300"
                />
                <p className="text-sm font-medium text-slate-600">
                  No transactions yet
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Your recent activity will appear here.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {recentTransactions.map((transaction) => {
                  const isIncome = transaction.type === "income";

                  return (
                    <div
                      key={`${transaction.id}-${transaction.type}`}
                      className="flex items-center justify-between gap-3 px-5 py-4 transition hover:bg-slate-50 sm:px-6"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-lg ${
                            isIncome
                              ? "bg-emerald-50"
                              : "bg-rose-50"
                          }`}
                        >
                          {transaction.icon}
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-slate-800">
                            {transaction.name}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {transaction.date}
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
                          {formatCurrency(transaction.amount)}
                        </p>
                        <p className="mt-1 text-xs capitalize text-slate-400">
                          {transaction.type}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </div>
    </Dashboard>
  );
};

export default Home;

// Summary Card

// Summary Card
const SummaryCard = ({ title, value, icon, theme, description }) => {
  const themes = {
    income: {
      icon: "bg-emerald-100 text-emerald-700",
      accent: "bg-emerald-500",
      value: "text-emerald-700",
      glow: "group-hover:bg-emerald-50/70",
    },
    expense: {
      icon: "bg-rose-100 text-rose-700",
      accent: "bg-rose-500",
      value: "text-rose-700",
      glow: "group-hover:bg-rose-50/70",
    },
    balance: {
      icon: "bg-violet-100 text-violet-700",
      accent: "bg-violet-500",
      value: "text-slate-800",
      glow: "group-hover:bg-violet-50/70",
    },
  };

  const style = themes[theme] || themes.balance;

  return (
    <div className="group relative isolate overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg sm:p-6">
      {/* Left Accent */}
      <div
        className={`absolute inset-y-0 left-0 w-1 ${style.accent}`}
      />

      {/* Decorative Background */}
      <div
        className={`absolute -right-10 -top-10 -z-10 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100 ${style.glow}`}
      />

      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-slate-500">
            {title}
          </p>

          <p
            className={`mt-4 break-words text-2xl font-extrabold tracking-tight sm:text-3xl ${style.value}`}
          >
            {formatCurrency(value)}
          </p>

          <p className="mt-2 text-xs font-medium text-slate-400">
            {description}
          </p>
        </div>

        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 ${style.icon}`}
        >
          {icon}
        </div>
      </div>

      <div className="mt-5 h-1 overflow-hidden rounded-full bg-slate-100">
        <div
          className={`h-full w-1/3 rounded-full transition-all duration-500 group-hover:w-2/3 ${style.accent}`}
        />
      </div>
    </div>
  );
};


// Recent Income / Expense List
const TransactionList = ({ title, data, theme }) => {
  const isIncome = theme === "income";

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5">
        <div className="flex items-center gap-3">
          <div
            className={`rounded-xl p-2.5 ${
              isIncome
                ? "bg-emerald-50 text-emerald-600"
                : "bg-rose-50 text-rose-600"
            }`}
          >
            {isIncome ? (
              <ArrowUpRight size={20} />
            ) : (
              <ArrowDownRight size={20} />
            )}
          </div>

          <div>
            <h2 className="font-bold text-slate-800">{title}</h2>
            <p className="mt-0.5 text-xs text-slate-400">
              Latest 5 records
            </p>
          </div>
        </div>
      </div>

      {data.length === 0 ? (
        <p className="px-5 py-10 text-center text-sm text-slate-400">
          No records found.
        </p>
      ) : (
        <div className="divide-y divide-slate-100">
          {data.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 px-5 py-4 transition hover:bg-slate-50"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg ${
                    isIncome ? "bg-emerald-50" : "bg-rose-50"
                  }`}
                >
                  {item.icon}
                </div>

                <p className="truncate text-sm font-medium text-slate-700">
                  {item.name}
                </p>
              </div>

              <p
                className={`shrink-0 text-sm font-bold ${
                  isIncome ? "text-emerald-600" : "text-rose-600"
                }`}
              >
                {formatCurrency(item.amount)}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
