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
    <div className="group relative flex items-center gap-4 mt-2 p-4 rounded-lg border border-white shadow hover:bg-gray-100/70 transition-all">
      {/* Icon */}
      <div className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded-full">
        {renderIcon()}
      </div>

      {/* Title & Date */}
      <div className="flex-1 flex flex-col">
        <p className="text-base font-semibold text-gray-800 truncate">
          {title}
        </p>
        <p className="text-xs text-gray-500">{date}</p>
      </div>

      {/* Delete Button */}
      {!hideDeleteBtn && (
        <button
          onClick={onDelete}
          className="text-purple-400 hover:text-red-800 opacity-0 group-hover:opacity-100 transition-opacity"
          aria-label="Delete transaction"
        >
          <Trash2 size={18} />
        </button>
      )}

      {/* Amount */}
      <div
        className={`flex items-center gap-2 px-3 py-1.5 rounded-md ${getAmountStyles()}`}
      >
        <span className="text-sm font-medium">
          {isIncome ? "+" : "-"} ${addThousandsSeparator(amount)}
        </span>
        {isIncome ? <TrendingUp size={15} /> : <TrendingDown size={15} />}
      </div>
    </div>
  );
};

export default TransactionInfoCard;
