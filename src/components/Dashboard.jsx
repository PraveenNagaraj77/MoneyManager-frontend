
import React, { useContext } from "react";
import Menubar from "./Menubar";
import AppContext from "../context/AppContext";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

const Dashboard = ({ children, activeMenu }) => {
  const { user } = useContext(AppContext);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Menubar activeMenu={activeMenu} />

      <main className="flex flex-1">
        {user && (
          <>
            <aside className="hidden shrink-0 min-[1081px]:block">
              <Sidebar activeMenu={activeMenu} />
            </aside>

            <div className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
              {children}
            </div>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
