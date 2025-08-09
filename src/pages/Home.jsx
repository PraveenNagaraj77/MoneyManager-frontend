import React, { useEffect, useState } from "react";
import Dashboard from "../components/Dashboard";
import useUser from "../hooks/useUser";
import axiosConfig from "../util/axiosConfig";
import { API_ENDPONTS } from "../util/apiEndpoints";
import {
  ArrowUpCircle,
  ArrowDownCircle,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import FinanceChart from "../components/FinanceOverviewChart";
import { format, parseISO } from "date-fns";

const Home = () => {
  useUser();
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

        const chartData = Object.values(groupedData).sort((a, b) =>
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-100">
      <div className="flex flex-col items-center space-y-3">
        <div className="w-10 h-10 border-4 border-t-transparent border-green-500 rounded-full animate-spin"></div>
        <p className="text-base text-gray-600">Loading dashboard...</p>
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
      <div className="p-6 space-y-10 bg-gray-50 min-h-screen">

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <SummaryCard
            title="Total Income"
            value={totalIncome}
            icon={<ArrowUpCircle className="text-green-600" size={32} />}
            bg="bg-white"
          />
          <SummaryCard
            title="Total Expense"
            value={totalExpense}
            icon={<ArrowDownCircle className="text-red-600" size={32} />}
            bg="bg-white"
          />
          <SummaryCard
            title="Balance"
            value={totalBalance}
            icon={
              totalBalance >= 0
                ? <TrendingUp className="text-blue-600" size={32} />
                : <TrendingDown className="text-blue-600" size={32} />
            }
            bg="bg-white"
          />
        </div>

        {/* Finance Overview Chart */}
        <div className="bg-white p-6 rounded-3xl shadow-xl">
          <h2 className="text-2xl font-semibold mb-4 text-gray-700">Finance Overview</h2>
          <FinanceChart chartData={chartData} />
        </div>

        {/* Recent Incomes and Expenses */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <TransactionList title="Recent Incomes" data={recent5Incomes} color="green" />
          <TransactionList title="Recent Expenses" data={recent5Expenses} color="red" />
        </div>

        {/* Recent Transactions */}
        <div className="bg-white p-6 rounded-3xl shadow-xl">
          <h3 className="text-xl font-semibold mb-4 text-gray-700">Recent Transactions</h3>
          {recentTransactions.length === 0 ? (
            <p className="text-sm text-gray-500">No recent transactions.</p>
          ) : (
            <ul className="space-y-4">
              {recentTransactions.map((t) => (
                <li
                  key={`${t.id}-${t.type}`}
                  className="flex items-center justify-between bg-gray-50 p-4 rounded-xl shadow-sm"
                >
                  <div>
                    <p className="font-semibold text-gray-700">{t.icon} {t.name}</p>
                    <p className="text-sm text-gray-400">{t.date}</p>
                  </div>
                  <div className="text-right">
                    <p className={`text-lg font-bold ${t.type === 'income' ? 'text-green-600' : 'text-red-500'}`}>
                      ₹{t.amount}
                    </p>
                    <p className="text-sm capitalize text-gray-500">{t.type}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Dashboard>
  );
};

export default Home;

// Reusable summary card
const SummaryCard = ({ title, value, icon, bg }) => (
  <div className={`rounded-3xl p-6 flex items-center gap-4 shadow-md ${bg}`}>
    <div className="p-3 rounded-full bg-gray-100">{icon}</div>
    <div>
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-bold text-gray-800">₹{value}</p>
    </div>
  </div>
);

// Reusable transaction card list
const TransactionList = ({ title, data, color }) => (
  <div className="bg-white p-6 rounded-3xl shadow-md">
    <h3 className={`text-lg font-semibold mb-4 text-${color}-600`}>{title}</h3>
    {data.length === 0 ? (
      <p className="text-sm text-gray-400">No records found.</p>
    ) : (
      <ul className="space-y-3">
        {data.map((item) => (
          <li
            key={item.id}
            className={`flex justify-between items-center bg-${color}-50 px-4 py-3 rounded-xl`}
          >
            <span className="font-medium text-gray-700">{item.icon} {item.name}</span>
            <span className="font-semibold text-gray-800">₹{item.amount}</span>
          </li>
        ))}
      </ul>
    )}
  </div>
);
