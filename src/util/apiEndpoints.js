export const BASE_URL = "https://expense-tracker-backend-2h4k.onrender.com/api/v1.0";
// export const BASE_URL = "http://localhost:8080/api/v1.0";

const CLOUDINARY_CLOUD_NAME = "dhl67ceun";

export const API_ENDPONTS = {
    LOGIN: "/login",
    REGISTER: "/register",
    GET_USER_INFO: "/profile",

    // Category Endpoints
    GET_ALL_CATEGORIES: "/categories",
    CREATE_CATEGORY: "/categories",
    UPDATE_CATEGORY: "/categories",
    CATEGORY_BY_TYPE: (type) => `/categories/${type}`,

    // Income Endpoints
    GET_ALL_INCOMES: "/incomes",
    ADD_INCOME: "/incomes",
    DELETE_INCOME: (deleteId) => `/incomes/${deleteId}`,
    INCOME_EXCEL_DOWNLOAD: "excel/download/income",
    EMAIL_INCOME: "/email/income-excel",

    // Expense Endpoints
    GET_ALL_EXPENSES: "/expenses",
    ADD_EXPENSE: "/expenses",
    DELETE_EXPENSE: (deleteId) => `/expenses/${deleteId}`,
    EXPENSE_EXCEL_DOWNLOAD: "excel/download/expense",
    EMAIL_EXPENSE: "/email/expense-excel",

    APPLY_FILTERS:"/filter",
    DASHBOARD_DATA:"/dashboard",

    // Image Upload (Cloudinary)
    UPLOAD_IMAGE: `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
};
