import { Download, Mail } from "lucide-react";
import React from "react";
import TransactionInfoCard from "../CategoryModal/TransactionInfoCard";
import moment from "moment";

const IncomeList = ({
  transactions,
  onDelete,
  onDownload,
  onEmail,
  isLoadingDownload,
  isLoadingEmail,
}) => {
  return (
    <div className="bg-white border border-white shadow-md rounded-lg p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h5 className="text-lg font-semibold text-center sm:text-left">
          Income Sources
        </h5>
        <div className="flex flex-wrap justify-center sm:justify-end gap-2">
          {/* Email Button */}
          <button
            onClick={onEmail}
            disabled={isLoadingEmail}
            className={`flex items-center gap-1 px-3 py-1 rounded bg-blue-100 hover:bg-blue-200 text-blue-600 text-sm whitespace-nowrap transition-colors duration-200 ${
              isLoadingEmail ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            <Mail size={15} />
            <span>{isLoadingEmail ? "Emailing..." : "Email"}</span>
          </button>

          {/* Download Button */}
          <button
            onClick={onDownload}
            disabled={isLoadingDownload}
            className={`flex items-center gap-1 px-3 py-1 rounded bg-green-100 hover:bg-green-200 text-green-600 text-sm whitespace-nowrap transition-colors duration-200 ${
              isLoadingDownload ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            <Download size={15} />
            <span>{isLoadingDownload ? "Downloading..." : "Download"}</span>
          </button>
        </div>
      </div>

      {/* Transaction Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
        {transactions?.map((income) => (
          <TransactionInfoCard
            key={income.id}
            icon={income.icon}
            title={income.name}
            date={moment(income.date).format("Do MMM YYYY")}
            amount={income.amount}
            type="income"
            onDelete={() => onDelete(income.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default IncomeList;
