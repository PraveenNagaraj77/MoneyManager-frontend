
import React, { useState } from "react";
import {
  Plus,
  X,
  Tags,
  Wallet,
  TrendingDown,
  TrendingUp,
  Smile,
} from "lucide-react";
import { API_ENDPONTS } from "../../util/apiEndpoints";
import axiosConfig from "../../util/axiosConfig";
import toast from "react-hot-toast";
import EmojiPicker from "emoji-picker-react";

const AddCategoryModal = ({
  onClose,
  onCategoryAdded,
  existingCategories = [],
}) => {
  const [name, setName] = useState("");
  const [type, setType] = useState("income");
  const [loading, setLoading] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [selectedEmoji, setSelectedEmoji] = useState(null);

  const isIncome = type === "income";

  const handleAddCategory = async (e) => {
    e.preventDefault();

    const trimmedName = name.trim().toLowerCase();

    if (!trimmedName) {
      return toast.error("Category name is required");
    }

    const isDuplicate = existingCategories.some(
      (cat) => cat.name.toLowerCase() === trimmedName
    );

    if (isDuplicate) {
      toast.error("Category with this name already exists");
      return;
    }

    try {
      setLoading(true);

      await axiosConfig.post(API_ENDPONTS.CREATE_CATEGORY, {
        name: name.trim(),
        type,
        icon: selectedEmoji?.emoji || null,
      });

      toast.success("Category added successfully");
      onCategoryAdded();
      onClose();
    } catch (error) {
      console.error("Error adding category:", error);
      toast.error("Failed to add category");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-3 backdrop-blur-sm">
      <div className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-slate-100 bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50">
              <Tags className="h-5 w-5 text-emerald-600" />
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Add Category
              </h2>
              <p className="text-xs text-slate-500">
                Create a category to organize transactions
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            aria-label="Close modal"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleAddCategory} className="space-y-5 p-5 sm:p-6">
          {/* Category Icon */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Category Icon
            </label>

            <button
              type="button"
              onClick={() => setShowEmojiPicker((prev) => !prev)}
              className="inline-flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 transition hover:border-emerald-300 hover:bg-emerald-50"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-xl shadow-sm">
                {selectedEmoji?.emoji || (
                  <Smile className="h-5 w-5 text-slate-400" />
                )}
              </span>

              <span className="text-sm font-medium text-slate-600">
                {selectedEmoji ? "Change Icon" : "Choose an Icon"}
              </span>

              <Plus className="h-4 w-4 text-emerald-600" />
            </button>

            {showEmojiPicker && (
              <div className="mt-3 overflow-hidden rounded-xl border border-slate-200">
                <EmojiPicker
                  onEmojiClick={(emojiData) => {
                    setSelectedEmoji(emojiData);
                    setShowEmojiPicker(false);
                  }}
                  height={300}
                  width="100%"
                  searchDisabled={false}
                  emojiStyle="native"
                />
              </div>
            )}
          </div>

          {/* Category Name */}
          <div>
            <label
              htmlFor="categoryName"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Category Name
            </label>

            <div className="relative">
              <Tags className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

              <input
                id="categoryName"
                type="text"
                placeholder="e.g. Salary, Groceries"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-50"
              />
            </div>
          </div>

          {/* Category Type */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Category Type
            </label>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setType("income")}
                className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold transition ${
                  isIncome
                    ? "border-emerald-300 bg-emerald-50 text-emerald-700 ring-2 ring-emerald-100"
                    : "border-slate-200 bg-white text-slate-500 hover:bg-slate-50"
                }`}
              >
                <TrendingUp className="h-4 w-4" />
                Income
              </button>

              <button
                type="button"
                onClick={() => setType("expense")}
                className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold transition ${
                  !isIncome
                    ? "border-rose-300 bg-rose-50 text-rose-700 ring-2 ring-rose-100"
                    : "border-slate-200 bg-white text-slate-500 hover:bg-slate-50"
                }`}
              >
                <TrendingDown className="h-4 w-4" />
                Expense
              </button>
            </div>

            <p className="mt-2 text-xs text-slate-400">
              Choose whether this category is used for income or expenses.
            </p>
          </div>

          {/* Footer Actions */}
          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-sm transition disabled:cursor-not-allowed disabled:opacity-60 ${
                isIncome
                  ? "bg-emerald-600 hover:bg-emerald-700"
                  : "bg-rose-600 hover:bg-rose-700"
              }`}
            >
              <Plus className="h-4 w-4" />
              {loading ? "Adding..." : "Add Category"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCategoryModal;
