import { Download, Mail } from "lucide-react";
import React from "react";
import TransactionInfoCard from "../CategoryModal/TransactionInfoCard";
import moment from "moment";

const ExpenseList = ({
  transactions,
  onDelete,
  onDownload,
  onEmail,
  isLoadingDownload,
  isLoadingEmail,
}) => {
  return (
    <div className="bg-white border border-white shadow-md rounded-lg p-4">
      {/* Header with buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h5 className="text-lg font-semibold text-gray-800">Expenses</h5>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-start sm:justify-end gap-2">
          <button
            onClick={onEmail}
            disabled={isLoadingEmail}
            className={`flex items-center gap-1 px-3 py-1 rounded bg-blue-100 hover:bg-blue-200 text-blue-600 text-sm transition-all duration-200 ${
              isLoadingEmail ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            <Mail size={15} />
            <span className="whitespace-nowrap">
              {isLoadingEmail ? "Emailing..." : "Email"}
            </span>
          </button>

          <button
            onClick={onDownload}
            disabled={isLoadingDownload}
            className={`flex items-center gap-1 px-3 py-1 rounded bg-green-100 hover:bg-green-200 text-green-600 text-sm transition-all duration-200 ${
              isLoadingDownload ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            <Download size={15} />
            <span className="whitespace-nowrap">
              {isLoadingDownload ? "Downloading..." : "Download"}
            </span>
          </button>
        </div>
      </div>

      {/* Transaction List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 mt-4">
        {transactions?.map((expense) => (
          <TransactionInfoCard
            key={expense.id}
            icon={expense.icon}
            title={expense.name}
            date={moment(expense.date).format("Do MMM YYYY")}
            amount={expense.amount}
            type="expense"
            onDelete={() => onDelete(expense.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default ExpenseList;
