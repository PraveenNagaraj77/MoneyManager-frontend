
import React, { useState, useEffect } from "react";
import Dashboard from "../components/Dashboard";
import { Plus, Tags, RefreshCw } from "lucide-react";
import CategoryList from "../components/CategoryModal/CategoryList";
import AddCategoryModal from "../components/CategoryModal/AddCategoryModal";
import EditCategoryModal from "../components/CategoryModal/EditCategoryModal";
import axiosConfig from "../util/axiosConfig";
import { API_ENDPONTS } from "../util/apiEndpoints";
import toast from "react-hot-toast";

const Category = () => {
  const [loading, setLoading] = useState(false);
  const [categoryData, setCategoryData] = useState([]);
  const [openAddCategoryModal, setOpenAddCategoryModal] = useState(false);
  const [openEditCategoryModal, setOpenEditCategoryModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const fetchCategoryDetails = async () => {
    if (loading) return;

    setLoading(true);

    try {
      const response = await axiosConfig.get(
        API_ENDPONTS.GET_ALL_CATEGORIES
      );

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
    if (!window.confirm("Are you sure you want to delete this category?")) {
      return;
    }

    try {
      await axiosConfig.delete(
        `${API_ENDPONTS.DELETE_CATEGORY}/${id}`
      );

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
      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50">
                <Tags className="h-5 w-5 text-emerald-600" />
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-slate-800">
                Categories
              </h1>
            </div>

            <p className="text-sm text-slate-500">
              Organize and manage your income and expense categories.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setOpenAddCategoryModal(true)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 hover:shadow-md sm:w-auto"
          >
            <Plus className="h-4 w-4" />
            Add Category
          </button>
        </div>

        {/* Category Content */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-2 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-800">
                All Categories
              </h2>

              <p className="mt-0.5 text-xs text-slate-500">
                {categoryData.length}{" "}
                {categoryData.length === 1 ? "category" : "categories"} available
              </p>
            </div>

            <button
              type="button"
              onClick={fetchCategoryDetails}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 self-start rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 sm:self-auto"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
          </div>

          <div className="overflow-x-auto p-4 sm:p-5">
            {loading && categoryData.length === 0 ? (
              <div className="flex min-h-48 flex-col items-center justify-center gap-3">
                <RefreshCw className="h-6 w-6 animate-spin text-emerald-600" />
                <p className="text-sm text-slate-500">
                  Loading categories...
                </p>
              </div>
            ) : (
              <CategoryList
                categories={categoryData}
                onEditCategory={(cat) => {
                  setSelectedCategory(cat);
                  setOpenEditCategoryModal(true);
                }}
                onDeleteCategory={onDeleteCategory}
              />
            )}
          </div>
        </div>

        {/* Add Category Modal */}
        {openAddCategoryModal && (
          <AddCategoryModal
            onClose={() => setOpenAddCategoryModal(false)}
            existingCategories={categoryData}
            onCategoryAdded={fetchCategoryDetails}
          />
        )}

        {/* Edit Category Modal */}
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
