
import React, { useState, useEffect } from "react";
import Dashboard from "../components/Dashboard";
import axiosConfig from "../util/axiosConfig";
import { API_ENDPONTS } from "../util/apiEndpoints";
import toast from "react-hot-toast";
import ExpenseList from "../components/ExpenseModal/ExpenseList";
import AddExpenseModal from "../components/ExpenseModal/AddExpenseModal";
import { Plus, TrendingDown } from "lucide-react";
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
      const response = await axiosConfig.get(
        API_ENDPONTS.CATEGORY_BY_TYPE("expense")
      );

      if (response.status === 200) {
        setCategories(response.data);
      }
    } catch (error) {
      console.log("Failed to fetch expense categories", error);
      toast.error(
        error?.response?.data?.message ||
          "Failed to fetch expense categories"
      );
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
      toast.error(
        error?.response?.data?.message ||
          "Failed to fetch expense details."
      );
    }
  };

  const fetchAllCategories = async () => {
    try {
      const response = await axiosConfig.get(
        API_ENDPONTS.GET_ALL_CATEGORIES
      );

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
      const response = await axiosConfig.delete(
        API_ENDPONTS.DELETE_EXPENSE(deleteId)
      );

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
      const response = await axiosConfig.get(
        API_ENDPONTS.EXPENSE_EXCEL_DOWNLOAD,
        { responseType: "blob" }
      );

      let filename = "expense_details.xlsx";
      const contentDisposition = response.headers["content-disposition"];

      if (contentDisposition) {
        const match = contentDisposition.match(/filename="?(.+?)"?$/);

        if (match?.[1]) {
          filename = decodeURIComponent(match[1]);
        }
      }

      const url = window.URL.createObjectURL(
        new Blob([response.data])
      );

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
      toast.error(
        error?.response?.data?.message ||
          "Failed to download expense details"
      );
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
      toast.error(
        error?.response?.data?.message ||
          "Failed to email expense details"
      );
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
      <div className="mx-auto my-6 w-full space-y-6 px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50">
                <TrendingDown className="h-5 w-5 text-rose-600" />
              </div>

              <span className="text-xs font-semibold uppercase tracking-wider text-rose-600">
                Expense Management
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
              All Expenses
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Track and manage your spending in one place.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setOpenAddExpenseModal(true)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-rose-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-700 hover:shadow-md sm:w-auto"
          >
            <Plus className="h-4 w-4" />
            Add Expense
          </button>
        </div>

        {/* Expense Overview */}
        <ExpenseOverView transactions={expenseData} />

        {/* Expense Transactions */}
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
