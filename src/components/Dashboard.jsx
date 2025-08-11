import React, { useContext } from "react";
import Menubar from "./Menubar";
import AppContext from "../context/AppContext";
import Sidebar from "./Sidebar";
import useUser from "../hooks/useUser";
import Footer from "./Footer";

const Dashboard = ({children , activeMenu}) => {
  useUser();
  const { user } = useContext(AppContext);

  return (
    <div>
      <Menubar activeMenu = {activeMenu} />

      {user ? (
        <div className="flex">
          <div className="max-[1080px]:hidden">
            <Sidebar activeMenu = {activeMenu}/>
          </div>
          <div className="grow mx-5">{children}</div>
        </div>
      ) : null}
      <Footer/>
    </div>
  );
};

export default Dashboard;
