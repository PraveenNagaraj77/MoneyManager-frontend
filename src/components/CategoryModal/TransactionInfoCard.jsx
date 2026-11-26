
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

  const renderIcon = () => {
    if (typeof icon === "string" && icon.trim()) {
      return (
        <span className="text-2xl" role="img" aria-label="category icon">
          {icon}
        </span>
      );
    }

    return <UtensilsCrossed className="h-5 w-5 text-slate-500" />;
  };

  return (
    <div className="group flex min-w-0 items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 transition-all duration-200 hover:border-slate-200 hover:shadow-md">
      {/* Category Icon */}
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
          isIncome ? "bg-emerald-50" : "bg-rose-50"
        }`}
      >
        {renderIcon()}
      </div>

      {/* Transaction Details */}
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-slate-800">
          {title}
        </p>
        <p className="mt-1 text-xs text-slate-500">{date}</p>
      </div>

      {/* Amount and Actions */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <div
          className={`flex items-center gap-1.5 rounded-xl px-2.5 py-2 sm:px-3 ${
            isIncome
              ? "bg-emerald-50 text-emerald-700"
              : "bg-rose-50 text-rose-700"
          }`}
        >
          {isIncome ? (
            <TrendingUp className="h-3.5 w-3.5" />
          ) : (
            <TrendingDown className="h-3.5 w-3.5" />
          )}

          <span className="whitespace-nowrap text-xs font-bold sm:text-sm">
            {isIncome ? "+" : "-"} ${addThousandsSeparator(amount)}
          </span>
        </div>

        {!hideDeleteBtn && (
          <button
            type="button"
            onClick={onDelete}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 sm:opacity-0 sm:group-hover:opacity-100 sm:focus:opacity-100"
            aria-label={`Delete ${title} transaction`}
            title="Delete transaction"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
};

export default TransactionInfoCard;
