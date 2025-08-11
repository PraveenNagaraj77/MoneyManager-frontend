import React, { useState } from "react";
import { API_ENDPONTS } from "../../util/apiEndpoints";
import axiosConfig from "../../util/axiosConfig";
import toast from "react-hot-toast";
import { Plus } from "lucide-react";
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

  const handleAddCategory = async (e) => {
    e.preventDefault();

    const trimmedName = name.trim().toLowerCase();
    if (!trimmedName) return toast.error("Category name is required");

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
      toast.error("Failed to add category");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4 sm:px-6">
      <div className="bg-white rounded-lg p-4 sm:p-6 w-full max-w-md shadow-lg max-h-[90vh] overflow-y-auto">
        <h3 className="text-lg sm:text-xl font-semibold mb-4">
          Add New Category
        </h3>

        <form onSubmit={handleAddCategory} className="space-y-4">
          {/* Emoji Picker Trigger */}
          <div
            onClick={() => setShowEmojiPicker((prev) => !prev)}
            className="w-full sm:w-40 flex items-center gap-2 px-3 py-2 border rounded cursor-pointer hover:bg-gray-100"
          >
            <div className="text-2xl">
              {selectedEmoji?.emoji || <Plus size={20} />}
            </div>
            <span className="text-sm text-gray-600">
              {selectedEmoji ? "Change Icon" : "Pick Icon"}
            </span>
          </div>

          {/* Category Name Input */}
          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <input
              type="text"
              className="w-full px-3 py-2 border rounded"
              placeholder="e.g., Salary, Groceries"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {/* Emoji Picker */}
          {showEmojiPicker && (
            <div className="mt-2 w-full overflow-x-auto">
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

          {/* Type Selector */}
          <div>
            <label className="block text-sm font-medium">Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full mt-1 px-3 py-2 border rounded"
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>

          {/* Buttons */}
          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-100 text-gray-600 rounded hover:bg-gray-200 w-full sm:w-auto"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 w-full sm:w-auto"
              disabled={loading}
            >
              {loading ? "Adding..." : "Add Category"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCategoryModal;
