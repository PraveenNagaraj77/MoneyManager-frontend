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
      <div className="flex items-center justify-between">
        <h5 className="text-lg font-semibold">Expenses</h5>
        <div className="flex items-center justify-end gap-2">
          <button
            onClick={onEmail}
            disabled={isLoadingEmail}
            className={`card-btn flex items-center gap-1 px-3 py-1 rounded bg-blue-100 hover:bg-blue-200 text-blue-600 text-sm ${
              isLoadingEmail ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            <Mail size={15} className="text-base" />
            <span>{isLoadingEmail ? "Emailing..." : "Email"}</span>
          </button>
          <button
            onClick={onDownload}
            disabled={isLoadingDownload}
            className={`card-btn flex items-center gap-1 px-3 py-1 rounded bg-green-100 hover:bg-green-200 text-green-600 text-sm ${
              isLoadingDownload ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            <Download size={15} className="text-base" />
            <span>{isLoadingDownload ? "Downloading..." : "Download"}</span>
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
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
