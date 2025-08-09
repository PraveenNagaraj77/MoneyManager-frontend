import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import Input from "../components/Input";
import { Eye, EyeOff } from "lucide-react";
import { validateEmail } from "../util/validation";
import axiosConfig from "../util/axiosConfig";
import { API_ENDPONTS } from "../util/apiEndpoints";
import toast from "react-hot-toast";
import ProfilePhotoSelector from "../components/ProfilePhotoSelector";
import uploadProfileImage from "../util/uploadProfileImage";

const Signup = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [profilePhoto, setProfilePhoto] = useState(null);

  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError(null);
    let profileImageUrl = "";
    setLoading(true);

    // Trimmed field validation
    if (!fullName.trim()) {
      setError("Please enter your full name");
      setLoading(false);
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email");
      setLoading(false);
      return;
    }

    if (!password.trim()) {
      setError("Please enter your password");
      setLoading(false);
      return;
    }

    setLoading(true);

    try {
      //Upload the image if it is present
      if (profilePhoto) {
        const imageUrl = await uploadProfileImage(profilePhoto);
        profileImageUrl = imageUrl || "";
        console.log("Image uploaded successfully:", profileImageUrl);
      }
      const payload = {
        fullName: fullName.trim(),
        email: email.trim(),
        password: password.trim(),
        profileImage: profileImageUrl,
      };

      console.log("Sending registration request with payload:", payload);

      const response = await axiosConfig.post(API_ENDPONTS.REGISTER, payload);

      if (response.status === 201) {
        console.log("User registered successfully");
        toast.success("Profile Created Successfully");
        navigate("/login");
      }
    } catch (error) {
      console.error("Something went wrong", error);
      setError(error?.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative h-screen w-full overflow-hidden">
      <img
        src={assets.LogoBG}
        alt="Background"
        className="absolute top-0 left-0 w-full h-full object-cover filter blur-md brightness-75 z-0"
      />

      <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center z-10">
        <form
          onSubmit={handleSignup}
          className="bg-white bg-opacity-90 backdrop-blur-md p-8 rounded-xl shadow-lg w-full max-w-md space-y-4"
        >
          <h3 className="text-2xl font-semibold text-black text-center mb-2">
            Create an Account
          </h3>
          <p className="text-sm text-slate-700 text-center mb-4">
            Start tracking your income and expenses
          </p>

          <div className="flex justify-center mb-1">
            <ProfilePhotoSelector
              image={profilePhoto}
              setImage={setProfilePhoto}
            />
          </div>

          {error && (
            <div className="w-full bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded-md text-sm text-center">
              {error}
            </div>
          )}

          <Input
            id="fullName"
            label="Full Name"
            type="text"
            placeholder="Enter your full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />

          <Input
            id="email"
            label="Email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* Password with toggle */}
          <div className="mb-4">
            <label
              htmlFor="password"
              className="text-sm font-medium text-slate-800 block mb-1"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <div
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute inset-y-0 right-3 flex items-center cursor-pointer text-gray-600"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 rounded-md transition duration-200 font-medium ${
              loading
                ? "bg-purple-700 cursor-not-allowed text-white"
                : "bg-purple-900 hover:bg-purple-700 text-white"
            }`}
          >
            {loading ? "Signing Up..." : "Sign Up"}
          </button>

          <p className="text-sm text-center text-gray-700 mt-4">
            Already have an account?{" "}
            <span
              className="text-purple-600 cursor-pointer underline hover:text-purple-700"
              onClick={() => navigate("/login")}
            >
              Log In
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signup;
