import React, { useState } from "react";
import { API_ENDPONTS } from "../../util/apiEndpoints";
import axiosConfig from "../../util/axiosConfig";
import toast from "react-hot-toast";
import { Plus } from "lucide-react";
import EmojiPicker from "emoji-picker-react";

const AddIncomeModal = ({ isOpen, onClose, categories = [], onSuccess }) => {
  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [selectedEmoji, setSelectedEmoji] = useState(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !categoryId || !amount || !date) {
      toast.error("Please fill all fields");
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
      name,
      categoryId: parseInt(categoryId),
      amount: parseFloat(amount),
      date,
      icon: selectedEmoji?.emoji || null,
    };

    console.log("📤 Submitting Payload:", payload);

    try {
      const response = await axiosConfig.post(API_ENDPONTS.ADD_INCOME, payload);

      console.log("✅ Response from API:", response);

      if (response.status === 201 || response.status === 200) {
        toast.success("Income added successfully!");
        onSuccess();
        onClose();
        setName("");
        setAmount("");
        setCategoryId("");
        setDate("");
        setSelectedEmoji(null);
      }
    } catch (error) {
      console.error(" Error adding income:", error);
      toast.error(error?.response?.data?.message || "Failed to add income.");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6 border border-gray-200">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-purple-700">Add Income</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-black text-lg"
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Icon Picker */}
          <div
            onClick={() => setShowEmojiPicker((prev) => !prev)}
            className="inline-flex items-center gap-1 px-2 py-1 border border-gray-300 rounded cursor-pointer hover:bg-gray-100 w-fit"
          >
            <span className="text-lg">
              {selectedEmoji?.emoji || <Plus size={16} />}
            </span>
            <span className="text-sm text-gray-600">
              {selectedEmoji ? "Change Icon" : "Pick Icon"}
            </span>
          </div>

          {showEmojiPicker && (
            <div className="mt-1 z-50">
              <EmojiPicker
                onEmojiClick={(emojiData) => {
                  setSelectedEmoji(emojiData);
                  setShowEmojiPicker(false);
                }}
                height={350}
                width="100%"
                searchDisabled={false}
                emojiStyle="native"
              />
            </div>
          )}

          {/* Income Source */}
          <div>
            <label htmlFor="name" className="block font-medium mb-1">
              Income Source
            </label>
            <input
              id="name"
              type="text"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="e.g., Freelancing, Bonus"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {/* Category */}
          <div>
            <label htmlFor="category" className="block font-medium mb-1">
              Category
            </label>
            <select
              id="category"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Amount */}
          <div>
            <label htmlFor="amount" className="block font-medium mb-1">
              Amount
            </label>
            <input
              id="amount"
              type="number"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="e.g., 5000"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          {/* Date */}
          <div>
            <label htmlFor="date" className="block font-medium mb-1">
              Date
            </label>
            <input
              id="date"
              type="date"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition"
            >
              Add Income
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddIncomeModal;
