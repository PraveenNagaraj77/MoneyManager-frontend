import React, { useState, useEffect } from "react";
import Dashboard from "../components/Dashboard";
import useUser from "../hooks/useUser";
import { Plus } from "lucide-react";
import CategoryList from "../components/CategoryModal/CategoryList";
import AddCategoryModal from "../components/CategoryModal/AddCategoryModal";
import EditCategoryModal from "../components/CategoryModal/EditCategoryModal";
import axiosConfig from "../util/axiosConfig";
import { API_ENDPONTS } from "../util/apiEndpoints";
import toast from "react-hot-toast";

const Category = () => {
  useUser();

  const [loading, setLoading] = useState(false);
  const [categoryData, setCategoryData] = useState([]);
  const [openAddCategoryModal, setOpenAddCategoryModal] = useState(false);
  const [openEditCategoryModal, setOpenEditCategoryModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const fetchCategoryDetails = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const response = await axiosConfig.get(API_ENDPONTS.GET_ALL_CATEGORIES);
      if (response.status === 200) {
        setCategoryData(response.data);
      }
    } catch (error) {
      console.error("Something went wrong:", error);
      toast.error("Failed to load categories");
    } finally {
      setLoading(false);
    }
  };

  const onDeleteCategory = async (id) => {
    if (!window.confirm("Are you sure you want to delete this category?"))
      return;
    try {
      await axiosConfig.delete(`${API_ENDPONTS.DELETE_CATEGORY}/${id}`);
      toast.success("Category deleted");
      fetchCategoryDetails();
    } catch (error) {
      console.error("Delete error:", error);
      toast.error("Failed to delete category");
    }
  };

  const handleCategoryUpdated = () => {
    setSelectedCategory(null);
    fetchCategoryDetails();
  };

  useEffect(() => {
    fetchCategoryDetails();
  }, []);

  return (
    <Dashboard activeMenu="Category">
      <div className="my-5 mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-5 gap-3">
          <h2 className="text-xl sm:text-2xl font-semibold text-gray-800">
            All Categories
          </h2>
          <button
            className="flex items-center gap-1 add-btn bg-green-600 text-white px-3 py-2 rounded hover:bg-green-700 transition w-full sm:w-auto justify-center"
            onClick={() => setOpenAddCategoryModal(true)}
          >
            <Plus size={16} />
            Add Category
          </button>
        </div>

        {/* List */}
        <div className="overflow-x-auto">
          <CategoryList
            categories={categoryData}
            onEditCategory={(cat) => {
              setSelectedCategory(cat);
              setOpenEditCategoryModal(true);
            }}
            onDeleteCategory={onDeleteCategory}
          />
        </div>

        {/* Add Modal */}
        {openAddCategoryModal && (
          <AddCategoryModal
            onClose={() => setOpenAddCategoryModal(false)}
            existingCategories={categoryData}
            onCategoryAdded={fetchCategoryDetails}
          />
        )}

        {/* Edit Modal */}
        {openEditCategoryModal && selectedCategory && (
          <EditCategoryModal
            category={selectedCategory}
            onClose={() => {
              setOpenEditCategoryModal(false);
              setSelectedCategory(null);
            }}
            onCategoryUpdated={handleCategoryUpdated}
          />
        )}
      </div>
    </Dashboard>
  );
};

export default Category;
