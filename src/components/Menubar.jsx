import React, { useRef, useState, useEffect } from "react";
import { useContext } from "react";
import AppContext from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import { Menu, User, LogOut, X } from "lucide-react";
import { assets } from "../assets/assets";
import Sidebar from "./Sidebar";

const Menubar = ({activeMenu}) => {
  const [openSideMenu, setOpenSideMenu] = useState(false);
  const [showDropDown, setShowDropDown] = useState(false);
  const dropDownRef = useRef(null);
  const { user, setUser } = useContext(AppContext);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropDownRef.current && !dropDownRef.current.contains(e.target)) {
        setShowDropDown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  return (
    <div className="flex items-center justify-between bg-white border-b border-gray-200/50 backdrop-blur-[2px] py-3 px-4 sm:px-6 sticky top-0 z-30">
      {/* Left side */}
      <div className="flex items-center gap-4">
        {/* Hamburger menu */}
        <button
          onClick={() => setOpenSideMenu(!openSideMenu)}
          className="block lg:hidden text-black hover:bg-gray-100 p-1 rounded transition-colors"
        >
          {openSideMenu ? (
            <X className="text-2xl" />
          ) : (
            <Menu className="text-2xl" />
          )}
        </button>

        <div className="flex items-center gap-2">
          <img
            src={assets.MoneyLogo}
            alt="Logo"
            className="h-8 w-8 sm:h-10 sm:w-10"
          />
          <span className="text-base sm:text-lg font-medium text-black truncate hidden sm:inline">
            Money Manager
          </span>
        </div>
      </div>

      {/* Right side */}
      <div className="relative" ref={dropDownRef}>
        <button
          onClick={() => setShowDropDown((prev) => !prev)}
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden ring-2 ring-purple-800 ring-offset-2"
        >
          {user?.profileImage ? (
            <img
              src={user.profileImage}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="flex items-center justify-center w-full h-full bg-gray-200 text-black">
              {user?.fullName?.[0] || "U"}
            </span>
          )}
        </button>

        {/* Dropdown */}
        {showDropDown && (
          <div className="absolute right-0 mt-2 w-48 sm:w-64 bg-white shadow-xl rounded-xl border z-40 overflow-hidden text-sm sm:text-base">
            {/* User Info */}
            <div className="px-3 py-2 sm:px-4 sm:py-3 flex items-center gap-2 sm:gap-3 border-b">
              <img
                src={
                  user?.profileImage ||
                  "https://ui-avatars.com/api/?name=" + user?.fullName
                }
                alt="Profile"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover border border-gray-200"
              />
              <div className="flex flex-col overflow-hidden">
                <span className="font-medium text-slate-800 truncate">
                  {user?.fullName}
                </span>
                <span className="text-xs text-slate-500 truncate">
                  {user?.email}
                </span>
              </div>
            </div>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="w-full text-left px-3 py-2 sm:px-4 sm:py-3 text-red-600 hover:bg-red-50 flex items-center gap-2 transition-colors duration-200"
            >
              <LogOut size={16} /> Logout
            </button>
          </div>
        )}
      </div>


        {/* Mobile side view */}
        {openSideMenu && (
          <div className="fixed left-0 right-0 bg-white border-b border-gray-200 lg:hidden z-20 top-[73px]">
            <Sidebar activeMenu={activeMenu}/>
          </div>
        )}

    </div>
  );
};

export default Menubar;
