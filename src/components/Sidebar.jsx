
import React, { useContext } from "react";
import AppContext from "../context/AppContext";
import { User, Wallet } from "lucide-react";
import { SIDE_BAR_DATA } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const Sidebar = ({ activeMenu }) => {
  const { user } = useContext(AppContext);
  const navigate = useNavigate();

  return (
    <aside className="sticky top-[72px] z-20 flex h-[calc(100vh-72px)] w-64 shrink-0 flex-col border-r border-slate-200 bg-white p-5">
      {/* User Profile */}
      <div className="mb-8 flex flex-col items-center rounded-2xl bg-slate-50 px-4 py-6">
        {user?.profileImage ? (
          <img
            src={user.profileImage}
            alt="Profile"
            className="h-20 w-20 rounded-full border-4 border-white object-cover shadow-sm"
          />
        ) : (
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <User className="h-9 w-9" />
          </div>
        )}

        <h5 className="mt-3 max-w-full truncate text-sm font-semibold text-slate-800">
          {user?.fullName || "User"}
        </h5>

        <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
          <Wallet className="h-3.5 w-3.5 text-emerald-600" />
          Money Manager
        </div>
      </div>

      {/* Navigation */}
      <div className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
        Main Menu
      </div>

      <nav className="flex flex-1 flex-col gap-2">
        {SIDE_BAR_DATA.map((item, index) => {
          const isActive = activeMenu === item.label;
          const Icon = item.icon;

          return (
            <button
              type="button"
              onClick={() => navigate(item.path)}
              key={`menu_${index}`}
              aria-current={isActive ? "page" : undefined}
              className={`group flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-200"
                  : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
              }`}
            >
              <Icon
                className={`h-5 w-5 shrink-0 transition-colors ${
                  isActive
                    ? "text-white"
                    : "text-slate-400 group-hover:text-emerald-600"
                }`}
              />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-5 border-t border-slate-100 pt-4 text-center text-xs text-slate-400">
        Manage your finances smartly
      </div>
    </aside>
  );
};

export default Sidebar;
