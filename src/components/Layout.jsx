import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div>
      {/* Always visible */}
      <Navbar />
      <Sidebar />

      {/* Page content changes here */}
      <div className="ml-[280px] mt-24">
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;