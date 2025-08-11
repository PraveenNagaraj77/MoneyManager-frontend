import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import Input from "../components/Input";
import { Eye, EyeOff, Loader, ArrowLeft } from "lucide-react"; // Added ArrowLeft
import { validateEmail } from "../util/validation";
import axiosConfig from "../util/axiosConfig";
import toast from "react-hot-toast";
import { API_ENDPONTS } from "../util/apiEndpoints";
import AppContext from "../context/AppContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const { setUser } = useContext(AppContext);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);

    if (!validateEmail(email) || !password.trim()) {
      setError("Please enter both a valid email and password");
      return;
    }

    setLoading(true);

    try {
      const response = await axiosConfig.post(API_ENDPONTS.LOGIN, {
        email: email.trim(),
        password: password.trim(),
      });

      const { token, user } = response.data;

      if (token) {
        localStorage.setItem("token", token);
        setUser(user);
        toast.success("Login successful");
        navigate("/dashboard");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError(
        err.response?.data?.message ||
          err.message ||
          "Server error. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Background Image */}
      <img
        src={assets.LogoBG}
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover filter blur-md brightness-75 z-0"
      />

      {/* Form Container */}
      <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-6 z-10">
        <form
          onSubmit={handleLogin}
          className="bg-white bg-opacity-90 backdrop-blur-md p-6 sm:p-8 rounded-xl shadow-lg w-full max-w-sm sm:max-w-md space-y-4"
        >
          <h3 className="text-xl sm:text-2xl font-semibold text-black text-center">
            Log In
          </h3>
          {/* Back Icon */}
          <div
            className="absolute top-4 right-4 z-20 cursor-pointer bg-white/80 rounded-full p-2 hover:bg-white shadow-md transition"
            onClick={() => navigate("/")}
          >
            <ArrowLeft size={20} className="text-red-800" />
          </div>
          <p className="text-xs sm:text-sm text-slate-700 text-center">
            Welcome back! Login to continue.
          </p>

          {error && (
            <div className="w-full bg-red-100 border border-red-400 text-red-700 px-3 py-2 rounded-md text-xs sm:text-sm text-center">
              {error}
            </div>
          )}

          <Input
            id="email"
            label="Email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* Password Field */}
          <div>
            <label
              htmlFor="password"
              className="text-xs sm:text-sm font-medium text-slate-800 block mb-1"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-3 sm:px-4 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm sm:text-base"
              />
              <div
                className="absolute inset-y-0 right-3 flex items-center cursor-pointer text-slate-600"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full flex justify-center items-center gap-2 py-2 rounded-md font-medium transition duration-200 text-sm sm:text-base ${
              loading
                ? "bg-purple-700 cursor-not-allowed text-white"
                : "bg-purple-900 hover:bg-purple-700 text-white"
            }`}
          >
            {loading && (
              <Loader className="animate-spin h-4 w-4 sm:h-5 sm:w-5 text-white" />
            )}
            {loading ? "Logging in..." : "Log In"}
          </button>

          <p className="text-xs sm:text-sm text-center text-gray-700 mt-4">
            Don’t have an account?{" "}
            <span
              className="text-purple-600 hover:underline cursor-pointer"
              onClick={() => navigate("/signup")}
            >
              Sign Up
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
