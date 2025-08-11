import React, { useState, useEffect } from "react";
import Dashboard from "../components/Dashboard";
import axiosConfig from "../util/axiosConfig";
import { API_ENDPONTS } from "../util/apiEndpoints";
import toast from "react-hot-toast";
import IncomeList from "../components/IncomeModal/IncomeList";
import AddIncomeModal from "../components/IncomeModal/AddIncomeModal";
import { Plus } from "lucide-react";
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
      const response = await axiosConfig.get(API_ENDPONTS.CATEGORY_BY_TYPE("income"));
      if (response.status === 200) {
        setCategories(response.data);
      }
    } catch (error) {
      console.log("Failed to fetch income categories", error);
      toast.error(
        error.data?.message || "Failed to Fetch income Categories for this Category"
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
      const response = await axiosConfig.delete(API_ENDPONTS.DELETE_INCOME(deleteId));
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
      const response = await axiosConfig.get(API_ENDPONTS.INCOME_EXCEL_DOWNLOAD, {
        responseType: "blob",
      });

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
      toast.error(error?.response?.data?.message || "Failed to download income details");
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
      toast.error(error.response?.data?.message || "Failed to email income");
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
      <div className="my-5 mx-auto px-3 sm:px-5 max-w-7xl">
        {/* Title and Add Button */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-4">
          <h2 className="text-xl sm:text-2xl font-semibold text-purple-700">
            All Income
          </h2>
          <button
            className="flex items-center justify-center gap-1 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition text-sm sm:text-base"
            onClick={() => setOpenAddIncomeModal(true)}
          >
            <Plus size={15} />
            Add Income
          </button>
        </div>

        {/* Income Overview */}
        <div className="mb-4">
          <IncomeOverView transactions={incomeData} />
        </div>

        {/* Income List */}
        <div className="grid grid-cols-1 gap-6">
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
        </div>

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
