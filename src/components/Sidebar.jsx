import { NavLink } from "react-router-dom";
import { RiHomeSmile2Fill } from "react-icons/ri";
import { AiFillProduct } from "react-icons/ai";
import { BiSolidCategoryAlt } from "react-icons/bi";
import { IoMdArrowDropup } from "react-icons/io";
import { MdOutlineProductionQuantityLimits } from "react-icons/md";
import { MdPayments } from "react-icons/md";
import { BiSolidReport } from "react-icons/bi";
import { MdSettings } from "react-icons/md";

const Sidebar = () => {
  return (
    <div className="w-[280px] h-full fixed top-24 left-0 bg-[#97d8d0]/30 p-4 overflow-y-auto">
      <h1 className="font-medium text-[#003034]">MAIN MENU</h1>
      <div className="space-y-2">
        <NavLink to="/Dashboard" className="flex items-center group">
          <div className="flex mt-3 items-center gap-2 group hover:bg-[#003034] transition-all duration-300 ease-in-out w-66 rounded-full align-middle">
            <div className="bg-[#E1ECEB]/70 p-4 rounded-full group-hover:bg-[#0D383E] group-hover:text-white text-[#003034]">
              <RiHomeSmile2Fill />
            </div>
            <h3 className="text-[#002f34] font-semibold group-hover:text-white">Dashboard</h3>
          </div>
        </NavLink>

        <NavLink to="/Products" className="flex items-center group">
          <div className="flex items-center gap-2 group hover:bg-[#003034] transition-all duration-300 ease-in-out w-66 rounded-full align-middle">
            <div className="bg-[#E1ECEB]/70 p-4 rounded-full group-hover:bg-[#0D383E] group-hover:text-white text-[#003034]">
              <AiFillProduct />
            </div>
            <h3 className="text-[#003034] font-semibold group-hover:text-white">Products</h3>
          </div>
        </NavLink>

        <NavLink to="/categories" className="flex items-center group">
          <div className="flex items-center gap-2 group hover:bg-[#003034] transition-all duration-300 ease-in-out w-66 rounded-full align-middle">
            <div className="bg-[#E1ECEB]/70 p-4 rounded-full group-hover:bg-[#0D383E] group-hover:text-white text-[#003034]">
              <BiSolidCategoryAlt />
            </div>
            <h3 className="text-[#003034] font-semibold group-hover:text-white">Categories</h3>
          </div>
        </NavLink>

        <div className="flex justify-between items-center">
          <div>
            <h1 className="font-medium text-[#003034] select-none">LEADS</h1>
          </div>
          <div>
            <IoMdArrowDropup className="size-4" />
          </div>
        </div>

        <NavLink to="/Orders" className="flex items-center group">
          <div className="flex items-center gap-2 group hover:bg-[#003034] transition-all duration-300 ease-in-out w-66 rounded-full align-middle">
            <div className="bg-[#E1ECEB]/70 p-4 rounded-full group-hover:bg-[#0D383E] group-hover:text-white text-[#003034]">
              <MdOutlineProductionQuantityLimits />
            </div>
            <h3 className="text-[#003034] font-semibold group-hover:text-white">Order</h3>
          </div>
        </NavLink>

        <NavLink to="/Sales" className="flex items-center group">
          <div className="flex items-center gap-2 group hover:bg-[#003034] transition-all duration-300 ease-in-out w-66 rounded-full align-middle">
            <div className="bg-[#E1ECEB]/70 p-4 rounded-full group-hover:bg-[#0D383E] group-hover:text-white text-[#003034]">
              <BiSolidCategoryAlt />
            </div>
            <h3 className="text-[#003034] font-semibold group-hover:text-white">Sales</h3>
          </div>
        </NavLink>

        <NavLink to="/Dashboard" className="flex items-center group">
          <div className="flex items-center gap-2 group hover:bg-[#003034] transition-all duration-300 ease-in-out w-66 rounded-full align-middle">
            <div className="bg-[#E1ECEB]/70 p-4 rounded-full group-hover:bg-[#0D383E] group-hover:text-white text-[#003034]">
              <BiSolidCategoryAlt />
            </div>
            <h3 className="text-[#003034] font-semibold group-hover:text-white">Customers</h3>
          </div>
        </NavLink>

        <div className="flex justify-between items-center">
          <div>
            <h1 className="font-medium text-[#003034] select-none">COMMS</h1>
          </div>
          <div>
            <IoMdArrowDropup className="size-4" />
          </div>
        </div>

        <NavLink to="/Dashboard" className="flex items-center group">
          <div className="flex items-center gap-2 group hover:bg-[#003034] transition-all duration-300 ease-in-out w-66 rounded-full align-middle">
            <div className="bg-[#E1ECEB]/70 p-4 rounded-full group-hover:bg-[#0D383E] group-hover:text-white text-[#003034]">
              <MdPayments />
            </div>
            <h3 className="text-[#003034] font-semibold group-hover:text-white">Payments</h3>
          </div>
        </NavLink>

        <NavLink to="/Dashboard" className="flex items-center group">
          <div className="flex items-center gap-2 group hover:bg-[#003034] transition-all duration-300 ease-in-out w-66 rounded-full align-middle">
            <div className="bg-[#E1ECEB]/70 p-4 rounded-full group-hover:bg-[#0D383E] group-hover:text-white text-[#003034]">
              <BiSolidReport />
            </div>
            <h3 className="text-[#003034] font-semibold group-hover:text-white">Reports</h3>
          </div>
        </NavLink>

        <NavLink to="/Dashboard" className="flex items-center group">
          <div className="flex items-center gap-2 group hover:bg-[#003034] transition-all duration-300 ease-in-out w-66 rounded-full align-middle">
            <div className="bg-[#E1ECEB]/70 p-4 rounded-full group-hover:bg-[#0D383E] group-hover:text-white text-[#003034]">
              <MdSettings />
            </div>
            <h3 className="text-[#003034] font-semibold group-hover:text-white">Settings</h3>
          </div>
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;