import React, { useState } from "react";
import { API_ENDPONTS } from "../../util/apiEndpoints";
import axiosConfig from "../../util/axiosConfig";
import toast from "react-hot-toast";
import { Plus } from "lucide-react";
import EmojiPicker from "emoji-picker-react";

const EditCategoryModal = ({
  category,
  onClose,
  onCategoryUpdated = () => {},
}) => {
  const [name, setName] = useState(category.name);
  const [type, setType] = useState(category.type);
  const [loading, setLoading] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [selectedEmoji, setSelectedEmoji] = useState({ emoji: category.icon });

  const handleUpdateCategory = async (e) => {
    e.preventDefault();
    if (!name) return toast.error("Category name is required");

    try {
      setLoading(true);
      const response = await axiosConfig.put(
        `${API_ENDPONTS.UPDATE_CATEGORY}/${category.id}`,
        {
          name,
          type,
          icon: selectedEmoji?.emoji || null,
        }
      );
      toast.success("Category updated successfully");
      onCategoryUpdated(response.data); // ✅ Trigger parent update
      onClose(); // ✅ Close modal
    } catch (error) {
      toast.error("Failed to update category");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg">
        <h3 className="text-xl font-semibold mb-4">Edit Category</h3>
        <form onSubmit={handleUpdateCategory} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <div className="flex items-center gap-3">
              {/* Emoji Selector */}
              <div
                onClick={() => setShowEmojiPicker((prev) => !prev)}
                className="w-12 h-12 border rounded flex items-center justify-center text-2xl cursor-pointer hover:bg-gray-100"
              >
                {selectedEmoji?.emoji || <Plus size={20} />}
              </div>

              {/* Name Input */}
              <input
                type="text"
                className="flex-1 px-3 py-2 border rounded"
                placeholder="e.g., Salary, Groceries"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            {showEmojiPicker && (
              <div className="mt-2">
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
          </div>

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

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-100 text-gray-600 rounded hover:bg-gray-200"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-blue-700"
              disabled={loading}
            >
              {loading ? "Updating..." : "Update Category"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditCategoryModal;
