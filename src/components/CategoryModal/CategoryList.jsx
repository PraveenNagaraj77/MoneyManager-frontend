
import React from "react";
import { Layers2, Pencil, ArrowUpRight, ArrowDownRight } from "lucide-react";

const CategoryList = ({
  categories = [],
  onEditCategory = () => {},
}) => {
  return (
    <div>
      {categories.length === 0 ? (
        <div className="flex min-h-52 flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50">
            <Layers2 className="h-6 w-6 text-emerald-600" />
          </div>

          <h3 className="text-sm font-semibold text-slate-700">
            No categories found
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            Add a category to start organizing your transactions.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const isIncome =
              category.type?.toLowerCase() === "income";

            return (
              <div
                key={category.id}
                className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 transition-all duration-200 hover:border-emerald-200 hover:shadow-md"
              >
                {/* Category Information */}
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-xl transition-colors group-hover:bg-emerald-50">
                    {category.icon ? (
                      <span>{category.icon}</span>
                    ) : (
                      <Layers2 className="h-5 w-5 text-emerald-600" />
                    )}
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold text-slate-800">
                      {category.name}
                    </h3>

                    <div className="mt-1 flex items-center gap-1.5">
                      {isIncome ? (
                        <ArrowUpRight className="h-3 w-3 text-emerald-600" />
                      ) : (
                        <ArrowDownRight className="h-3 w-3 text-rose-500" />
                      )}

                      <span
                        className={`text-xs font-medium capitalize ${
                          isIncome
                            ? "text-emerald-600"
                            : "text-rose-500"
                        }`}
                      >
                        {category.type}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Edit Button */}
                <button
                  type="button"
                  onClick={() => onEditCategory(category)}
                  aria-label={`Edit ${category.name}`}
                  title="Edit category"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-emerald-50 hover:text-emerald-600"
                >
                  <Pencil className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default CategoryList;
