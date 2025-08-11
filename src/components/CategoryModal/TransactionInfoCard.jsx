import React from "react";
import {
  Trash2,
  TrendingDown,
  TrendingUp,
  UtensilsCrossed,
} from "lucide-react";
import addThousandsSeparator from "../../util/addThousandsSeparator";

const TransactionInfoCard = ({
  icon,
  title,
  date,
  amount,
  type,
  hideDeleteBtn,
  onDelete,
}) => {
  const isIncome = type === "income";

  const getAmountStyles = () =>
    isIncome ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800";

  const renderIcon = () => {
    if (typeof icon === "string" && icon.trim()) {
      return (
        <span className="text-2xl" role="img" aria-label="icon">
          {icon}
        </span>
      );
    } else {
      return <UtensilsCrossed className="w-6 h-6 text-purple-800" />;
    }
  };

  return (
    <div className="group relative flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 mt-2 p-3 sm:p-4 rounded-lg border border-white shadow hover:bg-gray-100/70 transition-all">
      {/* Icon */}
      <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-gray-100 rounded-full flex-shrink-0">
        {renderIcon()}
      </div>

      {/* Title & Date */}
      <div className="flex-1 flex flex-col">
        <p className="text-sm sm:text-base font-semibold text-gray-800 truncate">
          {title}
        </p>
        <p className="text-xs text-gray-500">{date}</p>
      </div>

      {/* Amount & Delete in one row on mobile */}
      <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4 mt-2 sm:mt-0 w-full sm:w-auto">
        {/* Amount */}
        <div
          className={`flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1 sm:py-1.5 rounded-md ${getAmountStyles()}`}
        >
          <span className="text-xs sm:text-sm font-medium">
            {isIncome ? "+" : "-"} ${addThousandsSeparator(amount)}
          </span>
          {isIncome ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
        </div>

        {/* Delete Button */}
        {!hideDeleteBtn && (
          <button
            onClick={onDelete}
            className="text-purple-400 hover:text-red-800 opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
            aria-label="Delete transaction"
          >
            <Trash2 size={18} />
          </button>
        )}
      </div>
    </div>
  );
};

export default TransactionInfoCard;
