
import React, { useRef, useState, useEffect, useContext } from "react";
import AppContext from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import { Menu, LogOut, X, Wallet, ChevronDown } from "lucide-react";
import { assets } from "../assets/assets";
import Sidebar from "./Sidebar";

const Menubar = ({ activeMenu }) => {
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
    setShowDropDown(false);
    setOpenSideMenu(false);
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
      <div className="flex h-[72px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand and mobile menu */}
        <div className="flex items-center gap-3">
          {user && (
            <button
              type="button"
              onClick={() => setOpenSideMenu((prev) => !prev)}
              aria-label={openSideMenu ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={openSideMenu}
              className="rounded-xl p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 lg:hidden"
            >
              {openSideMenu ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => navigate(user ? "/dashboard" : "/")}
            className="flex items-center gap-2.5"
          >
            <img
              src={assets.MoneyLogo}
              alt="Money Manager"
              className="h-9 w-9 object-contain sm:h-10 sm:w-10"
            />
            <span className="hidden text-lg font-bold tracking-tight text-slate-800 sm:inline">
              Money <span className="text-emerald-600">Manager</span>
            </span>
          </button>
        </div>

        {/* User actions */}
        <div className="relative" ref={dropDownRef}>
          {user ? (
            <>
              <button
                type="button"
                onClick={() => setShowDropDown((prev) => !prev)}
                aria-label="Open profile menu"
                aria-expanded={showDropDown}
                className="flex items-center gap-2 rounded-full border border-slate-200 bg-white p-1 pr-2 transition hover:border-emerald-300 hover:bg-slate-50"
              >
                {user?.profileImage ? (
                  <img
                    src={user.profileImage}
                    alt="Profile"
                    className="h-9 w-9 rounded-full object-cover"
                  />
                ) : (
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-sm font-semibold text-emerald-700">
                    {user?.fullName?.[0]?.toUpperCase() || "U"}
                  </span>
                )}

                <ChevronDown
                  className={`hidden h-4 w-4 text-slate-500 transition-transform sm:block ${
                    showDropDown ? "rotate-180" : ""
                  }`}
                />
              </button>

              {showDropDown && (
                <div className="absolute right-0 mt-3 w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60">
                  <div className="flex items-center gap-3 border-b border-slate-100 p-4">
                    {user?.profileImage ? (
                      <img
                        src={user.profileImage}
                        alt="Profile"
                        className="h-10 w-10 rounded-full border border-slate-200 object-cover"
                      />
                    ) : (
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 font-semibold text-emerald-700">
                        {user?.fullName?.[0]?.toUpperCase() || "U"}
                      </span>
                    )}

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-800">
                        {user?.fullName || "User"}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        {user?.email}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 px-4 py-3 text-sm font-medium text-rose-600 transition hover:bg-rose-50"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 sm:px-4"
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => navigate("/signup")}
                className="rounded-xl bg-emerald-600 px-3 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 sm:px-4"
              >
                Signup
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile navigation */}
      {openSideMenu && user && (
        <div className="absolute left-0 right-0 top-full border-b border-slate-200 bg-white shadow-lg lg:hidden">
          <Sidebar activeMenu={activeMenu} />
        </div>
      )}
    </header>
  );
};

export default Menubar;
