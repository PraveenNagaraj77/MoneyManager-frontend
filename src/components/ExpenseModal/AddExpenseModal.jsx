
import React, { useState } from "react";
import { API_ENDPONTS } from "../../util/apiEndpoints";
import axiosConfig from "../../util/axiosConfig";
import toast from "react-hot-toast";
import {
  Plus,
  X,
  Receipt,
  CalendarDays,
  IndianRupee,
  Tag,
  Smile,
} from "lucide-react";
import EmojiPicker from "emoji-picker-react";

const AddExpenseModal = ({
  isOpen,
  onClose,
  categories = [],
  onSuccess,
}) => {
  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [selectedEmoji, setSelectedEmoji] = useState(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const resetForm = () => {
    setName("");
    setAmount("");
    setCategoryId("");
    setDate("");
    setSelectedEmoji(null);
    setShowEmojiPicker(false);
  };

  const handleClose = () => {
    setShowEmojiPicker(false);
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim() || !categoryId || !amount || !date) {
      toast.error("Please fill all fields");
      return;
    }

    if (Number(amount) <= 0 || !Number.isFinite(Number(amount))) {
      toast.error("Please enter a valid amount");
      return;
    }

    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate > today) {
      toast.error("Date cannot be in the future");
      return;
    }

    const payload = {
      name: name.trim(),
      categoryId: parseInt(categoryId),
      amount: parseFloat(amount),
      date,
      icon: selectedEmoji?.emoji || null,
    };

    try {
      const response = await axiosConfig.post(
        API_ENDPONTS.ADD_EXPENSE,
        payload
      );

      if (response.status === 201 || response.status === 200) {
        toast.success("Expense added successfully!");
        onSuccess();
        resetForm();
        onClose();
      }
    } catch (error) {
      console.error("Error adding expense:", error);
      toast.error(
        error?.response?.data?.message || "Failed to add expense."
      );
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-3 backdrop-blur-sm">
      <div className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-slate-100 bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50">
              <Receipt className="h-5 w-5 text-rose-600" />
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Add Expense
              </h2>
              <p className="text-xs text-slate-500">
                Record a new transaction
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 p-5 sm:p-6">
          {/* Emoji Picker */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Expense Icon
            </label>

            <button
              type="button"
              onClick={() => setShowEmojiPicker((prev) => !prev)}
              className="inline-flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 transition hover:border-rose-300 hover:bg-rose-50"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-xl shadow-sm">
                {selectedEmoji?.emoji || <Smile className="h-5 w-5 text-slate-400" />}
              </span>

              <span className="text-sm font-medium text-slate-600">
                {selectedEmoji ? "Change Icon" : "Choose an Icon"}
              </span>

              <Plus className="h-4 w-4 text-rose-600" />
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
                  emojiStyle="native"
                />
              </div>
            )}
          </div>

          {/* Expense Name */}
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Expense For
            </label>

            <div className="relative">
              <Receipt className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

              <input
                id="name"
                type="text"
                placeholder="e.g. Groceries, Rent"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-rose-400 focus:ring-4 focus:ring-rose-50"
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label
              htmlFor="category"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Category
            </label>

            <div className="relative">
              <Tag className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

              <select
                id="category"
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-700 outline-none transition focus:border-rose-400 focus:ring-4 focus:ring-rose-50"
              >
                <option value="">Select Category</option>

                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Amount */}
          <div>
            <label
              htmlFor="amount"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Amount
            </label>

            <div className="relative">
              <IndianRupee className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

              <input
                id="amount"
                type="number"
                min="0.01"
                step="0.01"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-rose-400 focus:ring-4 focus:ring-rose-50"
              />
            </div>
          </div>

          {/* Date */}
          <div>
            <label
              htmlFor="date"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Expense Date
            </label>

            <div className="relative">
              <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

              <input
                id="date"
                type="date"
                max={new Date().toLocaleDateString("en-CA")}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-700 outline-none transition focus:border-rose-400 focus:ring-4 focus:ring-rose-50"
              />
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={handleClose}
              className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-700 hover:shadow-md"
            >
              <Plus className="h-4 w-4" />
              Add Expense
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddExpenseModal;
