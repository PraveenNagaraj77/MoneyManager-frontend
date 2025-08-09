import axios from "axios"
import { BASE_URL } from "./apiEndpoints";

// Create a custom axios instance
const axiosConfig = axios.create({
    baseURL: BASE_URL,
    headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
    },
});

// Endpoints that don't need auth token
const excludeEndpoints = ["/login", "/register", "/status", "/activate", "/health"];

// Request interceptor
axiosConfig.interceptors.request.use(
    (config) => {
        // Check if the URL includes any of the excluded endpoints
        const shouldSkipToken = excludeEndpoints.some((endpoint) =>
            config.url?.includes(endpoint)
        );

        // If not excluded, attach the token
        if (!shouldSkipToken) {
            const accessToken = localStorage.getItem("token");
            if (accessToken) {
                config.headers.Authorization = `Bearer ${accessToken}`;
            }
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

//Response Interceptor

axiosConfig.interceptors.response.use((response) => {
    return response;
}, (error) => {
    if (error.response) {
        if (error.response.status === 401) {
            window.location.href = "/login";
        } else if (error.response.status === 500) {
            console.error("Server error. Please try again later.");
        }
    } else if (error.code === "ECONNABORTED") {
        console.error("Request timeout, Please try again");
    }
    return Promise.reject(error)
});

export default axiosConfig;

