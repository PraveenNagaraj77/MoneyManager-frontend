
import React from "react";
import {
  Download,
  Mail,
  TrendingDown,
  Inbox,
} from "lucide-react";
import TransactionInfoCard from "../CategoryModal/TransactionInfoCard";
import { format, parseISO } from "date-fns";

const ExpenseList = ({
  transactions,
  onDelete,
  onDownload,
  onEmail,
  isLoadingDownload,
  isLoadingEmail,
}) => {
  return (
    <div className="rounded-2xl bg-white p-5 sm:p-6">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50">
              <TrendingDown className="h-5 w-5 text-rose-600" />
            </div>

            <span className="text-xs font-semibold uppercase tracking-wider text-rose-600">
              Transactions
            </span>
          </div>

          <h2 className="text-lg font-bold text-slate-800 sm:text-xl">
            Expense Records
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            View and manage your expense transactions.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onEmail}
            disabled={isLoadingEmail}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
          >
            <Mail className="h-4 w-4" />
            {isLoadingEmail ? "Emailing..." : "Email"}
          </button>

          <button
            type="button"
            onClick={onDownload}
            disabled={isLoadingDownload}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-rose-600 px-3 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
          >
            <Download className="h-4 w-4" />
            {isLoadingDownload ? "Downloading..." : "Download"}
          </button>
        </div>
      </div>

      {/* Transaction Cards */}
      {transactions?.length > 0 ? (
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {transactions.map((expense) => (
            <TransactionInfoCard
              key={expense.id}
              icon={expense.icon}
              title={expense.name}
              date={format(parseISO(expense.date), "do MMM yyyy")}
              amount={expense.amount}
              type="expense"
              onDelete={() => onDelete(expense.id)}
            />
          ))}
        </div>
      ) : (
        <div className="flex min-h-[220px] flex-col items-center justify-center py-10 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100">
            <Inbox className="h-7 w-7 text-slate-400" />
          </div>

          <h3 className="mt-4 text-base font-semibold text-slate-700">
            No expense transactions yet
          </h3>

          <p className="mt-1 max-w-sm text-sm text-slate-500">
            Your expense records will appear here once you add your first transaction.
          </p>
        </div>
      )}
    </div>
  );
};

export default ExpenseList;
