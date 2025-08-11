import React, { useState, useEffect } from "react";
import Dashboard from "../components/Dashboard";
import axiosConfig from "../util/axiosConfig";
import { API_ENDPONTS } from "../util/apiEndpoints";
import toast from "react-hot-toast";
import ExpenseList from "../components/ExpenseModal/ExpenseList";
import AddExpenseModal from "../components/ExpenseModal/AddExpenseModal";
import { Plus } from "lucide-react";
import ConfirmDeleteModal from "../components/ExpenseModal/ConfirmDeleteModalExpense";
import ExpenseOverView from "../components/ExpenseModal/ExpenseOverView";

const Expense = () => {
  const [expenseData, setExpenseData] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loadingDownload, setLoadingDownload] = useState(false);
  const [loadingEmail, setLoadingEmail] = useState(false);
  const [openAddExpenseModal, setOpenAddExpenseModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const fetchExpenseCategories = async () => {
    try {
      const response = await axiosConfig.get(API_ENDPONTS.CATEGORY_BY_TYPE("expense"));
      if (response.status === 200) {
        setCategories(response.data);
      }
    } catch (error) {
      console.log("Failed to fetch expense categories", error);
      toast.error(error?.response?.data?.message || "Failed to fetch expense categories");
    }
  };

  const fetchExpenseDetails = async () => {
    try {
      const response = await axiosConfig.get(API_ENDPONTS.GET_ALL_EXPENSES);
      if (response.status === 200) {
        setExpenseData(response.data);
      }
    } catch (error) {
      console.error("Failed to fetch expense details", error);
      toast.error(error?.response?.data?.message || "Failed to fetch expense details.");
    }
  };

  const fetchAllCategories = async () => {
    try {
      const response = await axiosConfig.get(API_ENDPONTS.GET_ALL_CATEGORIES);
      if (response.status === 200) {
        setCategories(response.data);
      }
    } catch (error) {
      console.error("Failed to fetch all categories", error);
      toast.error("Failed to fetch categories.");
    }
  };

  const handleConfirmDelete = async () => {
    try {
      const response = await axiosConfig.delete(API_ENDPONTS.DELETE_EXPENSE(deleteId));
      if (response.status === 200 || response.status === 204) {
        toast.success("Expense deleted successfully.");
        fetchExpenseDetails();
      } else {
        toast.error("Failed to delete expense.");
      }
    } catch (error) {
      console.error("Delete error:", error);
      toast.error(error?.response?.data?.message || "Delete failed.");
    } finally {
      setShowDeleteModal(false);
      setDeleteId(null);
    }
  };

  const handleDownloadExpenseDetails = async () => {
    setLoadingDownload(true);
    try {
      const response = await axiosConfig.get(API_ENDPONTS.EXPENSE_EXCEL_DOWNLOAD, {
        responseType: "blob",
      });

      let filename = "expense_details.xlsx";
      const contentDisposition = response.headers["content-disposition"];
      if (contentDisposition) {
        const match = contentDisposition.match(/filename="?(.+?)"?$/);
        if (match?.[1]) {
          filename = decodeURIComponent(match[1]);
        }
      }

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      toast.success("Expense details downloaded successfully");
    } catch (error) {
      console.error("Download error:", error);
      toast.error(error?.response?.data?.message || "Failed to download expense details");
    } finally {
      setLoadingDownload(false);
    }
  };

  const handleEmailExpenseDetails = async () => {
    setLoadingEmail(true);
    try {
      const response = await axiosConfig.get(API_ENDPONTS.EMAIL_EXPENSE);
      if (response.status === 200) {
        toast.success("Expense details mailed successfully");
      }
    } catch (error) {
      console.error("Error emailing expense details", error);
      toast.error(error?.response?.data?.message || "Failed to email expense details");
    } finally {
      setLoadingEmail(false);
    }
  };

  useEffect(() => {
    fetchExpenseDetails();
    fetchExpenseCategories();
    fetchAllCategories();
  }, []);

  return (
    <Dashboard activeMenu="Expense">
      <div className="my-5 mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Title and Add Button */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-3">
          <h2 className="text-xl sm:text-2xl font-semibold text-red-600">
            All Expenses
          </h2>
          <button
            className="flex items-center gap-1 bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition text-sm sm:text-base"
            onClick={() => setOpenAddExpenseModal(true)}
          >
            <Plus size={15} />
            Add Expense
          </button>
        </div>

        {/* Expense Overview */}
        <div className="mb-4">
          <ExpenseOverView transactions={expenseData} />
        </div>

        {/* Expense List */}
        <div className="grid grid-cols-1 gap-6">
          <ExpenseList
            transactions={expenseData}
            onDownload={handleDownloadExpenseDetails}
            onEmail={handleEmailExpenseDetails}
            isLoadingDownload={loadingDownload}
            isLoadingEmail={loadingEmail}
            onDelete={(id) => {
              setDeleteId(id);
              setShowDeleteModal(true);
            }}
          />
        </div>

        {/* Add Expense Modal */}
        <AddExpenseModal
          isOpen={openAddExpenseModal}
          onClose={() => setOpenAddExpenseModal(false)}
          categories={categories}
          onSuccess={fetchExpenseDetails}
        />

        {/* Confirm Delete Modal */}
        <ConfirmDeleteModal
          isOpen={showDeleteModal}
          onClose={() => {
            setShowDeleteModal(false);
            setDeleteId(null);
          }}
          onConfirm={handleConfirmDelete}
        />
      </div>
    </Dashboard>
  );
};

export default Expense;
