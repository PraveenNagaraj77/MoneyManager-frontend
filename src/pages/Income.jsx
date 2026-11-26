
import React, { useState, useEffect } from "react";
import Dashboard from "../components/Dashboard";
import axiosConfig from "../util/axiosConfig";
import { API_ENDPONTS } from "../util/apiEndpoints";
import toast from "react-hot-toast";
import IncomeList from "../components/IncomeModal/IncomeList";
import AddIncomeModal from "../components/IncomeModal/AddIncomeModal";
import { Plus, TrendingUp } from "lucide-react";
import ConfirmDeleteModal from "../components/IncomeModal/ConfirmDeleteModal";
import IncomeOverView from "../components/IncomeModal/IncomeOverView";

const Income = () => {
  const [incomeData, setIncomeData] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loadingDownload, setLoadingDownload] = useState(false);
  const [loadingEmail, setLoadingEmail] = useState(false);
  const [openAddIncomeModal, setOpenAddIncomeModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const fetchIncomeCategories = async () => {
    try {
      const response = await axiosConfig.get(
        API_ENDPONTS.CATEGORY_BY_TYPE("income")
      );

      if (response.status === 200) {
        setCategories(response.data);
      }
    } catch (error) {
      console.log("Failed to fetch income categories", error);
      toast.error(
        error.data?.message ||
          "Failed to Fetch income Categories for this Category"
      );
    }
  };

  const fetchIncomeDetails = async () => {
    try {
      const response = await axiosConfig.get(API_ENDPONTS.GET_ALL_INCOMES);

      if (response.status === 200) {
        setIncomeData(response.data);
      }
    } catch (error) {
      console.error("Failed to fetch income details", error);
      toast.error(
        error?.response?.data?.message || "Failed to fetch income details."
      );
    }
  };

  const fetchCategoryDetails = async () => {
    try {
      const response = await axiosConfig.get(API_ENDPONTS.GET_ALL_CATEGORIES);

      if (response.status === 200) {
        setCategories(response.data);
      }
    } catch (error) {
      console.error("Failed to fetch categories", error);
      toast.error("Failed to fetch categories.");
    }
  };

  const handleConfirmDelete = async () => {
    try {
      const response = await axiosConfig.delete(
        API_ENDPONTS.DELETE_INCOME(deleteId)
      );

      if (response.status === 200 || response.status === 204) {
        toast.success("Income deleted successfully.");
        fetchIncomeDetails();
      } else {
        toast.error("Failed to delete income.");
      }
    } catch (error) {
      console.error("Delete error:", error);
      toast.error(error?.response?.data?.message || "Delete failed.");
    } finally {
      setShowDeleteModal(false);
      setDeleteId(null);
    }
  };

  const handleDownloadIncomeDetails = async () => {
    setLoadingDownload(true);

    try {
      const response = await axiosConfig.get(
        API_ENDPONTS.INCOME_EXCEL_DOWNLOAD,
        { responseType: "blob" }
      );

      let filename = "income_details.xlsx";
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

      toast.success("Income details downloaded successfully");
    } catch (error) {
      console.error("Download error:", error);
      toast.error(
        error?.response?.data?.message ||
          "Failed to download income details"
      );
    } finally {
      setLoadingDownload(false);
    }
  };

  const handleEmailIncomeDetails = async () => {
    setLoadingEmail(true);

    try {
      const response = await axiosConfig.get(API_ENDPONTS.EMAIL_INCOME);

      if (response.status === 200) {
        toast.success("Income details mailed successfully");
      }
    } catch (error) {
      console.error("Error emailing income details", error);
      toast.error(
        error.response?.data?.message || "Failed to email income"
      );
    } finally {
      setLoadingEmail(false);
    }
  };

  useEffect(() => {
    fetchIncomeDetails();
    fetchIncomeCategories();
    fetchCategoryDetails();
  }, []);

  return (
    <Dashboard activeMenu="Income">
      <div className="mx-auto w-full max-w-7xl space-y-6 py-2">
        {/* Page Header */}
        <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-emerald-600">
              <TrendingUp className="h-4 w-4" />
              Financial Activity
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
              Income
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Track and manage all your income transactions.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setOpenAddIncomeModal(true)}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-emerald-200 transition hover:bg-emerald-700"
          >
            <Plus className="h-4 w-4" />
            Add Income
          </button>
        </section>

        {/* Income Overview */}
        <section>
          <IncomeOverView transactions={incomeData} />
        </section>

        {/* Income Transactions */}
        <section className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <IncomeList
            transactions={incomeData}
            onDownload={handleDownloadIncomeDetails}
            onEmail={handleEmailIncomeDetails}
            isLoadingDownload={loadingDownload}
            isLoadingEmail={loadingEmail}
            onDelete={(id) => {
              setDeleteId(id);
              setShowDeleteModal(true);
            }}
          />
        </section>

        {/* Add Income Modal */}
        <AddIncomeModal
          isOpen={openAddIncomeModal}
          onClose={() => setOpenAddIncomeModal(false)}
          categories={categories}
          onSuccess={fetchIncomeDetails}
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

export default Income;
